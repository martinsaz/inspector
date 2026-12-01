# COM-VTA-01R — base corregida para Ventas, Cotizaciones, Devoluciones y Pedidos

## COM-VTA-11 — integración de schema al alta empresarial (2026-10-19)

El alta empresarial ya invoca un endpoint interno HMAC con actor fijo `CHECKAPP_COMPANY_REGISTRATION`; la API resuelve nuevamente el tenant desde el catálogo y ejecuta preflight read-only, bootstrap y migración oficiales de Comercial V2 y Asistencia V1. El navegador no envía connection string y no se modificaron login, cookies, sesión, claims, roles ni grants. `Conexion` conserva estado resumido de Comercial y `BootstrapCompleto` sólo se activa cuando el bootstrap organizacional y los dos scopes terminan compatibles. El proceso es idempotente y bloquea estados desconocidos/incompatibles antes de cualquier reparación implícita.

Cobertura nueva: contexto inválido fail-closed, scopes ya compatibles sin provisión, bootstrap+migración oficiales, bloqueo del preflight antes de escritura y rechazo de scopes parciales sin migración/reparación automática. Comercial `127/127` PASS; regresión `1080/1081`, con el único fallo histórico LP08 por valores compartidos `550/0`. CHECKAPPERP no se abrió porque `MOKA_CHECKAPPERP_QA_CONNECTION` no está disponible de forma segura; su estado físico queda NO VERIFICADO y no hubo SQL allí. Checklist y matriz de backlog: `COM_VTA_11_CIERRE_BACKLOG_Y_QA_MANUAL_20261019.md`.

Fecha: 2026-10-18

Estado: `IMPLEMENTADO Y SCHEMA QA CERTIFICADO / QA VISUAL AUTENTICADA DENISSE PENDIENTE / NO APROBADO PO / NO FROZEN`

## Cierre técnico de pantallas y schema UMBRELLA — sin ID COM-VTA-09

> Precisión de trazabilidad: `COM-VTA-09` pertenece exclusivamente al diagnóstico de Crédito local en `COM_VTA_09_TICKET_CREDITO_DIAGNOSTICO_20261019.md`; no identifica esta implementación.

Las cuatro superficies solicitadas quedan programadas con patrón CheckApp: Nueva venta, Cotizaciones por reutilización del módulo FROZEN existente, Devoluciones y Pedidos. API y MVC aplican tenant firmado, permiso exacto por pantalla, autoridad server-side, paginación y detalle. Cotización→Pedido exige estado histórico `Autorizada=3` y rehidrata cabecera, partidas y snapshots oficiales; Venta acepta referencias múltiples de Pedido por partidas completas; Pedido no mueve inventario; Devolución conserva línea completa, motivo y NC obligatoria, reintegra la sucursal operadora y continúa fail-closed cuando falta política de días por sucursal. Servicios y pagos avanzados no se habilitan sin regla/adaptador real.

Nueva venta incorpora un panel de personal comercial respaldado por API real: consulta usuarios de la sucursal, permite configurar explícitamente capacidad `VENDEDOR` y registrar Entrada/Salida. La persistencia usa transacción Serializable, tenant+sucursal, actor autenticado, bitácora append-only, fecha de negocio de Ciudad de México y `OperationKey` idempotente. No deriva capacidad desde roles o puestos. La elegibilidad de venta continúa exigiendo cuenta activa, capacidad vigente, sucursal coincidente y último movimiento del día `ENTRADA`; cajero y vendedor permanecen identidades distintas.

Con autorización expresa de Denisse se ejecutó el framework oficial de schema únicamente en UMBRELLA 163. Comercial V1 creó 15 tablas, la migración oficial V1→V2 agregó `ComercialUsuariosCapacidades` y Asistencia V1 creó `UsuariosAsistenciaMovimientos`. La certificación posterior fue estrictamente read-only sobre `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`: Comercial 16/16, estado V2 y hash exacto; Asistencia 1/1, estado V1 y hash exacto; cero intentos activos y gates oficiales `COMPATIBLE` en ambos scopes. El normalizador de drift reconoce la representación equivalente de SQL Server `IN (1)` como `= 1`, cubierta por pruebas, sin relajar diferencias reales.

No se insertaron capacidades, asistencias, ventas, pedidos, devoluciones, políticas, usuarios, roles, grants ni fixtures. Focal Comercial/Asistencia `114/114` PASS; gate/normalizador `75/75` PASS; JavaScript PASS. La regresión completa quedó `1067/1068` y conserva únicamente el fallo histórico de `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles` causado por datos compartidos LP-08. La QA física autenticada y responsive 1440/820/390 no se declara: requiere la sesión manual de Denisse y permisos reales existentes, sin fabricar identidad ni grants.

## Avance COM-VTA-08 — capacidad comercial explícita por usuario

Denisse confirmó que CheckApp no dispone de puestos equivalentes a Legacy. Por ello queda superada la propuesta de configurar capacidad por `UsuariosPuestos`: la recomendación vigente usa `Usuarios` como identidad, `ComercialUsuariosCapacidades` para asignar `VENDEDOR` explícitamente y `UsuariosAsistenciaMovimientos` para demostrar presencia. Roles/permisos siguen autorizando pantallas y no conceden capacidad laboral.

El diseño propone `Asistencia V1` y `Comercial V2` como contratos aditivos, sin modificar el hash de Comercial V1. Ninguno fue implementado ni ejecutado. Hasta su aprobación, certificación física y configuración real, Comercial continúa fail-closed con `VENDEDORES_ASISTENCIA_NO_CONFIGURADA`. Expediente vigente: `COM_VTA_08_PROPUESTA_CAPACIDAD_COMERCIAL_ASISTENCIA_20261018.md`.

## Avance COM-VTA-07 — diseño nativo de asistencia y vendedor elegible

La sesión publicada Legacy de `indicadores/tesoreria/asistencia-personal`, Raramuri y sazapi se inspeccionaron en modo read-only. Se confirmó la regla estricta: empleado activo cuyo último movimiento del día es entrada en la tienda operadora. El cajero deriva del usuario autenticado y es distinto del vendedor seleccionado. Un endpoint Legacy más antiguo agrega todos los empleados como fallback; esa relajación no se adopta.

