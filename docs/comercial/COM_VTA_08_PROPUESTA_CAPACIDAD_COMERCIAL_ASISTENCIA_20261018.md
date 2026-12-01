# COM-VTA-08 — propuesta CheckApp para vendedores y asistencia sin depender de puestos

Fecha: 2026-10-18

Estado: `AUDITORÍA DE CÓDIGO COMPLETA / RECOMENDACIÓN DEFINIDA / SIN IMPLEMENTACIÓN / SIN SQL`

## Resumen ejecutivo

CheckApp no tiene un dominio operativo `Empleado` separado ni puestos equivalentes a los de Legacy. Sí tiene identidades reales en `Usuarios`, una sola sucursal adscrita en `Usuarios.idSucursal`, catálogos organizacionales en `UsuariosPuestos` y autorización de pantallas en `Roles.Permisos`. Ninguna de esas fuentes expresa por sí sola que una persona sea vendedor ni que esté presente en una sucursal.

La recomendación es **no mapear puestos Legacy, no inferir vendedor por nombre de puesto y no usar permisos de pantalla como capacidad laboral**. La función vendedor debe asignarse explícitamente a un `Usuario` mediante una tabla tenant-safe. La presencia debe comprobarse mediante movimientos append-only de entrada/salida, también ligados a `Usuario` y `Sucursal`. Un vendedor será elegible sólo si su cuenta está activa, tiene capacidad `VENDEDOR`, pertenece a la sucursal operadora y su último movimiento determinista del día de Ciudad de México es `ENTRADA` en esa sucursal.

El cajero continúa siendo el usuario autenticado resuelto server-side. Vendedor y cajero son identidades distintas y pueden coincidir, pero una no sustituye a la otra. Los permisos `06001000`, `06002000`, `06003000` y `06004000` sólo autorizan pantallas; no convierten a nadie en vendedor. No se asignan grants nuevos.

La propuesta usa dos contratos versionados y aditivos:

1. `Asistencia V1`, propietario de `UsuariosAsistenciaMovimientos`.
2. `Comercial V2`, que conserva intacto el contrato/hash de Comercial V1 y agrega `ComercialUsuariosCapacidades`.

Comercial dependerá de ambos gates físicos. Mientras falta cualquiera de los dos contratos o su configuración, el resultado correcto sigue siendo `VENDEDORES_ASISTENCIA_NO_CONFIGURADA`; no habrá fallback a todos los usuarios, al cajero ni al puesto textual.

Esta revisión no ejecutó DDL/DML, no consultó ni alteró datos de UMBRELLA, no modificó usuarios, roles, permisos, Login/Auth, módulos FROZEN ni Legacy. Los nombres, columnas, llaves e índices siguientes son candidatos de diseño; las llaves externas requieren preflight físico read-only antes de generar o autorizar SQL ejecutable.

## Recomendación

### Decisión arquitectónica recomendada

Usar `Usuarios` como identidad única de persona operativa en este alcance y una asignación explícita por usuario:

`Usuario activo` + `Capacidad VENDEDOR activa` + `Sucursal adscrita = sucursal operadora` + `Último movimiento del día México = ENTRADA en esa sucursal`.

No crear un catálogo paralelo de empleados sólo para imitar nombres o puestos de Legacy. Si en el futuro existen vendedores que no pueden tener cuenta CheckApp, eso sí exigiría un dominio de personas separado; no debe anticiparse sin evidencia porque duplicaría identidad, estado y sucursal.

### Por qué ésta es la opción recomendada

- CheckApp ya identifica de forma estable a la persona y al actor autenticado mediante `Usuarios.id`.
- Denisse confirmó que no existen puestos equivalentes; depender de `UsuariosPuestos` dejaría la operación bloqueada o forzaría equivalencias falsas.
- `Roles.Permisos` responde “qué pantalla puede usar”, no “qué función laboral desempeña”. Mezclar ambas reglas daría capacidad comercial accidental a administradores o cajeros.
- “Todo usuario activo con entrada” contradice la necesidad de que no todos aparezcan como vendedores.
- Una asignación explícita por usuario es auditable, reversible y no obliga a renombrar puestos, crear puestos artificiales o conceder permisos.
- La asistencia queda separada de la capacidad: marcar a alguien como vendedor no lo vuelve presente y registrar entrada no lo vuelve vendedor.