La adaptación propuesta usa identidades reales CheckApp: `Usuarios`, `Roles.Permisos` y `Sucursales`. Rol autoriza la pantalla, `Usuarios.idSucursal` conserva la única sucursal operativa persistida y asistencia expresa presencia; ninguno aislado convierte a toda persona en vendedor. COM-VTA-08 sustituyó la propuesta histórica por puesto: el diseño vigente usa movimientos append-only por usuario+sucursal y capacidad `VENDEDOR` explícita por usuario. Elegibilidad exige tenant, usuario activo, capacidad vigente, sucursal coincidente y último movimiento `ENTRADA` en esa sucursal durante el día calendario de Ciudad de México.

No se implementó schema ni runtime, no se registró asistencia y no se modificaron usuarios, roles, permisos o datos. Legacy ya resuelve movilidad como una sola sucursal mutable y día calendario de México. La pregunta histórica sobre puestos quedó superada; las decisiones vigentes y recomendación ejecutable están en COM-VTA-08. Hasta aprobarlas y certificar contrato físico, `VENDEDORES_ASISTENCIA_NO_CONFIGURADA` continúa siendo el comportamiento correcto. Expedientes: `COM_VTA_07_DISENO_ASISTENCIA_VENDEDORES_20261018.md` y `COM_VTA_08_PROPUESTA_CAPACIDAD_COMERCIAL_ASISTENCIA_20261018.md`.

## Avance COM-VTA-06 — catálogos autoritativos, política por sucursal y dependencia real de asistencia

La API expone catálogos paginados y tenant-safe de Clientes, Sucursales e identidades vendibles Producto, Servicio, Variante y Presentación. Cada identidad resuelve su precio mediante LP-08 para nivel 1..10; el navegador no aporta precio ni tenant como autoridad. Nueva venta permite preparar partidas localmente y valida cantidades enteras o decimales según la unidad oficial. Pedidos ya abre detalle de sus partidas. Devoluciones carga motivos oficiales y permite seleccionar únicamente líneas completas disponibles antes de cualquier intento de registro.

La fuente Legacy confirma que un vendedor elegible exige empleado activo y último movimiento del día de tipo entrada en la misma tienda (`empleado + logdia`). CheckApp sólo tiene asociación de usuario a sucursal; eso no prueba asistencia. Por tanto, `Usuarios.idSucursal` no se usa como sustituto y el catálogo `vendedores` falla explícitamente con `VENDEDORES_ASISTENCIA_NO_CONFIGURADA`. Cobrar Venta, crear Pedido y confirmar Devolución permanecen deshabilitados en UI hasta que exista un contrato CheckApp de asistencia autorizado; no se inventa vendedor elegible.

El contrato candidato Comercial V1 incorpora una tabla número 15, `ComercialSucursalesConfiguracion`, con clave tenant+sucursal y `DiasParaDevolver` nullable, sin default. Producción registra `SqlComercialReturnPolicyProvider`: obtiene exclusivamente ese valor para la sucursal operadora y falla `POLITICA_DEVOLUCION_SUCURSAL_NO_CONFIGURADA` si no existe. No se adoptó el valor Legacy ni otro número global. Esta ampliación sólo existe como factory/manifest/package/preflight; no se ejecutó DDL, DML, seed, grant ni preflight físico.

Validación final: `node --check` PASS; suite focal Comercial `71/71` PASS; regresión `1026/1027`, con el mismo único fallo histórico `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles` por datos LP-08 compartidos. API y MVC compilaron dentro de esas corridas. No se levantaron runtimes; puertos 5127/5200 quedaron libres. Sin sesión autenticada no se ejecutó QA física 1440/820/390 y no hay aprobación PO.

## Avance COM-VTA-05 — conversión autoritativa y lecturas de operación

La conversión Cotización→Pedido dejó de aceptar las partidas enviadas por el navegador. Si el request contiene `IdCotizacion`, el API exige que la cabecera tenant-scoped esté activa, no archivada, en estado histórico `Autorizada=3` y que cliente/sucursal coincidan exactamente. Después carga las partidas oficiales activas desde `CotizacionesPartidas`; reutiliza su snapshot LP-08 y el `PrecioUnitario` autorizado (incluido override) sin ejecutar una nueva resolución de precio. Un snapshot incompleto, una identidad ya no vigente o cualquier intento de enviar líneas junto con la cotización falla cerrado.

Se añadieron consultas paginadas tenant-safe de Pedidos y Ventas, detalles de Pedido/Venta, proxies MVC y captura JS para listado de Pedidos y búsqueda/detalle de tickets en Devoluciones. La UI sólo habilita consultas tras `runtime`/gate exitoso. El alta/cobro permanece deshabilitado mientras no existan opciones autoritativas completas y el schema físico no esté certificado.

La política de devolución se convirtió inicialmente en `IComercialReturnPolicyProvider` fail-closed. Ese estado intermedio queda superado por COM-VTA-06: la composición vigente registra el proveedor SQL tenant+sucursal sobre el contrato candidato, todavía sin tabla física ni valor sembrado.

Validación: suite focal Comercial `68/68` PASS (incluye estado/tenant/cliente/sucursal/spoofing, rutas UI y fail-closed de política), compilación API/MVC incluida PASS, `node --check` PASS. Regresión completa `1023/1024`; único fallo histórico `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles` por datos compartidos LP-08. No se ejecutó SQL, DDL/DML, preflight físico, grants ni cambios de datos. El navegador permaneció en Login, por lo que no hubo certificación visual autenticada. Al cerrar la corrida se detuvieron únicamente los procesos LUKA `33522/33527`; puertos `5127/5200` libres.

## Reconciliación con protocolo LUKA vigente

El protocolo íntegro compartido por Denisse se materializó desde Library como `/Users/denissemendiola/dev/Inspecciones/.library-input/Texto pegado.md` y se contrastó con los cuatro `AGENTS.md`/`CLAUDE.md`, este expediente y el mecanismo de schema existente.

- La creación de factory, contrato, manifest, paquete y preflight como código inerte ya está autorizada; no requiere una aprobación genérica adicional. Se retiró `PO_SCHEMA_REVIEW_REQUIRED` del preflight.
- La falta de códigos o grants reales no bloquea continuar dominio, contratos, pruebas ni interfaces fail-closed. Sí constituye `STOP_PO` antes de modificar Roles/Permisos, menú protegido o asignaciones existentes.
- El protocolo reconoce CHECKAPPERP como laboratorio técnico, pero la restricción específica de este ticket continúa siendo empresa QA `163 / UMBRELLA`. No se autoriza por inferencia usar CHECKAPPERP, otras empresas ni fixtures externos.
- Los comandos oficiales de runtime son `dotnet run --launch-profile http`, API `5127` y MVC `5200`; todo proceso iniciado para QA debe inventariarse y detenerse. En esta reconciliación los tres puertos `5127/5200/5201` estaban libres y no había procesos CheckApp/.NET propios pendientes.
- La QA visual física sigue siendo obligatoria cuando existan pantallas. Tests internos y revisión de código no equivalen a certificación física ni aprobación PO.
- `NO_CERTIFICADO_FISICAMENTE` es el resultado correcto cuando falte una identidad de permiso; queda prohibido fabricar usuarios, roles o grants temporales.

## Corrección explícita del expediente anterior

La primera redacción de COM-VTA-01 se construyó con observación del navegador y documentos locales; no había auditado directamente `/Users/denissemendiola/dev/Raramuri.blzr` y `/Users/denissemendiola/dev/sazapi`. Esta revisión sí leyó ambos repositorios y **supera**, sin convertirlas en decisiones aprobadas, estas afirmaciones anteriores:

- `surtimiento total exacto del Pedido`: incorrecto. Legacy acepta una o varias referencias y actualiza las partidas/referencias enviadas. CheckApp modela aplicaciones Venta↔Pedido por partida completa; el Pedido se cierra cuando todas sus partidas quedan surtidas.
- `devolución proporcional o parcial`: incorrecto para paridad. Legacy selecciona el renglón vendido completo, exige motivo y lo marca devuelto una sola vez.
- `salida NC/vale por decidir`: resuelto. La devolución emite siempre Nota de Crédito; un Vale nuevo sólo surge por sobrante al aplicar documentos en una venta posterior.
- `consumo parcial de NC/vale pendiente`: resuelto. El cobro Legacy aplica el importe completo validado del documento.
- `sucursal de devolución cruzada pendiente`: resuelto. Legacy reintegra existencias en la sucursal operadora (`tiendaFinal`), conservando la sucursal original como trazabilidad.
- `caja formal obligatoria`: no está en la fuente. CheckApp sí exige contexto/código de caja explícito y nunca replica el fallback Legacy `1`.
- `manifiesto y DDL manual como mecanismo`: sustituido. El contrato, manifest, SQL candidato y paquete se producen con el framework oficial CheckApp.

## Evidencia fuente

| Regla | Fuente directa comprobada | Adaptación CheckApp |
|---|---|---|
| Venta | `sazapi/Endpoints/Program.Endpoints.Ventas.cs`, handler `/ventas/cobrar` | plan transaccional tenant-safe, LP-08 e Inventario V1 |
| Pedido | `guardarPedidoClienteHandler`, `PedidoRefs`, actualización `detorder/orders` | aplicaciones por `idPedidoDetalle`, sin Reserva |
| Devolución | `/ventas/devoluciones/crear`, `notascre`, `detdev`, `ExecuteActExis25Async(... tiendaFinal ...)` | línea completa, motivo, NC obligatoria, sucursal origen+operadora |
| Documentos | validación NC/VC y suma de `doc.Monto` | documento inmutable, consumo total y ledger de movimientos |
| Formas de pago | catálogo `formaspago` y clasificación en cobro | catálogo de capacidades configurable, no columnas `fma` |
| Cotizaciones | `Program.Endpoints.Cotizaciones.cs` | se conserva enum CheckApp existente; Pedido guarda vínculo/auditoría |
| Vendedor/cajero | vendedor seleccionado/elegible; cajero derivado del usuario autenticado | identidades y snapshots separados; sin fallback a `1` |

Capacidades reales encontradas: efectivo, cheque, tarjeta, crédito, monedero/Club Familiar, gift card/cupón, Billetiza, depósito/giro, vales de despensa, claves fiscales dinámicas y documentos NC/VC. Crédito, monedero, gift card, Billetiza y fiscal requieren sus validadores/adaptadores reales; no se degradan a un pago genérico ni se excluyen arbitrariamente.

Fallos Legacy que no se copian: DDL oportunista, índice de idempotencia global, `MAX+1`, fallbacks de vendedor/caja, cantidades enteras de inventario, estados inconsistentes de Pedido, captura débil de documentos en Pedido y cancelación de NC por borrado.

## Núcleo corregido

- `ComercialLp08Adapter` conserva snapshots LP-08 y, cuando el precio se resuelve sin `IdListaPrecio`, aplica el patrón certificado de Cotizaciones: `EnsureListaAsync` y segunda resolución.
- Pedido requiere cliente, vendedor, cajero y caja; puede originarse desde Cotización Autorizada sin modificar los estados históricos de Cotizaciones.
- Venta libre no referencia pedidos; Venta desde Pedido recibe una o varias referencias y partidas completas. No exige vender el Pedido completo en una sola venta.
- Producto, Variante y Presentación inventariables generan efectos en unidad base; Servicio no mueve inventario.
- Devolución exige ventana vigente, renglón completo, motivo, vendedor/cajero/caja y sucursal operadora. Emite NC obligatoria. Servicios permanecen como capacidad **no habilitada por evidencia ausente**, no como regla nueva de “no retornable”.
- Cobro valida cobertura, tarjeta no mayor al total, consumo completo de NC/vale, cambio sólo con efectivo y Vale por sobrante documental.
- La orquestación conserva idempotencia `(idEmpresa, tipo, OperationKey)` y rollback simulado; el adaptador SQL real todavía no existe.

## Continuación segura de aplicación — COM-VTA-02

Se prepararon servicios de aplicación y contratos sin registrar runtime ni aparentar operaciones exitosas:

- `ComercialRuntimeGuard` exige en orden scope, gate, schema físico, permiso de lectura y permiso de escritura. Los códigos deben llegar de una composición oficial; no contiene números inventados.
- `DisabledComercialQueryRepository` falla con `COMERCIAL_RUNTIME_NOT_ENABLED`; nunca convierte tablas ausentes en listas vacías aparentemente válidas.
- `ComercialInventoryV1Adapter` transforma salida de Venta y entrada de Devolución al contrato certificado `InventarioMovimientoRequest`, conserva tenant/sucursal/producto/variante, usuario autenticado y operation key, y nunca genera `Reserva`.
- `ComercialPaymentCapabilityRegistry` permite que la validación monetaria central procese formas básicas, pero exige adaptador exacto para crédito, monedero, gift card/cupón, fiscal y Billetiza. La ausencia falla cerrado.
- `ComercialEndpointApplicationService` prepara las operaciones Crear Pedido, Cobrar Venta, Crear Devolución y Cancelar Pedido. El guard corre antes de planner, capacidades o persistencia.
- Ninguno de estos tipos está registrado en DI ni existe `ComercialController`; por tanto no hay endpoints alcanzables antes de seguridad/schema oficiales.