## Evidencia de código y límite de certificación física

### Confirmado por fuente CheckApp

- `Usuarios` contiene `Id`, `IdEmpresa`, `IdSucursal`, `IdPuesto`, `IdRol`, `Estado`, `Estatus`, `borrado` e `IdFirebase`.
- Login y Operadores consideran activa una cuenta con `borrado = 0 AND (Estado = 1 OR Estatus = 1)`.
- `UsuariosPuestos` es un catálogo organizacional tenant-scoped; no contiene capacidad comercial.
- `Sucursales` es la entidad real de sucursal y `Usuarios.idSucursal` conserva una única adscripción.
- `Roles.Permisos` es la fuente real de autorización de pantallas.
- `ComercialAuthoritativeResolver` ya resuelve actor y vendedor por GUID dentro del tenant, pero hoy no tiene fuente real de elegibilidad.
- Comercial V1 es un contrato candidato de 15 tablas con factory, manifest, paquete y preflight; no fue ejecutado físicamente.
- Los permisos comerciales existen apagados y sin grants; SuperAdmin no tiene bypass comercial.

### Confirmado por fuente Legacy

- La regla estricta de aceptación es empleado activo cuyo último movimiento del día es entrada en la tienda operadora.
- El cajero se deriva del actor autenticado y el vendedor se selecciona por separado.
- El helper estricto no usa caja para decidir presencia.
- La fecha de asistencia usa el día calendario de Ciudad de México.
- La movilidad Legacy conserva una sola tienda operativa y realiza salida → cambio de tienda → entrada de forma atómica.
- El endpoint Legacy que agrega todo el catálogo a la UI es permisivo, pero lookup/cobro vuelven a validar la regla estricta; no se adopta ese fallback.

### No certificado físicamente

No se afirma que la base de UMBRELLA tenga hoy:

- claves únicas físicas `(idEmpresa,id)` en `Usuarios` o `Sucursales`;
- tipos/nullability/defaults idénticos a los modelos C#;
- ausencia de colisiones con los nombres de tablas, constraints o índices propuestos;
- scope `Asistencia` registrado en el catálogo de versión;
- tablas de asistencia o capacidades preexistentes;
- datos configurados para vendedores.

Los modelos y consultas prueban intención y contrato de código, no metadatos SQL reales. Estas condiciones deben comprobarse con SELECT a `sys.*` sobre el destino autorizado antes de declarar una migración ejecutable.

## Contrato candidato 1 — Asistencia V1

### Tabla `UsuariosAsistenciaMovimientos`

Propósito: historial append-only que permita reconstruir de manera determinista si un usuario tiene entrada abierta en una sucursal durante el día de negocio.

| Campo | Tipo candidato | Regla |
|---|---|---|
| `id` | `UNIQUEIDENTIFIER` | PK, default `NEWID()` |
| `idEmpresa` | `UNIQUEIDENTIFIER` | tenant obligatorio |
| `identityKey` | `UNIQUEIDENTIFIER` | identidad técnica estable, default `NEWID()` |
| `idUsuario` | `UNIQUEIDENTIFIER` | usuario al que pertenece el movimiento |
| `idSucursal` | `UNIQUEIDENTIFIER` | sucursal donde ocurre el movimiento |
| `TipoMovimiento` | `TINYINT` | `1=ENTRADA`, `2=SALIDA` |
| `FechaHoraUtc` | `DATETIME2(0)` | instante autoritativo de servidor |
| `FechaNegocioLocal` | `DATE` | día calculado por servidor en `America/Mexico_City` |
| `Origen` | `TINYINT` | enum cerrado; V1 recomienda `1=AUTOSERVICIO_CHECKAPP`, `2=ADMINISTRATIVO` |
| `idUsuarioRegistrador` | `UNIQUEIDENTIFIER` | actor autenticado que registra |
| `idUsuarioAutorizador` | `UNIQUEIDENTIFIER NULL` | sólo si un flujo futuro exige autorización |
| `OperationKey` | `NVARCHAR(120)` | idempotencia aportada por cliente, acotada al tenant |
| `FechaCreacionUtc` | `DATETIME2(0)` | default `SYSUTCDATETIME()` |

Restricciones candidatas:

- PK `PK_UsuariosAsistenciaMovimientos(id)`.
- Unique `UX_UsuariosAsistencia_Empresa_Id(idEmpresa,id)` para FKs tenant-safe.
- Unique `UX_UsuariosAsistencia_Empresa_IdentityKey(idEmpresa,identityKey)`.
- Unique `UX_UsuariosAsistencia_Empresa_OperationKey(idEmpresa,OperationKey)`.
- FK `(idEmpresa,idUsuario)` → `Usuarios(idEmpresa,id)`.
- FK `(idEmpresa,idSucursal)` → `Sucursales(idEmpresa,id)`.
- FK `(idEmpresa,idUsuarioRegistrador)` → `Usuarios(idEmpresa,id)`.
- FK nullable `(idEmpresa,idUsuarioAutorizador)` → `Usuarios(idEmpresa,id)` si el generador oficial confirma semántica correcta para FK compuesta nullable.
- CHECK `TipoMovimiento IN (1,2)`.
- CHECK `Origen IN (1,2)` para V1; ampliar exige nueva versión, no valores libres.
- CHECK `OperationKey <> ''` después de normalización.

Índices candidatos:

- `IX_UsuariosAsistencia_Empresa_Usuario_Dia_Fecha`: `(idEmpresa,idUsuario,FechaNegocioLocal,FechaHoraUtc DESC,id DESC)` incluyendo `idSucursal,TipoMovimiento`.
- `IX_UsuariosAsistencia_Empresa_Sucursal_Dia_Fecha`: `(idEmpresa,idSucursal,FechaNegocioLocal,FechaHoraUtc DESC,idUsuario)` incluyendo `TipoMovimiento`.

No se actualiza ni elimina un movimiento para cambiar historia. Una corrección se representa mediante un nuevo evento autorizado y auditable. El mismo timestamp se desempata siempre por `id DESC`; nunca por orden accidental de SQL.

### Política de registro recomendada

Para no importar contraseñas de empleado, NFC ni un segundo sistema de identidad, V1 debe permitir **autoservicio al usuario CheckApp autenticado**: la persona registra su propia entrada o salida en su `Usuarios.idSucursal`. El servidor deriva `idEmpresa`, `idUsuarioRegistrador` e instante; el navegador no puede declarar otra persona ni otra empresa.

Un flujo administrativo para registrar a otra persona sería una capacidad posterior con permiso específico, motivo y `idUsuarioAutorizador`; no debe quedar implícito en los cuatro permisos comerciales. El cambio de sucursal también es un alcance aparte: no se debe mutar `Usuarios.idSucursal` desde una pantalla de venta.

Esta política es una recomendación nueva de CheckApp, no una afirmación de paridad de credenciales con Legacy. Conserva la regla de presencia sin copiar contraseñas/NFC ajenas.

## Contrato candidato 2 — Comercial V2

### Tabla `ComercialUsuariosCapacidades`

Propósito: declarar de forma explícita qué usuarios pueden actuar como vendedor sin depender de puesto, rol o texto.

| Campo | Tipo candidato | Regla |
|---|---|---|
| `id` | `UNIQUEIDENTIFIER` | PK, default `NEWID()` |
| `idEmpresa` | `UNIQUEIDENTIFIER` | tenant obligatorio |
| `identityKey` | `UNIQUEIDENTIFIER` | identidad técnica estable, default `NEWID()` |
| `idUsuario` | `UNIQUEIDENTIFIER` | usuario que recibe la capacidad |
| `Capacidad` | `TINYINT` | V1 funcional: `1=VENDEDOR` |
| `Activo` | `BIT` | default `1`; baja lógica, nunca hard delete operativo |
| `VigenteDesdeUtc` | `DATETIME2(0)` | default `SYSUTCDATETIME()` |
| `VigenteHastaUtc` | `DATETIME2(0) NULL` | revocación programada opcional |
| `idUsuarioRegistro` | `UNIQUEIDENTIFIER` | actor autoritativo que configura |
| `FechaCreacionUtc` | `DATETIME2(0)` | auditoría |
| `FechaActualizacionUtc` | `DATETIME2(0)` | auditoría |

Restricciones candidatas:

- PK `PK_ComercialUsuariosCapacidades(id)`.
- Unique `UX_ComercialUsuarioCap_Empresa_Id(idEmpresa,id)`.
- Unique `UX_ComercialUsuarioCap_Empresa_IdentityKey(idEmpresa,identityKey)`.
- Unique `UX_ComercialUsuarioCap_Empresa_Usuario_Capacidad(idEmpresa,idUsuario,Capacidad)`.
- FK `(idEmpresa,idUsuario)` → `Usuarios(idEmpresa,id)`.
- FK `(idEmpresa,idUsuarioRegistro)` → `Usuarios(idEmpresa,id)`.
- CHECK `Capacidad IN (1)` en esta versión.
- CHECK `VigenteHastaUtc IS NULL OR VigenteHastaUtc >= VigenteDesdeUtc`.

Índices candidatos:

- `IX_ComercialUsuarioCap_Empresa_Capacidad_Activo`: `(idEmpresa,Capacidad,Activo,idUsuario)` incluyendo `VigenteDesdeUtc,VigenteHastaUtc`.
- `IX_ComercialUsuarioCap_Empresa_Usuario_Activo`: `(idEmpresa,idUsuario,Activo)` incluyendo `Capacidad,VigenteDesdeUtc,VigenteHastaUtc`.

No se agrega `idSucursal` a esta tabla porque CheckApp ya mantiene una sola sucursal adscrita en `Usuarios.idSucursal`. Duplicarla abriría estados contradictorios. Si el modelo empresarial cambia a usuarios multisucursal, deberá versionarse explícitamente.

No se modela `CAJERO` como capacidad inicial. En el alcance actual, el cajero es el actor autenticado con permiso para ejecutar la pantalla/acción y se revalida por tenant, estado y sucursal. Agregar otras capacidades sin consumidor probado sería sobre-diseño.

## Resolución autoritativa

### Consulta de elegibles

Un único `IComercialSellerEligibilityProvider` debe resolver catálogo y validación individual. La consulta lógica es:

1. `Usuarios.idEmpresa` coincide con el tenant firmado.
2. `Usuarios.borrado=0 AND (Estado=1 OR Estatus=1)`.
3. Existe `ComercialUsuariosCapacidades` activa, vigente y con `Capacidad=VENDEDOR`.
4. `Usuarios.idSucursal` coincide con la sucursal operadora validada.
5. Se selecciona el último movimiento del usuario para `FechaNegocioLocal` y, con orden `FechaHoraUtc DESC,id DESC`, resulta `ENTRADA` en esa misma sucursal.

La lista devuelve sólo GUID y snapshot mínimo de nombre. No devuelve inactivos como si fueran seleccionables y no agrega catálogos alternos. `ValidateEligibleAsync` vuelve a ejecutar la regla al confirmar la operación para evitar TOCTOU; una lista cargada no es autorización.

### Actor/cajero

`ResolveActorAsync` debe aplicar la misma semántica de cuenta activa además de tenant y `borrado`. El cajero proviene siempre del contexto firmado. El request no acepta `idCajero` como autoridad. Para ejecutar en una sucursal, el actor debe pertenecer a esa sucursal salvo que exista una política operativa distinta expresamente autorizada; la excepción administrativa de navegación de Sucursales no prueba presencia física.

### Falla cerrada

Los códigos esperados deben distinguir:

- `VENDEDORES_ASISTENCIA_NO_CONFIGURADA`: contrato/gate/configuración ausente.
- `VENDEDOR_CAPACIDAD_REQUERIDA`: usuario sin asignación vigente.
- `VENDEDOR_INACTIVO`: semántica activa no satisfecha.
- `VENDEDOR_SUCURSAL_NO_COINCIDE`.
- `VENDEDOR_SIN_ENTRADA_ABIERTA`.
- `VENDEDOR_TENANT_INVALIDO` o not-found saneado según política existente.

No se expone en errores el estado de usuarios de otro tenant.

## Impacto en las cuatro pantallas

### Nueva venta

- `Opciones/vendedores` lista únicamente elegibles para la sucursal operadora.
- Preparar puede validar formato y disponibilidad; cobrar vuelve a validar capacidad, presencia, sucursal y actor dentro de la operación autoritativa.
- La venta persiste `idVendedor` y snapshot de nombre separados de `idCajero` y su snapshot.
- Si el vendedor salió después de cargar la pantalla, confirmar falla cerrado y la UI solicita refrescar selección.

### Cotizaciones

- El módulo Cotizaciones FROZEN no se modifica ni recalcula historia.
- La conversión autorizada Cotización → Pedido usa las partidas/snapshots oficiales de Cotizaciones y revalida al vendedor que quedará en el Pedido.
- No se deriva vendedor histórico desde un nombre libre ni se cambia el enum de estados de Cotizaciones.
- Si la cotización no conserva un GUID de vendedor compatible, la conversión debe pedir seleccionar uno elegible para el nuevo Pedido sin reescribir la cotización.

### Pedidos

- Crear un Pedido exige vendedor elegible en la sucursal y cajero/actor autoritativo.
- Consultar pedidos históricos no depende de asistencia actual; usa snapshots persistidos.
- Pedido no mueve inventario y la elegibilidad no cambia esa regla.
- Preparar/cancelar siguen sus permisos y reglas propias; no deben reutilizar capacidad `VENDEDOR` como permiso de pantalla.

### Devoluciones

- La devolución conserva vendedor y cajero como identidades separadas y revalida al confirmar.
- La búsqueda de ticket/venta histórica no se bloquea por la asistencia actual de su vendedor original.
- Si el flujo requiere un vendedor operativo para tramitar la devolución, se selecciona uno elegible actual; no se falsifica al vendedor de la venta original.
- Permanecen intactas las reglas confirmadas: línea completa, motivo, nota de crédito obligatoria y reintegro en sucursal operadora. Servicios continúan no habilitados para devolución mientras no exista regla probada.

## Patrón oficial de schema y migración

### Inmutabilidad

No se debe editar silenciosamente Comercial V1. Aunque aún no esté desplegado, ya tiene baseline, manifest, SQL hash, pruebas y evidencia documental. La ruta segura es aditiva:

- `AsistenciaSchemaContractFactory`, `Version=1`, baseline nuevo y tabla `UsuariosAsistenciaMovimientos`.
- `AsistenciaV1MigrationPackage`, transición `0→1`, `AutoApplicable=false`, riesgo alto y sin DML de negocio.
- `ComercialSchemaContractFactory.GetV2Contract()`, que parte del V1 exacto y agrega `ComercialUsuariosCapacidades`.
- `ComercialV2MigrationPackage`, transición `1→2`, con source manifest igual al hash real de V1 y target manifest V2.
- El paquete Comercial completo debe resolver `0→1→2`; nunca saltar con un script paralelo no versionado.

### Preflight read-only previo

El preflight autorizado debe inspeccionar, sin ejecutar DDL:

- identidad exacta de base y tenant autorizado;
- existencia/ausencia de nombres candidatos;
- metadatos de columnas `Usuarios` y `Sucursales`;
- candidate keys únicas `(idEmpresa,id)` no filtradas;
- tipos, orden y nullability requeridos para FKs compuestas;
- colisiones de constraint/index names;
- estado/version/hash/drift de los scopes `Comercial` y `Asistencia`;
- que la base no esté partial/preparing/migrating;
- que no exista otra definición física que deba adoptarse o migrarse.

Si faltan candidate keys, no se agregan automáticamente a tablas externas dentro de estas migraciones. Se detiene con blocker explícito para revisar impacto transversal.

### Ejecución futura

La ejecución sólo podrá ocurrir después de autorización específica, contra el destino QA permitido, mediante runner oficial, lock por `DatabaseIdentity+Scope`, transacción, hashes, validación física post-step y rollback fail-closed. Este documento no concede esa autorización.

## Estrategia de pruebas

### Contrato y migración

- manifest y SQL hash deterministas;
- V1 Comercial permanece bit a bit/hash idéntico;
- source hash V1 exigido para Comercial V2;
- paquete resuelve `0→1→2` y rechaza saltos/partial/drift;
- `AutoApplicable=false`, riesgo alto y precondiciones presentes;
- idempotencia del runner y concurrencia por scope;
- rollback no avanza State/History;
- tablas, columnas, FK, CHECK, unique e índices coinciden con el contrato;
- ningún SQL incluye grants, roles, usuarios, Login/Auth o DML de negocio.

### Dominio de elegibilidad

Matriz mínima automatizada:

- usuario activo + capacidad + sucursal + última entrada: elegible;
- `borrado`, `Estado/Estatus` inactivos: no elegible;
- capacidad ausente, inactiva, futura o expirada: no elegible;
- otra empresa: no encontrado/fail-closed;
- sucursal adscrita distinta: no elegible;
- sin movimientos: no elegible;
- último movimiento salida: no elegible;
- entrada en otra sucursal: no elegible;
- entrada seguida de salida: no elegible;
- salida seguida de entrada: elegible;
- empate de timestamp: desempate por `id` determinista;
- movimiento de ayer aunque exista entrada: no elegible hoy;
- boundary de medianoche Ciudad de México frente a UTC;
- usuario cajero distinto del vendedor: permitido si ambos satisfacen sus reglas independientes;
- GUID de vendedor manipulado, nombre manipulado o `idCajero` cliente: rechazado/ignorado como autoridad;
- cambio de estado entre listar y confirmar: confirmación falla cerrada.

### Endpoints y UI

- cada endpoint comercial exige su permiso hijo exacto y gate físico;
- SuperAdmin comercial continúa sin bypass;
- capacidad `VENDEDOR` no concede acceso a una pantalla;
- permiso de pantalla no concede capacidad `VENDEDOR`;
- catálogo paginado sólo contiene elegibles;
- estados vacío, no configurado y sesión expirada se muestran sin fallback;
- Nueva, conversión a Pedido y Devolución revalidan server-side;
- listados/detalles históricos siguen disponibles según permiso aunque el vendedor ya no esté presente;
- responsive 1440/820/390 y resize sin F5 cuando exista sesión QA autorizada.

Las pruebas unitarias/contractuales no certifican metadatos físicos. La integración SQL sólo se ejecuta en un entorno aislado o destino expresamente autorizado, con cleanup verificable y sin fabricar usuarios/roles para cubrir identidad faltante.

## Backlog ordenado con criterios de aceptación

### 1. COM-VTA-08A — aprobar contrato funcional

Entregable: decisión registrada de usar capacidad explícita por `Usuario` y autoservicio de asistencia autenticado.

Criterios:

- no depende de puestos Legacy ni nombres de `UsuariosPuestos`;
- confirma que cada vendedor operativo tendrá identidad `Usuarios`;
- roles/permisos permanecen separados y sin grants automáticos;
- cambio de sucursal queda fuera del flujo de venta.

### 2. COM-VTA-08B — preflight físico read-only

Entregable: reporte firmado de metadatos para UMBRELLA, sin datos personales ni secretos.

Criterios:

- destino/tenant coinciden con la autorización;
- candidate keys y tipos externos certificados o blocker exacto;
- scopes/versiones/drift clasificados;
- colisiones y parciales reportados;
- DDL/DML ejecutado = 0.

### 3. ASIS-01 — artefactos Asistencia V1

Entregable: factory, manifest, paquete `0→1`, preflight puro y pruebas.

Criterios:

- tabla/constraints/índices coinciden con este diseño o una desviación aprobada;
- `AutoApplicable=false`;
- no registrado en runner productivo hasta autorización posterior;
- hashes deterministas y tests PASS.

### 4. COM-VTA-08C — artefactos Comercial V2

Entregable: contrato V2 aditivo, migración `1→2`, resolución `0→1→2` y pruebas.

Criterios:

- hash/manifest de V1 no cambia;
- sólo agrega `ComercialUsuariosCapacidades`;
- sin grants, seeds o asignaciones;
- rollback e idempotencia probados.

### 5. ASIS-02 — servicio de registro y consulta

Entregable: API de autoservicio e infraestructura de lectura, detrás del gate Asistencia.

Criterios:

- actor/tenant/sucursal/fecha derivados server-side;
- idempotencia por `OperationKey`;
- no doble entrada abierta ni salida sin entrada según transición aprobada;
- append-only, horario México y concurrencia probados;
- sin modificación de Login/cookies/Firebase.

### 6. COM-VTA-08D — provider de elegibilidad

Entregable: `IComercialSellerEligibilityProvider` único y resolver comercial integrado.

Criterios:

- matriz completa de pruebas PASS;
- lista y validación individual comparten regla;
- revalidación al confirmar;
- ausencia de cualquiera de los gates falla `VENDEDORES_ASISTENCIA_NO_CONFIGURADA`;
- no fallback a usuario, puesto, rol o catálogo completo.

### 7. COM-VTA-08E — integración de las cuatro pantallas

Entregable: opciones, mensajes y confirmaciones conectados al provider, sin tocar Cotizaciones FROZEN fuera de su integración autorizada.

Criterios:

- Nueva/Pedido/Devolución no aceptan spoofing de vendedor/cajero;
- conversión usa snapshots oficiales y estado `Autorizada=3`;
- lecturas históricas no dependen de asistencia actual;
- permisos exactos y SuperAdmin fail-closed preservados;
- builds, focales y suite completa ejecutados; cualquier fallo histórico se identifica con evidencia.

### 8. QA física y visual

Entregable: evidencia de runtime autenticado en UMBRELLA cuando Denisse disponga de sesión y exista autorización de schema/configuración.

Criterios:

- preflight y gates compatibles;
- cero grants/usuarios/roles fabricados;
- escenarios elegible/no elegible reales sin alterar datos legítimos;
- 1440/820/390 y resize sin F5;
- cleanup exacto de fixtures autorizadas;
- aprobación manual Denisse separada de QA técnica.

## Alternativas evaluadas

### A. Capacidad explícita por usuario — recomendada

Consecuencia: configuración precisa y auditable; no depende de estructura organizacional. Requiere marcar cada vendedor una vez y mantener esa asignación.

### B. Capacidad por puesto

No recomendada. Consecuencia: menos asignaciones, pero exige puestos equivalentes que Denisse confirmó que no existen y puede habilitar o bloquear personas por una clasificación administrativa ajena a ventas.

### C. Permiso de pantalla como capacidad de vendedor

No recomendada. Consecuencia: evita tabla adicional, pero mezcla seguridad con función laboral; un supervisor/cajero podría aparecer como vendedor y un vendedor sin acceso de cobro quedaría excluido.

### D. Todo usuario activo con entrada

No recomendada. Consecuencia: máxima similitud con el helper estricto Legacy, pero vuelve vendedores a perfiles administrativos u operativos no comerciales.

### E. Nuevo catálogo `Empleados`

No recomendada para esta fase. Consecuencia: permitiría personas sin cuenta CheckApp, pero crea doble identidad, conciliación, estado, sucursal y seguridad. Sólo procede si el negocio confirma vendedores sin `Usuarios`.

### F. Sin asistencia, sólo capacidad

No recomendada. Consecuencia: desbloquea UI rápidamente, pero elimina una regla Legacy comprobada y permitiría vender desde una sucursal sin presencia registrada.

## Decisiones que realmente requieren aprobación

La recomendación reduce el diseño a dos decisiones, presentadas con opción sugerida:

1. **Identidad del vendedor.** Recomendado: todo vendedor operativo debe corresponder a un `Usuario` CheckApp. Si se rechaza porque existen vendedores sin cuenta, se necesita primero un dominio `Empleado` nuevo y el backlog cambia materialmente.
2. **Captura de asistencia.** Recomendado: autoservicio del propio usuario autenticado en su sucursal adscrita, sin importar contraseña/NFC Legacy. Si se requiere que un tercero registre a otra persona, hace falta permiso, motivo y auditoría adicionales antes de implementar.

No requieren decisión adicional en esta fase: puestos equivalentes, caja como filtro de presencia, tabla multisucursal, tolerancias/retardos, nombres de puestos, grants a roles existentes o bypass de SuperAdmin. Permanecen fuera o ya están resueltos por la evidencia.

## Cierre

La solución nativa de CheckApp no es copiar `empleado`, `logdia` y `puesto` por nombre. Es conservar la identidad real `Usuarios`, declarar explícitamente la función vendedor y demostrar presencia con eventos auditables. Esto permite completar Nueva Venta, Cotizaciones→Pedido, Devoluciones y Pedidos sin alterar Login, sin inventar puestos y sin degradar la regla Legacy de aceptación.

Hasta que existan aprobación, metadatos físicos certificados, contratos desplegados y asignaciones reales, Comercial debe continuar bloqueado de forma explícita. Este documento es una propuesta técnica ejecutable y ordenada; no autoriza schema, datos, permisos ni runtime.