UI evaluada:

- `/Ventas/Cotizaciones` reutiliza mediante redirect el módulo funcional y FROZEN `/Cotizaciones/Reporte`; no duplica ni modifica su pantalla.
- `/Ventas/Pedidos` no se expone todavía: sin repositorio físico, scope/gate y permiso oficial cualquier listado o acción sería ficticio.
- `/Ventas/Nueva` y `/Ventas/Devoluciones` conservan los placeholders históricos sin agregar POST, Guardar, Cobrar ni éxito simulado. La UI funcional y su QA visual comienzan sólo cuando existan endpoints seguros y persistencia real.

## Contrato oficial candidato, todavía inerte

`ComercialSchemaContractFactory` produce un `SchemaContract` V1 de 15 tablas:

1. `ComercialFormasPago`
2. `ComercialMotivosDevolucion`
3. `ComercialSucursalesConfiguracion`
4. `PedidosClientes`
5. `PedidosClientesDetalle`
6. `PedidosClientesHistorial`
7. `Ventas`
8. `VentasDetalle`
9. `VentasPagos`
10. `VentasPedidosAplicaciones`
11. `ComercialDocumentos`
12. `ComercialDocumentosMovimientos`
13. `Devoluciones`
14. `DevolucionesDetalle`
15. `ComercialOperaciones`

Incluye claves candidatas `(idEmpresa,id)`, FKs compuestas, checks de estados/identidades/importes, uniques tenant-safe, índices operativos por fecha/estado/cliente/sucursal, auditoría de Pedidos, idempotencia, vendedor/cajero/caja, LP-08, movimientos Inventory V1, NC/vale y motivos.

`ComercialV1MigrationPackage` usa los tipos oficiales `SchemaMigrationPackage` y `SchemaMigrationDefinition`, SQL generado por `SchemaProvisionSqlGenerator`, manifest de `SchemaManifestProvider`, hashes SHA-256, precondiciones físicas de claves candidatas, transacción única, `Risk=High` y `AutoApplicable=false`.

`ComercialSchemaPreflight` es puro: comprueba consistencia estructural y hashes sin abrir conexiones. Siempre reporta `IsExecutable=false` con blockers de registro, claves externas y certificación SQL pendiente en un tenant expresamente autorizado. No contiene un bloqueo genérico de aprobación para generar el contrato como código.

El archivo histórico `Scripts/comercial-v1-proposal.sql` se conserva para trazabilidad como marcador `OBSOLETO / NO EJECUTAR` y falla con `THROW`. Ya no contiene DDL paralelo.

No existe `DatabaseScopes.Comercial`; no se modificaron provider, known versions, package provider, gate, bootstrapper, DI, startup ni invocaciones del runner. Por ello el paquete no puede ejecutarse accidentalmente.

## Precondiciones aún no certificadas

Antes de registrar el scope se debe certificar en metadatos físicos una clave candidata exacta `(idEmpresa,id)` para `Clientes`, `Sucursales`, `Cotizaciones`, `ListaPreciosListas`, `ProductosServicios`, `ProductosServiciosVariantes`, `ProductosServiciosPresentacionesVenta` e `InventarioMovimientos`. La existencia en el contrato no sustituye esa comprobación.

La ruta técnica posterior es: preflight read-only → certificación SQL sólo en el tenant que Denisse autorice expresamente → runner oficial → drift/gate/rollback/concurrencia. CHECKAPPERP no se incorpora por inferencia a este ticket y UMBRELLA no se escribe en la fase actual.

## Archivos

Dominio y reglas:

- `Models/Comercial/ComercialModels.cs`
- `Models/Comercial/ComercialWorkflowModels.cs`
- `Models/Comercial/ComercialPaymentModels.cs`
- `Services/Comercial/ComercialRulesService.cs`
- `Services/Comercial/ComercialPlanningServices.cs`
- `Services/Comercial/ComercialPaymentPlanningService.cs`
- `Services/Comercial/ComercialLp08Adapter.cs`
- `Services/Comercial/ComercialTransactionOrchestrator.cs`
- `Services/Comercial/ComercialRuntimeGuard.cs`
- `Services/Comercial/ComercialRepositoryContracts.cs`
- `Services/Comercial/ComercialInventoryV1Adapter.cs`
- `Services/Comercial/ComercialPaymentCapabilities.cs`
- `Services/Comercial/ComercialEndpointApplicationService.cs`

Schema inerte:

- `Services/Tenant/ComercialSchemaContractFactory.cs`
- `Services/Tenant/ComercialV1MigrationPackage.cs`
- `Services/Tenant/ComercialSchemaPreflight.cs`
- `Services/Tenant/ComercialV1ContractProposal.cs` — adaptador obsoleto de compatibilidad
- `Scripts/comercial-v1-proposal.sql` — marcador obsoleto que falla cerrado

Pruebas:

- `ComercialRulesServiceTests.cs`
- `ComercialWorkflowTests.cs`
- `ComercialTransactionOrchestratorTests.cs`
- `ComercialSchemaContractTests.cs`
- `ComercialLegacyParitySourceTests.cs`
- `ComercialRuntimePreparationTests.cs`
- `ComercialMvcRouteSourceTests.cs`

Las pruebas de paridad leen directamente `sazapi/Endpoints/Program.Endpoints.Ventas.cs`; fallan si desaparecen las anclas fuente de NC, tienda operadora, documentos completos, sobrante/vale, múltiples referencias o capacidades de pago.

## Validación actual

- build API: PASS, 0 errores;
- suite focal Comercial: `50/50` PASS;
- regresión lógica Comercial + Cotizaciones + Inventario + ListaPrecios, excluyendo integraciones SQL dependientes de datos compartidos: `329/329` PASS;
- corrida ampliada anterior, previa a COM-VTA-02, incluyendo integración SQL: `319/320`; el único fallo fue `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles`, que esperaba precios nulos y leyó `550/0` de la instancia compartida. Es preexistente/fuera de alcance; no se corrigieron código ni datos LP ni se repitió acceso SQL en COM-VTA-02;
- manifest y SQL hash deterministas: PASS;
- código fuente Legacy contrastado por tests: PASS;
- SQL Server real, DDL/DML, locks físicos, drift real y UMBRELLA: `0` ejecuciones;
- servicios iniciados/reiniciados: `0`;
- MVC/UI/endpoints/menú/login/permisos/roles: `0` cambios;
- Cotizaciones runtime, ProductosServicios, ListaPrecios, Inventario, OC, Curvas y Kits: `0` cambios funcionales.

Advertencias de paquetes existentes (`NU1701`/`NU1902`) continúan fuera de este alcance.

## Límites y bloqueos genuinos

1. `STOP_PO` únicamente antes de tocar Roles/Permisos, menú protegido o grants reales. Esto no bloquea continuar el núcleo, contratos, pruebas ni guards fail-closed sin códigos inventados.
2. Certificación física de claves candidatas y cualquier ejecución SQL permanecen no realizadas. La disponibilidad general de CHECKAPPERP no vence la restricción específica de trabajar sólo con QA 163; hace falta una instrucción de destino compatible antes de esa futura fase, no para generar código.
3. Los adaptadores CheckApp de crédito, monedero/Club, gift card, Billetiza y fiscal aún no existen. Las capacidades pueden modelarse deshabilitadas/fail-closed mientras se implementan; no bloquean efectivo, tarjeta ni documentos ya comprobados.
4. La devolución de Servicios carece de regla verificable. La capacidad permanece deshabilitada y no bloquea devolución de líneas inventariables.
5. QA visual real queda pendiente hasta que las pantallas y endpoints estén implementados y puedan validarse en `1440/820/390` y resize sin F5.

No quedan como preguntas: surtimiento total, devolución parcial, salida NC/vale, consumo parcial de documentos, sucursal destino de devolución cruzada, diferenciación vendedor/cajero ni presencia de capacidades avanzadas.

## No impacto

- empresa QA 163 / UMBRELLA: datos y schema modificados `0`;
- SQL ejecutado `0`;
- servicios iniciados/reiniciados `0`;
- login, pantallas externas, permisos, roles y SuperAdmin `0`;
- módulos congelados `0`;
- commit/push/publicación `0`.
# Avance COM-VTA-03 — permisos y persistencia preparada

La autorización posterior de Denisse permite representar las cuatro opciones en Roles y Permisos. Se reservaron códigos sin colisión local: `06000000` (Ventas), `06001000` (Nueva venta), `06002000` (Cotizaciones), `06003000` (Devoluciones) y `06004000` (Pedidos). Cada pantalla exige su hijo exacto; el padre no concede hijos. Nuevos roles y roles existentes quedan con esos nodos en cero salvo asignación manual. No se cambió Login ni se otorgaron permisos a usuarios, roles o SuperAdmin.

Se agregó `SqlComercialPersistence`: transacción `Serializable` sobre el `TenantDatabaseDescriptor` verificado, comandos SQL parametrizados y tenant-scoped, idempotencia en `ComercialOperaciones`, persistencia de Pedido/Venta/Pagos/Documentos/Devolución/Nota de crédito y uso del ledger Inventario V1 dentro de la misma transacción. No usa `Reserva`. El código no está registrado en DI ni expuesto por controller: el schema físico Comercial V1 continúa sin certificar y no se ejecutó DDL/DML.

MVC protege `/Ventas/Nueva`, `/Ventas/Cotizaciones`, `/Ventas/Devoluciones` y `/Ventas/Pedidos` con los códigos nuevos. Cotizaciones redirige al módulo FROZEN. Las otras superficies ya no declaran éxito ficticio y permanecen deshabilitadas con un aviso explícito hasta que exista runtime certificado.

Verificación: builds API/MVC sin errores; focal Comercial `62/62` PASS. No se iniciaron servicios, no hubo QA física y la empresa 163/UMBRELLA no recibió cambios.

Bloqueo real para la siguiente fase: antes de publicar endpoints WRITE deben definirse DTOs server-authoritative que resuelvan LP-08, vendedor/cajero, clientes y catálogos desde el tenant firmado; no se aceptarán snapshots ni precios del cliente. Después corresponde registrar scope/gate/schema Comercial V1, ejecutar el preflight read-only y obtener la autorización operativa aplicable antes de cualquier migración o seed.

## COM-VTA-04 — integración autoritativa y gate físico (2026-10-18)

- Se registró únicamente el scope y gate físico read-only de Comercial V1. El gate compara el contrato completo y devuelve `503` si falta o difiere cualquier objeto; no provisiona, migra ni adopta baseline.
- MVC firma el contexto de empresa/usuario y sólo proxifica rutas con el nodo exacto del flujo. API vuelve a validar firma, inputs tenant, permiso y gate antes de abrir SQL de negocio.
- Los requests del navegador sólo contienen identificadores y cantidades comerciales. Producto/servicio, variante/presentación, equivalencia base, CausaInventario, LP-08, cliente, sucursal, vendedor, cajero, forma de pago, documento y motivo se resuelven de nuevo desde UMBRELLA al ejecutar.
- Devolución no acepta cantidad arbitraria: toma el remanente completo de la partida. La política de días debe existir en configuración; su ausencia bloquea con `POLITICA_DEVOLUCION_NO_CONFIGURADA`.
- Operaciones mutables usan transacción Serializable e idempotencia por tenant/tipo/key con hash canónico; doble envío idéntico retorna el resultado original y reutilización con payload distinto falla cerrado.
- Pago avanzado (crédito, monedero, gift, fiscal, Billetiza) sigue bloqueado si no hay adaptador real. Servicios siguen sin devolución si no hay regla habilitante.
- Evidencia: builds API/MVC PASS; focal Comercial 67/67 PASS; suite completa 1017/1018 con único fallo preexistente `ListaPreciosMatrixSqlIntegrationTests` por estado compartido LP-08. API/MVC oficiales iniciaron en 5127/5200 y se detuvieron; Swagger mostró las seis rutas y una llamada sin contexto firmado devolvió 401. La QA visual autenticada no pudo continuar porque las sesiones CheckApp locales estaban en Login; no se usaron credenciales ni se alteró Login.
- Cambios de esquema, datos, roles/grants, usuarios y producción: 0. Pendiente real para habilitar UI: provisionamiento/certificación Comercial V1 en UMBRELLA por flujo autorizado, configurar política de devolución y una sesión QA con permisos explícitos; después corresponde QA manual de Denisse.

### Preflight autorizado y plan de ejecución pendiente

`ComercialAuthorizedPreflight` quedó preparado para ejecutar exclusivamente sobre el `TenantDatabaseDescriptor` firmado de UMBRELLA: resuelve `DatabaseIdentity`, valida físicamente Comercial V1 y comprueba las claves candidatas `(idEmpresa,id)` de Clientes, Sucursales, Cotizaciones, ListaPreciosListas e InventarioMovimientos. Sólo usa metadatos/SELECT. No registra baseline o versión y no ejecuta DDL/DML. No se ejecutó porque la sesión CheckApp local está en Login; el único dato requerido para hacerlo es que Denisse inicie sesión en QA, sin compartir contraseña.

Una futura ejecución autorizada debe seguir este orden: (1) resolver y registrar sólo la identidad sanitizada de UMBRELLA; (2) correr `ComercialAuthorizedPreflight`; (3) exigir claves candidatas completas y clasificar esquema vacío, parcial o incompatible; (4) si es vacío y el preflight es limpio, presentar hash/manifest/SQL hash de `ComercialV1MigrationPackage`; (5) ejecutar una sola vez mediante el runner oficial, transacción única y `AutoApplicable=false`; (6) validar físicamente el contrato y gate; (7) segundo run no-op; (8) smoke tests read-only; (9) recién después, fixtures QA tenant-scoped con cleanup. No usar CHECKAPPERP sin una autorización separada que defina su propósito.

La búsqueda exhaustiva en contratos CheckApp no encontró fuente de `DiasParaDevolver` por sucursal. Como Legacy la aplica por tienda, se retiró el fallback global: Devoluciones falla `POLITICA_DEVOLUCION_SUCURSAL_NO_RECUPERADA` hasta recuperar el contrato real. No se propone columna, tabla o valor por defecto.

### Inventario exacto aún pendiente para UI completa

- Endpoint tenant-safe de opciones paginadas para clientes, sucursales, vendedores e identidades vendibles con variante/presentación y LP-08.
- Contrato de lectura de Cotización autorizada y conversión a Pedido conservando `idCotizacionOrigen`; actualmente el planner exige estado 3, pero el controller provisional no rehidrata la Cotización y por ello no debe habilitarse esa conversión.
- Consultas/listados de Pedidos, detalle de Venta/ticket y búsqueda de Venta para devolución.
- JavaScript de captura, selección de partidas, múltiples Pedidos, pagos y render de errores/gate. Los POST/proxy existen, pero los controles continúan deshabilitados para no aparentar una UI funcional.
- Adaptadores reales de crédito, monedero, gift card, fiscal y Billetiza. Sin ellos esas familias continúan bloqueadas.

## COM-VTA-05/06 — runtime físico, configuración y frontera de pagos (2026-10-19)

El contrato Comercial V2 y Asistencia V1 fue provisionado y validado físicamente sólo en QA163/UMBRELLA mediante el framework oficial. La política de devolución ya no usa fallback global: `ComercialSucursalesConfiguracion.DiasParaDevolver` se consulta y actualiza por tenant+sucursal. Vacío significa deshabilitado/fail-closed; no se sembró ni se inventó ningún número de días.

Se añadió el nodo `06005000 Configuración comercial`, inicialmente `0/0` y sin grants. Configurar capacidad de vendedor, registrar asistencia administrativa o modificar política de devolución exige WRITE de ese nodo; consultar vendedores elegibles o la política conserva el READ del flujo. SuperAdmin no recibe bypass comercial. El protocolo reconoce exclusivamente `denisse@checkapp.com.mx` como cuenta QA autorizada conocida para `163 / UMBRELLA`; no autoriza sustituirla por otra cuenta, reasignarla, modificar usuarios o roles legítimos ni conceder permisos temporales. No se ejecutó DML de autorización.

### Inventario autoritativo de integraciones de pago

La consulta SQL read-only sobre `sql5111 / db_a883c3_checklist` comprobó:

- `ComercialFormasPago` existe pero contiene **0 filas** para QA163.
- No existen tablas de crédito/cartera, monedero/Club Familiar, gift card/cupón, Billetiza ni facturación/fiscal.
- `Clientes` sólo aporta `LimiteCredito`, `Rfc` y `RegimenFiscal`; el límite aislado no permite calcular saldo dispuesto, vencimiento ni disponibilidad autoritativa.

La naturaleza de cada integración se verificó contra las fuentes Legacy de sólo lectura:

| Familia | Fuente real Legacy | Naturaleza | Estado CheckApp |
|---|---|---|---|
| Crédito | `socios` + ledger `creditos`/abonos y validación `GetVentaCreditoValidacionAsync` | local al tenant Legacy | no disponible: falta ledger/cartera equivalente |
| Monedero / Club Familiar | clasificación/relación de socios + movimientos `monedero` | local al tenant Legacy | no disponible: faltan socio titular, saldo y movimientos |
| Gift card / cupón | `giftcard`, movimientos y columnas de pago; cupón genérico en cobro | local al tenant Legacy | no disponible: faltan saldo, vigencia, consumo y ledger |
| Billetiza | `Program.Endpoints.Billetiza.cs`, esquema y redención/emisión transaccional | local al tenant Legacy, no API externa | no disponible: no existe su esquema/ledger en QA163 |
| Fiscal / CFDI | configuración fiscal, certificados y PAC/timbrador | servicio externo + configuración local sensible | no disponible: no hay adaptador PAC, certificado ni configuración tenant |

No se implementó un adaptador parcial basado sólo en `LimiteCredito`, una referencia textual o una respuesta simulada. Hacerlo permitiría sobregiro, doble consumo o timbrado aparente.

Esto no cierra la paridad local. La construcción mínima legítima, derivada de la fuente y todavía sin valores/fixtures, es:

- Crédito: configuración por cliente de límite, plazo en días, número de pagos y tasa; cartera por Venta/parcialidad con secuencia, vencimiento y saldo; abonos/movimientos e idempotencia. La disponibilidad es límite menos cartera abierta y se bloquea si existe vencido.
- Monedero/Club: participación del cliente, relación miembro→titular, regla que sólo permite redimir al titular, ledger de movimientos firmados (generación/consumo) e idempotencia. Los porcentajes de generación pertenecen a configuración comercial por catálogo/marca, no a la forma de pago.
- Gift card/cupón: código/folio, activo/estatus, vigencia, saldo original/disponible, y movimientos de emisión/consumo con idempotencia. La validación y el descuento de saldo deben compartir la transacción de Venta.
- Billetiza: activación por sucursal, monto mínimo, modo de aplicación, campañas/categorías, vigencias, prefijo, restricción de sucursal emisora, cupón con saldo y ledger de redenciones idempotente. La fuente confirma que es un subsistema SQL local.
- Fiscal/CFDI: datos fiscales completos del receptor, configuración del emisor/serie/folio, referencia segura a CSD/clave y credenciales/endpoint PAC. El timbrado no puede formar parte de una transacción SQL distribuida: requiere operación durable/outbox, reintento idempotente y conciliación de UUID/estado.

`ComercialPaymentCapabilityRegistry` ahora forma parte real de DI y el controller usa esa instancia; ya no crea un registro vacío ad hoc. El catálogo devuelve `Disponible` y `CodigoNoDisponible` por familia. Las formas básicas permanecen disponibles con la validación monetaria central; una familia avanzada sólo se habilita cuando existe un adaptador inyectado exacto. La UI deshabilita opciones no configuradas antes del cobro y el servidor conserva el rechazo específico como segunda barrera:

- `CAPACIDAD_CUPON_GIFTCARD_NO_CONFIGURADA`
- `CAPACIDAD_CREDITO_NO_CONFIGURADA`
- `CAPACIDAD_MONEDERO_NO_CONFIGURADA`
- `CAPACIDAD_FISCAL_NO_CONFIGURADA`
- `CAPACIDAD_BILLETIZA_NO_CONFIGURADA`

Además, `IComercialTransactionalPaymentCapabilityAdapter` es ahora requisito de habilitación. El orquestador invoca `ApplyAsync` después de insertar la Venta y antes de inventario/commit, dentro de la misma transacción `Serializable`; cualquier fallo revierte cabecera, pagos, saldo/cartera e inventario. Un adaptador que sólo implemente validación previa permanece no disponible. Este puerto permite construir crédito, monedero, gift/cupón y Billetiza sin la carrera TOCTOU del diseño anterior. Fiscal deberá implementar el patrón durable/outbox indicado, no fingir atomicidad con el PAC.

El catálogo también conserva `RequiereReferencia` desde SQL. La UI sólo habilita el campo cuando la forma autoritativa lo exige y muestra un mensaje explícito si no hay formas activas o si todas carecen de integración.

Evidencia focal acumulada de configuración, permisos, política, composición de pagos y hardening: `40/40` PASS; namespace Comercial completo `113/113` PASS; rollback transaccional de capacidad incluido; API y MVC compilaron sin errores; `node --check` PASS. La regresión total terminó `1073/1074`; el único fallo sigue siendo `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles`, que esperaba nulos y encontró los valores compartidos LP-08 `550/0`. El primer intento focal fue rechazado únicamente por IPC local de MSBuild dentro del sandbox; la reejecución autorizada terminó PASS. La QA visual autenticada continúa pendiente de que Denisse inicie sesión manualmente con la cuenta QA autorizada en `163 / UMBRELLA`. Si esa identidad no tiene los permisos requeridos, la prueba queda `NO_CERTIFICADO_FISICAMENTE`; este ticket no autoriza modificar cuenta, rol ni grants para completarla.

## Corte técnico 2026-10-19: alcance terminado y seguimiento

El acabado final de las pantallas agregó validación cliente de caja obligatoria en Venta, Pedido y Devolución; referencia obligatoria cuando la forma de pago así lo declara; limpieza fail-closed del vendedor al cambiar de sucursal o fallar su consulta; bloqueo explícito cuando no existen motivos de devolución; y ocultamiento de Cancelar para pedidos fuera de estados Colocado/Preparado. El servidor continúa siendo la autoridad y conserva todas esas validaciones.

Validación no mutante posterior: namespace Comercial `116/116` PASS, `node --check` PASS y regresión completa `1074/1075`; el único fallo permanece en la prueba histórica LP-08 indicada arriba, con los mismos valores compartidos `550/0`. Las cuatro rutas (`/Ventas/Nueva`, `/Ventas/Cotizaciones`, `/Ventas/Devoluciones`, `/Ventas/Pedidos`) redirigen a Login sin sesión, como corresponde. No hubo DML, DDL, grants ni cambios de identidad.

Pendientes separados para seguimiento futuro:

| Funcionalidad afectada | Dependencia comprobada | Siguiente ticket sugerido |
|---|---|---|
| Cobro de Nueva Venta | `ComercialFormasPago` existe con cero filas y `/Ajustes/FormasPago` es sólo placeholder; no hay ABC administrativo CheckApp | Catálogo administrativo de formas de pago, separado de adaptadores financieros y sin seeds inventados |
| Creación de Pedido y selección de vendedor | capacidades y asistencias están vacías; se requieren datos legítimos y autorización existente, no fixtures ni grants | Configuración operativa manual por usuario autorizado y QA del estado fail-closed |
| Devolución | motivos y política por sucursal están vacíos; no existen ventas QA para buscar | Catálogo de motivos/configuración legítima y escenario QA independiente |
| Crédito, Monedero, Gift/Cupón, Billetiza y Fiscal | faltan contratos y adaptadores reales; no se permite simular disponibilidad | Tickets independientes; Crédito parte del diagnóstico `COM_VTA_09`, sin ejecución en este alcance |
| QA visual 1440/820/390 y E2E | no apareció sesión local de `denisse@checkapp.com.mx` en empresa 163 | Reanudar QA manual con esa única identidad autorizada; si faltan permisos, conservar `NO_CERTIFICADO_FISICAMENTE` |

Estos pendientes no invalidan la entrega técnica de navegación, controles, persistencia, estados vacíos/error y protecciones fail-closed; sí impiden afirmar operación E2E o aprobación PO de los flujos que dependen de datos/configuración ausentes.

## COM-VTA-10 — cobertura por base física y alta de empresa (diagnóstico read-only, 2026-10-19)

El contrato no está codificado para UMBRELLA. `ProductosServiciosSchemaContractProvider`, `ProductScopeInventory` y `ProductosServiciosMigrationPackageProvider` registran Comercial V2 y Asistencia V1 globalmente. La ejecución física, en cambio, siempre recibe un `TenantDatabaseDescriptor` y una `DatabaseIdentity`; hoy el único caller productivo para esos dos scopes es `ComercialController.EnsureComercialCompatibilityAsync`, después de validar contexto firmado y autorización. Por ello el bootstrap es *lazy* y actúa sólo sobre la base del tenant que entra al módulo comercial. No existe un rollout global conectado al catálogo de empresas.

La diferencia encontrada es un pendiente de integración del alta de empresa, no un defecto del generador ni autorización implícita para migrar todas las bases. `DatabaseGroupingService.GroupActiveTenantsAsync` ya puede agrupar tenants activos por identidad física, pero no tiene caller de rollout. `ProductosServiciosCompanyBootstrapper` sólo acepta el scope ProductosServicios, exige que su gate ya sea compatible y devuelve `NO_REQUIRED_COMPANY_SEEDS`; no provisiona Comercial ni Asistencia.

### Matriz de evidencia

| Base | Configuración segura disponible en este corte | Inspección física Comercial/Asistencia | Resultado verificable |
|---|---|---|---|
| UMBRELLA / empresa 163 | `ConnectionStrings:CadenaConexionSQLServer`, ya usada por la certificación autorizada | Sí, certificación read-only previa y reconteo read-only de las 17 tablas | `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`; Comercial V2, hash `222a3330300088b59abfdfa38e751d1069ea118a5394eb7489623f54d80cb1a4`; Asistencia V1, hash `2007a2990f876c6a0c23009a44df87948b172dfc667948291812faa58711f318`; 17/17 tablas presentes y cero filas en cada una |
| CHECKAPPERP | El protocolo la reconoce como laboratorio. COM-V2-02R recuperó el mecanismo histórico desde el adjunto PO local preexistente `0600`, inyectándolo sólo al proceso hijo sin imprimir/persistir una copia nueva | Identidad física verificada: `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`. Preflight Comercial `Empty/NO_SCOPE_TABLES_FOUND`, `0/18`, versión/estado `NULL`; no V2 | V2→V3 no ejecutada. El bootstrap Empty del harness falló y revirtió; cleanup final confirmó tablas/estado/attempts Comercial `0/0/0`. UMBRELLA no contactada. Detalle en `COM_V2_02R_CERTIFICACION_CHECKAPPERP_BLOQUEADA_20261020.md` |

El preflight puro de artefactos sí confirma que los contratos generados tienen hashes deterministas, migraciones registradas y `AutoApplicable=false`; eso no sustituye el preflight físico. Para inspeccionar CHECKAPPERP sin mutaciones hace falta que la variable segura esté visible al proceso y que una instrucción posterior autorice expresamente ese destino y propósito. La disponibilidad histórica del laboratorio no amplía por sí sola el destino de este ticket.

### Alta de empresa que debe integrarse en un ticket futuro

El flujo vigente es:

1. `wwwroot/js/login.js` envía `POST /Login/Registrare`.
2. `Controllers/LoginController.cs::Registrare` crea o recupera `Conexiones/{numeroEmpresa}`, genera IDs estables, crea el rol inicial y las filas organizacionales base, y sólo entonces marca `BootstrapCompleto=true`.
3. `Models/Firebase/Conexion.cs` conserva `BootstrapCompleto`, `BootstrapActualizado` y `BootstrapIds`, pero no guarda un resultado por scope.
4. `checklistWs/Program.cs` ya registra resolver, identidad, contratos, bootstrapper, migraciones, locks y gates oficiales.
5. `ProductosServiciosCompanyBootstrapper.cs` no es el orquestador de alta: sólo valida ProductosServicios cuando un endpoint de ese módulo ya fue invocado.

Cambio futuro acotado, sujeto a aprobación: incorporar un endpoint/orquestador administrativo server-side que reciba únicamente la identidad de empresa registrada, resuelva nuevamente su conexión desde el catálogo, agrupe por `DatabaseIdentity`, ejecute preflight read-only de Comercial y Asistencia y clasifique `NO_OP`, `BOOTSTRAP_CANDIDATE`, `MIGRATION_CANDIDATE` o `REQUIRES_REVIEW`. `LoginController.Registrare` podría invocarlo antes de cerrar el alta, pero DDL/migración debe permanecer separada del registro Firebase y condicionada por política explícita. Deben modificarse, como mínimo, `LoginController.cs`, `Program.cs` y un nuevo servicio/controlador de orquestación; `Conexion.cs` sólo si PO decide persistir un estado resumido no secreto. También se requieren pruebas de reintento, base compartida, fallo parcial y prohibición de reparar automáticamente estados `PARTIAL`, `UNKNOWN` o `FUTURE`.

### Inventario y superficies entregadas

Las 17 tablas son: `ComercialFormasPago`, `ComercialMotivosDevolucion`, `ComercialSucursalesConfiguracion`, `PedidosClientes`, `PedidosClientesDetalle`, `PedidosClientesHistorial`, `Ventas`, `VentasDetalle`, `VentasPagos`, `VentasPedidosAplicaciones`, `ComercialDocumentos`, `ComercialDocumentosMovimientos`, `Devoluciones`, `DevolucionesDetalle`, `ComercialOperaciones`, `ComercialUsuariosCapacidades` y `UsuariosAsistenciaMovimientos`.

Rutas: `/Ventas/Nueva`, `/Ventas/Cotizaciones`, `/Ventas/Devoluciones` y `/Ventas/Pedidos`. Personal/capacidad y asistencia están dentro de `/Ventas/Nueva`; política por sucursal está dentro de `/Ventas/Devoluciones`. No se creó una pantalla separada de Configuración.

Permisos, todos creados sin grants ni asignaciones nuevas: `06001000 Nueva`, `06002000 Cotizaciones`, `06003000 Devoluciones`, `06004000 Pedidos` y `06005000 Configuración comercial`.

Estado técnico de aquel corte: Comercial `116/116` PASS; suite `1074/1075`, con el único fallo histórico LP-08 por datos compartidos `550/0`; JavaScript PASS. Navegación, contratos, persistencia, transacciones y estados fail-closed estaban implementados y cubiertos automáticamente, pero no cerrados bajo GOVERNANCE. Permanecen pendientes y separados: QA visual autenticada 1440/820/390, aprobación PO, datos legítimos/configuración operativa, catálogo administrativo de formas de pago y adaptadores financieros. No se amplía ninguno de esos tickets desde este diagnóstico.

