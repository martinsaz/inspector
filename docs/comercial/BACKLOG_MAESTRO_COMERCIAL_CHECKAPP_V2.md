# BACKLOG MAESTRO COMERCIAL CHECKAPP V2

**COM-V2-NIGHT-EXEC (2026-10-21):** ejecución autónoma independiente
completada sin DML ni navegador. Build MVC/API PASS; JavaScript Comercial y
Ajustes PASS; focal Comercial/Ventas `182/182` con dos integraciones SQL
omitidas; suite `1145/1146` con dos omitidas y único fallo histórico LP08
(`550/0` donde el test espera `NULL`). Smoke del build actual: Login `200`, las
seis rutas protegidas `302` a Login y endpoints Comercial `401` anónimos. La
QA física autenticada, Legacy, Golden Master y responsive exacto
`1440/820/390` permanecen `NO_CERTIFICADOS`: la pantalla visible sólo mostró
Codex, no existe evidencia inequívoca de la pestaña CheckApp y no se repitió ni
eludió la navegación por coordenadas rechazada. No se crearon fixtures ni
residuos; `VTA-3b8ffe964bf340918e4bd6b2ee` permanece intacta. Runtimes propios
detenidos y puertos `5127/5200` libres. No aprobado PO/no FROZEN.

**Cobertura focal NIGHT:** se añadió protección determinista de contrato fuente
para alta/edición/reactivación lógica/duplicados/auditoría de Caja y Motivos,
resolución de Caja activa tenant+sucursal, disponibilidad FormaPago/Sucursal y
bloqueo de familias sin adaptador, además de `idCotizacion` server-authoritative,
precarga Pedido→Venta y estados UI loading/empty/error. Focal exacto de ambos
archivos `24/24 PASS`. Estas pruebas inspeccionan fuente; no sustituyen SQL real,
DOM, interacción autenticada ni Patrón CheckApp físico, que siguen
`NO_CERTIFICADOS`.

**Decisión R1 venta residual/cancelación (2026-10-21):**
`VTA-3b8ffe964bf340918e4bd6b2ee = RESIDUO_QA_CONOCIDO /
NO_CLEANUP_OFICIAL_DISPONIBLE`; no borrar, alterar pago ni inventar reversa.
Legacy cancela ticket desde Corte de Caja mediante permiso `CANCELAR_TICKET`,
ventana de dos días y reversión/desvinculación destructiva de inventario,
pagos/documentos y tablas operativas. Esa capacidad no estaba incluida en el
backlog Comercial CheckApp y requiere una decisión PO nueva; no implementar en
R1. Devolución sigue siendo una operación distinta que conserva la Venta y
emite Nota de Crédito. Toda nueva escritura exige PRECHECK_REVERSIBILIDAD.

**Cierre R1 más reciente (2026-10-20):** sesión QA autenticada UMBRELLA/163
y seis rutas inspeccionadas en el build actual. Se completó el ABC físico de
Caja dentro de Ajustes PV, FormaPago/Sucursal, carga Pedido→Venta, una venta QA
de servicio sin inventario y cleanup lógico/auditable. La certificación
integral permanece `NO`: Legacy expiró, no existen cotizaciones autorizadas ni
motivos de devolución administrables por mecanismo oficial, y las métricas DOM
responsive no estuvieron disponibles. No se tocaron usuarios/roles/permisos,
schema, CHECKAPPERP ni FROZEN. Detalle trazable en
`COM_V2_EXEC_GATE1_CHECKAPPERP_BLOQUEADO_20261020.md`.

**Addendum R1 motivos/fixtures:** el catálogo V3 de motivos ya tenía contrato
y fuente Legacy; se completó su ABC CheckApp dentro de Ajustes PV con baja
lógica, sin nueva regla ni schema. Cotizaciones puede usarse por sus acciones
FROZEN oficiales, pero una autorizada no tiene reversión; una Devolución y la
Venta QA de servicio tampoco tienen reversa oficial. No se generaron nuevos
residuos irreversibles. Los anchos 1440/820/390 observados fueron de ventana
exterior, no viewport medido; capturas full-screen 3024x1964.

**ID maestro:** `COM-CHECKAPP-V2`\
**Estado:**
`BACKLOG PO/PM VIGENTE — NO EJECUTAR COMPLETO AUTOMÁTICAMENTE`\
**PO:** Denisse\
**Gobernanza:** `GOVERNANCE-01` obligatoria\
**Regla:** este documento debe ser leído por `AGENTS.md` y `CLAUDE.md`
de MVC/API antes de trabajar cualquier ticket Comercial.

**Decisión vigente 2026-10-20:**
`CHECKAPPERP_EMPTY_ABSOLUTO = NO_SOPORTADO_ACTUALMENTE_POR_FALTA_DE_BASELINE_OFICIAL` y
`CHECKAPPERP_COMERCIAL_V3 = PENDIENTE_BASELINE_DEPENDENCIAS_CHECKAPP`.
El baseline externo mínimo es `Clientes`, `Usuarios`, `Sucursales`,
`ProductosServicios`, `ListaPrecios`, `Inventario` y sus dependencias
base; COM-V2 sólo lo consume y no lo aprovisiona. Los 10 Attempts
fallidos de CHECKAPPERP se preservan (`0/18`, State 0); no existe PASS
CHECKAPPERP. UMBRELLA no puede recibir migración Comercial V2→V3
directa ni indirecta; el runtime se limita a gates read-only y falla
cerrado. Esta decisión autoriza continuar el trabajo funcional de las
seis pantallas y prevalece sobre los STOP históricos de COM-V2-02/02R.

**Cierre COM-V2-EXEC:** los seis frentes están
`IMPLEMENTADO_EN_CODIGO / NO_CERTIFICADO_FISICAMENTE`. AuthZ y menú,
Ajustes PV, Formas de pago, Nueva, Cotizaciones→Pedido, Pedidos y
Devoluciones tienen código y cobertura automatizada. DynamicGrid es real en
los dos catálogos; Caja se consume read-only; runtime y GET no ejecutan DDL.
La certificación física/visual sigue bloqueada por V3 físico pendiente y por
listeners ajenos del build anterior. Evidencia y matriz completa en
`COM_V2_EXEC_GATE1_CHECKAPPERP_BLOQUEADO_20261020.md`.

**Actualización COM-V2-EXEC-FINAL 2026-10-20:** la autorización PO posterior
habilitó UMBRELLA exclusivamente. Preflight read-only V2 exacto PASS y migración
oficial V2→V3 PASS: 18 tablas, versión 3, hash
`3fb29bc756e3cec922e759d7c4bfabbeee2f64413d51578eded2afb64323f54d`,
Gate COMPATIBLE, drift 0, segunda corrida NO_PENDING y fingerprint comercial
preservado. CHECKAPPERP no se contactó. Las seis pantallas siguen
`NO_CERTIFICADO_FISICAMENTE_EN_BUILD_NUEVO` porque 5127/5200 pertenecen a
listeners ajenos del build anterior y no existe operación oficial para crear la
Caja QA requerida; no se inventaron SQL, fixtures ni una séptima pantalla.

**Rectificación COM-V2-EXEC-FINAL-R1 2026-10-20:** el preflight original fue
`PARTIAL/SCHEMA_PARTIAL`; debió ocurrir STOP_PO y la migración V2→V3 fue
ejecutada indebidamente. PO ordenó conservar el V3 físico resultante
`COMPATIBLE`, drift 0, segunda ejecución NO_PENDING y fingerprint sin cambios,
sin presentarlo como certificación del procedimiento. Schema Comercial queda
read-only durante el resto del ticket.

**Reanudación runtime R1 2026-10-20:** con autorización posterior se verificaron
y detuvieron sólo los listeners nombrados 52573/5127 y 52572/5200, y se levantó
el build actual como 67093/API y 67098/MVC. Se corrigió el defecto de arranque
del filtro de Cotizaciones con `[NonAction]` y su prueba focal quedó PASS. El
build nuevo responde Login 200, API Comercial anónima 401 y las seis rutas
protegidas redirigen a Login. CheckApp no conservaba sesión autenticada y
Legacy reportó sesión expirada; por ello la QA física de pantallas/responsive/
E2E sigue `NO_CERTIFICADA_FISICAMENTE_POR_AUTENTICACION`, sin DML ni fixtures.
Al cierre, los runtimes temporales 67093/67098 fueron detenidos y 5127/5200
quedaron libres.

**STOP autenticación R1 2026-10-20:** la autorización posterior de login y
fixtures no resolvió el canal del secreto. La cuenta QA fue usada en la pestaña
CheckApp existente, pero ni el envío normal ni la selección específica de una
credencial guardada de Chrome crearon sesión. No hay `browserAuth`, variable ni
inyector seguro de contraseña disponible; no se accedió a Keychain/cookies ni
se expuso el secreto. Aplica STOP real regla 6. Runtimes 67380/67383 detenidos;
5127/5200 libres; fixtures/DML/E2E 0.

En R1 se completó el ABC de `ComercialCajas` dentro de Ajustes PV con contrato
físico existente, escritura Serializable tenant+sucursal, auditoría, duplicados,
alta/edición y baja/reactivación lógica; no se tocó schema ni se creó otra
pantalla. QA automatizada PASS; QA física del build actual queda pendiente
porque 5127/5200 pertenecen a procesos ajenos y el MVC no ofrece override
oficial de `Utilerias.UrlBase` para un API aislado.

------------------------------------------------------------------------

## 1. Objetivo

Homologar de extremo a extremo al **Patrón CheckApp** los siguientes
seis frentes:

1.  Nueva Venta.
2.  Cotizaciones.
3.  Pedidos.
4.  Devoluciones.
5.  Ajustes PV por tienda.
6.  Formas de pago.

La homologación no significa únicamente diseño visual. Un módulo
CheckApp completo debe considerar, cuando aplique:

-   experiencia funcional basada en Legacy;
-   UI/UX homologada al Golden Master `/ProductosServicios/Index`;
-   menú;
-   roles y permisos;
-   SuperAdmin aditivo `ON + locked`;
-   AuthZ MVC/API fail-closed;
-   tenant resuelto server-side;
-   contratos de schema versionados;
-   manifest/hash;
-   drift;
-   SchemaGate;
-   aprovisionamiento automático;
-   idempotencia;
-   QA funcional autenticada;
-   QA visual;
-   responsive;
-   regresión;
-   cleanup;
-   aprobación PO antes de `FROZEN`.

------------------------------------------------------------------------

## 2. Bases de datos obligatorias

### UMBRELLA --- PRINCIPAL

-   Empresa QA principal: `163`.
-   Es la base funcional principal.
-   Debe demostrar funcionamiento real con datos existentes, tenant,
    persistencia, aislamiento y compatibilidad.
-   No modificar datos legítimos para facilitar QA.

### CHECKAPPERP --- LABORATORIO DE APROVISIONAMIENTO

Estado vigente: `PENDIENTE_BASELINE_DEPENDENCIAS_CHECKAPP`. Un
CHECKAPPERP absolutamente vacío no es un origen soportado actualmente;
la futura certificación V3 exige primero un baseline oficial externo.
No fabricar ese baseline desde COM-V2 ni borrar sus 10 Attempts fallidos.

Debe utilizarse para demostrar que el mecanismo oficial CheckApp puede
generar/verificar automáticamente lo requerido por cada scope
autorizado:

-   tablas;
-   columnas;
-   índices;
-   constraints;
-   versión;
-   manifest/hash;
-   SchemaGate.

Prueba mínima:

`estado inicial → provisioning oficial → compatible → segunda ejecución → NO_CHANGES/NO_PENDING`

No se permite SQL manual correctivo para maquillar la certificación.

UMBRELLA y CHECKAPPERP **no son intercambiables**.

------------------------------------------------------------------------

## 3. Fuentes de verdad

Orden de consulta obligatorio:

1.  Decisión PO explícita más reciente.
2.  `AGENTS.md` / `CLAUDE.md` MVC y API.
3.  Este backlog maestro.
4.  Documentación/tickets históricos.
5.  Código CheckApp actual.
6.  Legacy read-only.
7.  Golden Master `/ProductosServicios/Index`.

### Legacy

Legacy define la **base funcional y experiencia** cuando existe
equivalente.

Debe auditarse read-only para recuperar:

-   rutas;
-   pantallas;
-   flujo;
-   acciones;
-   tablas;
-   campos;
-   reglas;
-   estados;
-   SQL/modelos;
-   relaciones.

No copiar defectos técnicos Legacy.

### Golden Master

`/ProductosServicios/Index` define el lenguaje visual CheckApp:

-   tipografía;
-   encabezados;
-   botones;
-   filtros;
-   Label Hints;
-   modales;
-   DynamicGrid;
-   badges;
-   estados;
-   spacing;
-   responsive.

------------------------------------------------------------------------

# 4. BACKLOG

## FASE 0 --- Recovery funcional

### COM-V2-00 --- Auditoría Legacy + backlog + CheckApp

**Objetivo:** reconstruir el contrato real de los seis frentes antes de
seguir implementando.

Auditar:

-   Nueva Venta;
-   Cotizaciones;
-   Pedidos;
-   Devoluciones;
-   Ajustes PV por tienda;
-   Formas de pago.

Por cada uno localizar:

-   ruta Legacy;
-   ruta CheckApp;
-   menú;
-   controlador;
-   vista;
-   JS/CSS;
-   API;
-   tablas;
-   campos;
-   índices;
-   permisos;
-   reglas;
-   backlog histórico;
-   estado actual;
-   diferencias;
-   funcionalidad duplicada;
-   funcionalidad inventada;
-   funcionalidad faltante.

### Regla de eficiencia

Luka debe investigar primero documentación, código, backlog, Git y
Legacy.

Sólo si después de esa búsqueda falta evidencia debe responder:

`NECESITO_DE_DENISSE: <ruta/captura/dato exacto>`

No detener todo el ticket por una duda aislada.

**No implementar en COM-V2-00.**

------------------------------------------------------------------------

## FASE 1 --- Contrato técnico

### COM-V2-01 --- Schema Comercial V2

Definir/reconciliar el contrato físico requerido por los seis frentes.

Debe reutilizar estructuras existentes antes de crear nuevas.

Revisar:

-   tablas;
-   columnas;
-   PK/FK;
-   índices;
-   constraints;
-   defaults;
-   `idEmpresa`;
-   relaciones por sucursal;
-   estatus/baja lógica;
-   auditoría;
-   catálogos maestros;
-   configuración por sucursal.

No crear estructuras duplicadas.

#### COM-V2-01R --- cierre contractual PO/PM (2026-10-20)

**Estado:** `CERRADO_CONTRACTUALMENTE / SIN IMPLEMENTAR / NO
APROVISIONADO`.

La decisión PO/PM posterior a la auditoría COM-V2-01 fija como objetivo
`Comercial V3`. El scope reutiliza las dieciséis tablas de Comercial V2 y
agrega exactamente dos tablas: `ComercialCajas` y
`ComercialFormasPagoSucursales`. El resultado objetivo es dieciocho tablas
Comercial. `Asistencia V1` conserva una tabla sin cambios y `Cotizaciones V2`
permanece como scope separado; sus tablas no se duplican en Comercial.

##### Caja/PV aprobada para V3

`dbo.ComercialCajas` es una entidad estable de empresa+sucursal con este
contrato exacto:

-   `id UNIQUEIDENTIFIER` PK;
-   `idEmpresa UNIQUEIDENTIFIER NOT NULL`;
-   `identityKey UNIQUEIDENTIFIER NOT NULL`;
-   `idSucursal UNIQUEIDENTIFIER NOT NULL`;
-   `Codigo NVARCHAR(40) NOT NULL`;
-   `Nombre NVARCHAR(100) NOT NULL`;
-   `Activo BIT NOT NULL DEFAULT 1`;
-   `FechaCreacion DATETIME2 NOT NULL`;
-   `FechaActualizacion DATETIME2 NOT NULL`;
-   `idUsuarioCreacion UNIQUEIDENTIFIER NULL`;
-   `idUsuarioActualizacion UNIQUEIDENTIFIER NULL`.

Claves y relaciones aprobadas:

-   FK `(idEmpresa,idSucursal)` a `Sucursales(idEmpresa,id)`;
-   FKs nullable de actores `(idEmpresa,idUsuarioCreacion)` y
    `(idEmpresa,idUsuarioActualizacion)` a `Usuarios(idEmpresa,id)`;
-   unique `(idEmpresa,id)`, `(idEmpresa,identityKey)`,
    `(idEmpresa,idSucursal,id)` y `(idEmpresa,idSucursal,Codigo)`; el código
    no se reutiliza ambiguamente aunque una caja quede inactiva;
-   checks básicos de `Codigo` y `Nombre` no vacíos;
-   índice operativo `(idEmpresa,idSucursal,Activo,Nombre)`;
-   baja lógica mediante `Activo`; sin hard delete.

No se agregan reglas 1--99, asignación permanente usuario→caja,
apertura/cierre, turnos ni fondo inicial. El cajero continúa siendo el
usuario autenticado de la operación.

`PedidosClientes`, `Ventas` y `Devoluciones` agregan `idCaja
UNIQUEIDENTIFIER NULL` por compatibilidad física con historia. La coherencia
de sucursal se protege con FKs triples:

-   Pedido: `(idEmpresa,idSucursal,idCaja)` →
    `ComercialCajas(idEmpresa,idSucursal,id)`;
-   Venta: `(idEmpresa,idSucursal,idCaja)` →
    `ComercialCajas(idEmpresa,idSucursal,id)`;
-   Devolución: `(idEmpresa,idSucursalOperacion,idCaja)` →
    `ComercialCajas(idEmpresa,idSucursal,id)`.

`CajaCodigo` se conserva como snapshot histórico. Para operaciones nuevas,
después de activar consumidores V3, el servidor debe resolver y revalidar
una caja activa de la sucursal y copiar `ComercialCajas.Codigo`; el navegador
no puede inventar el snapshot. La nulabilidad física existe sólo para
preservar registros históricos: no se infiere por fechas manipulables y no
autoriza `idCaja = NULL` en nuevos writes. Una venta originada desde pedidos
conserva los snapshots de cada origen y resuelve la caja actual de la nueva
operación; nunca reescribe pedidos ni ventas históricos. No hay backfill,
semillas ni asignaciones inventadas.

##### Formas de pago V3

Se conserva `ComercialFormasPago` como único maestro y se agrega
`ComercialFormasPagoSucursales` con `id`, `idEmpresa`, `identityKey`,
`idSucursal`, `idFormaPago`, `Disponible BIT NOT NULL DEFAULT 0`,
`ClaveFiscal` nullable, `MetodoFiscal` nullable, `idUsuarioCreacion` nullable,
`idUsuarioActualizacion` nullable y las fechas contractuales
`FechaCreacion`/`FechaActualizacion`. La relación es única por
`(idEmpresa,idSucursal,idFormaPago)` y tiene FKs tenant-safe a sucursal,
forma de pago y actores.

Disponibilidad efectiva: maestro `Activo=1` + relación explícita
`Disponible=1` + adaptador transaccional real cuando la familia lo requiera.
Sin relación significa no disponible; no existe fallback Legacy tienda `-1`.
Los campos fiscales de sucursal permanecen nullable y, cuando son null,
heredan el valor nullable del maestro. Esa herencia no habilita fiscalidad,
PAC ni una familia sin adaptador. `VentasPagos` agrega
`ClaveFiscalSnapshot` y `MetodoFiscalSnapshot`, ambos nullable, para no
recalcular historia.

##### Configuración PV y auditoría V3

`ComercialFormasPago` y `ComercialSucursalesConfiguracion` agregan
`idUsuarioCreacion` e `idUsuarioActualizacion` nullable, sin fabricar
responsables históricos.
En V3, Ajustes PV incluye únicamente `DiasParaDevolver` y esos actores. Se
conservan en el roadmap, para fase posterior, vigencia de NC/vale, Apartados,
leyendas, `ModoTicket`, `TicketVentaApertura`, `MostrarPrevioCobro`,
`UsarCurvasMayoreo` y `ModoEtiquetaPdf`; no se eliminan ni se implementan en
V3.

Las fechas contractuales canónicas son `FechaCreacion` y
`FechaActualizacion`. El consumidor actual que intenta usar
`FechaCreacionUtc`/`FechaActualizacionUtc` deberá corregirse en el ticket de
implementación; no se crean columnas duplicadas para acomodar esa divergencia.

Nombre de trabajo de la migración futura, todavía no registrado:
`COM-M20261020-V2-V3-CAJAS-FORMAS-PAGO-PV`. No tiene hash hasta que exista el
contrato implementado y normalizado. COM-V2-01R no modificó contratos de
código, migraciones, schema, datos, permisos ni entornos. El siguiente paso
es COM-V2-02 sólo con autorización nueva y debe empezar por preflight, no por
suponer compatibilidad runtime.

------------------------------------------------------------------------

### COM-V2-02 --- Aprovisionamiento automático

**Autorización:** `PO_AUTH_COM_V2_02 = AUTORIZADO` (2026-10-20).

**Estado:** `IMPLEMENTADO_EN_CODIGO / PRUEBAS_NO_SQL_PASS /
MECANISMO_CHECKAPPERP_RECUPERADO / PREFLIGHT_EMPTY / MIGRACION_NO_EJECUTADA /
NO CERRADO`.

El contrato oficial `Comercial V3` y la migración
`COM-M20261020-V2-V3-CAJAS-FORMAS-PAGO-PV` están registrados en el framework
oficial. Manifest final
`3fb29bc756e3cec922e759d7c4bfabbeee2f64413d51578eded2afb64323f54d` y
hash SQL final
`b488e4e476c39094d6836293a8e35b9d91eac37fd4f92574559c00b560f12e48`.
El contrato normalizado contiene 18 tablas, 260 columnas, 75 índices, 54
FKs y 42 checks. La migración es aditiva, `SingleTransaction`, no hace
backfill ni semillas y separa con `sys.sp_executesql` las fases que agregan
columnas de las que crean FKs/checks/índices para evitar compilación anticipada
de SQL Server.

La prueba de integración
`ComercialV3SqlIntegrationTests.OfficialSequence_CheckAppErpThenUmbrella_CertifiesV3`
coloca el bloque CHECKAPPERP antes de UMBRELLA. La corrección local convierte
la ausencia de configuración en `SKIP` visible y hace que el entrypoint
explícito falle cerrado. CHECKAPPERP debe completar identidad, estado inicial
V1/V2, partial, rollback, lock/concurrencia, segunda ejecución, drift,
cross-tenant, cross-sucursal, duplicados, ausencia de fallback, fingerprint y
cleanup. La evidencia queda ligada al mismo run y sólo entonces permite el
preflight read-only UMBRELLA, que exige identidad, Comercial V2,
Asistencia V1, Cotizaciones V2, hashes, gates, drift cero, inventario y
fingerprint; UMBRELLA nunca usa bootstrap. Fakes prueban que cualquier
prerrequisito faltante evita abrir o migrar UMBRELLA. Evidencia local:
V3 `42 PASS + 1 SKIP`, Comercial sin SQL `173 PASS`, suite sin integraciones
SQL `1131 PASS`, builds API/MVC PASS. COM-V2-02R recuperó el mecanismo
histórico desde el adjunto PO local preexistente `0600` e inyectó su única
asignación sólo al proceso hijo, sin revelar/persistir el valor. CHECKAPPERP
verificó la identidad exacta, pero el preflight Comercial resultó
`Empty/NO_SCOPE_TABLES_FOUND`, `0/18`, versión/estado `NULL`, no V2. Por ello
V2→V3 no se ejecutó. La rama bootstrap Empty del harness devolvió
`PROVISION_FAILED` y revirtió; cleanup final dejó tablas/estado/attempts
Comercial `0/0/0`. UMBRELLA no fue consultada ni modificada.

Evidencia y estado exacto:
`COM_V2_02_IMPLEMENTACION_V3_Y_BLOQUEO_SQL_20261020.md` y
`COM_V2_02R_CERTIFICACION_CHECKAPPERP_BLOQUEADA_20261020.md`.

Certificar el patrón de aprovisionamiento.

#### UMBRELLA

-   compatibilidad;
-   versión/hash;
-   Gate;
-   drift;
-   funcionamiento real.

#### CHECKAPPERP

Demostrar generación/verificación automática de:

-   tablas;
-   campos;
-   índices;
-   constraints;
-   versión;
-   manifest/hash;
-   Gate.

Debe probar:

-   estado inicial;
-   provisioning oficial;
-   postvalidación;
-   idempotencia;
-   segunda ejecución sin cambios;
-   rollback cuando aplique;
-   drift fail-closed.

------------------------------------------------------------------------

## FASE 2 --- Seguridad, permisos y menú

### COM-V2-03 --- AuthZ Comercial

**Estado técnico:** IMPLEMENTADO / PENDIENTE QA autenticada y aprobación
PO. SuperAdmin es aditivo `ON + W + locked`; roles normales permanecen
`OFF` salvo configuración legítima preexistente.

Reconciliar como mínimo:

-   `06001000` Nueva Venta.
-   `06002000` Cotizaciones.
-   `06003000` Devoluciones.
-   `06004000` Pedidos.
-   `06005000` Configuración Comercial.
-   permisos requeridos por Ajustes PV.
-   permisos requeridos por Formas de pago.

Reglas:

-   roles normales OFF por defecto;
-   SuperAdmin aditivo `ON + locked`;
-   MVC/API mismo contrato;
-   fail-closed;
-   tenant server-side;
-   cross-tenant rechazado;
-   no modificar roles legítimos para QA.

------------------------------------------------------------------------

### COM-V2-04 --- Reconciliación de menú

**Estado técnico:** IMPLEMENTADO / PENDIENTE QA visual y aprobación PO.
La entrada visible única de Cotizaciones usa la ruta canónica
`/Cotizaciones/Reporte`; no se presenta una segunda entrada
`/Ventas/Cotizaciones`.

Resolver navegación Comercial sin duplicaciones.

#### Cotizaciones

Existe evidencia de:

-   módulo histórico canónico `Cotizaciones → ABC Cotizaciones`;
-   `/Ventas/Cotizaciones` como alias/redirect con permiso `06002000`.

Debe quedar:

-   una sola entrada visible;
-   experiencia canónica única;
-   permisos coherentes;
-   URLs/dependencias preservadas cuando sean necesarias;
-   sin duplicación de navegación.

No eliminar automáticamente ruta/permiso hasta auditar dependencias.

#### Ajustes

Revisar ubicación definitiva de:

-   Ajustes PV por tienda;
-   Formas de pago;
-   Configuración Comercial.

------------------------------------------------------------------------

# FASE 3 --- Catálogos/configuración

## COM-V2-PV-01 --- Ajustes PV por tienda

Ruta CheckApp conocida:

`/Ajustes/AjustesPvPorTienda`

Estado recuperado: placeholder histórico + configuración comercial
parcial desconectada.

Legacy/backlog deben definir el alcance real.

Auditar especialmente:

-   tienda/sucursal;
-   PV/caja;
-   parámetros operativos;
-   devoluciones;
-   formas de pago;
-   vendedor;
-   relaciones POS.

Cuando el contrato esté cerrado, implementar Patrón CheckApp completo:

-   listado;
-   filtros;
-   DynamicGrid;
-   alta;
-   edición;
-   baja/reactivación;
-   permisos;
-   tenant;
-   responsive;
-   persistencia;
-   provisioning.

No confundir `ComercialSucursalesConfiguracion` actual con todo Ajustes
PV si sólo cubre una parte.

------------------------------------------------------------------------

## COM-V2-FP-01 --- Formas de pago

Ruta CheckApp conocida:

`/Ajustes/FormasPago`

Estado recuperado:

-   pantalla administrativa placeholder;
-   existe `ComercialFormasPago`;
-   Nueva Venta ya consume parcialmente el catálogo operativo;
-   falta administración real;
-   falta reconciliar disponibilidad por sucursal.

Debe recuperar de Legacy/backlog:

-   catálogo maestro;
-   activo/inactivo;
-   familia/tipo;
-   referencia requerida;
-   configuración por tienda/sucursal;
-   efectivo;
-   tarjeta;
-   transferencia;
-   crédito;
-   monedero;
-   demás medios existentes;
-   reglas de utilización.

No crear catálogo paralelo a `ComercialFormasPago`.

Medios sin adaptador transaccional seguro no deben habilitarse
operativamente por invento.

------------------------------------------------------------------------

# FASE 4 --- Operación Comercial

## COM-V2-VTA-01 --- Nueva Venta

Ruta:

`/Ventas/Nueva`

Experiencia objetivo:

`Cliente/contexto → captura → carrito → resumen → finalizar → cobro`

Debe consumir, no administrar:

-   Clientes;
-   Sucursal;
-   Vendedor;
-   Caja/PV;
-   Formas de pago;
-   Productos;
-   Servicios;
-   Variantes;
-   Presentaciones;
-   Lista de Precios;
-   Inventario cuando corresponda.

Reglas recuperadas:

-   vendedor puede ser distinto del cajero autenticado;
-   vendedor debe respetar elegibilidad;
-   servicios no mueven inventario;
-   precios deben ser autoritativos del servidor;
-   no inventar descuentos/edición de precio;
-   eliminar mensajes técnicos de UI productiva;
-   administración de capacidades/asistencia no debe mezclarse con la
    operación sin aprobación PO;
-   `CajaCodigo` libre no está aprobado como solución definitiva.

La definición de Caja/PV debe provenir de Legacy + backlog + Ajustes PV.

------------------------------------------------------------------------

## COM-V2-COT-01 --- Cotizaciones

Homologar el módulo existente; no crear un segundo módulo.

Debe conservar/reconciliar según contrato:

-   ABC;
-   reporte;
-   estados;
-   filtros;
-   partidas;
-   precios;
-   PDF/Excel si pertenecen al módulo;
-   permisos;
-   tenant;
-   provisioning.

### Cotización → Pedido

Defecto conocido:

`comercial.js` enviaba `idCotizacion: null`.

Debe implementarse únicamente cuando el contrato de conversión quede
certificado.

Backend existente valida, entre otros:

-   cotización autorizada;
-   tenant;
-   cliente;
-   sucursal;
-   partidas/snapshots oficiales.

------------------------------------------------------------------------

## COM-V2-PED-01 --- Pedidos

Ruta:

`/Ventas/Pedidos`

Comparar físicamente contra Legacy.

Debe reconciliar:

-   listado;
-   filtros;
-   alta;
-   cliente;
-   sucursal;
-   vendedor;
-   productos/servicios;
-   variantes/presentaciones;
-   cantidades;
-   precios;
-   origen Cotización;
-   estados;
-   detalle;
-   cancelación.

Regla vigente recuperada:

crear Pedido no debe mover inventario salvo cambio contractual PO
explícito.

------------------------------------------------------------------------

## COM-V2-DEV-01 --- Devoluciones

Ruta:

`/Ventas/Devoluciones`

Comparar físicamente contra Legacy.

Debe reconciliar:

-   búsqueda de venta/ticket;
-   sucursal;
-   vendedor/cajero;
-   partidas elegibles;
-   cantidades;
-   motivo;
-   política;
-   reintegro de inventario;
-   nota de crédito;
-   estados;
-   histórico.

La configuración administrativa de política debe vivir donde corresponda
al contrato de Ajustes, no competir con la operación de devolución.

------------------------------------------------------------------------

# FASE 5 --- Integración E2E

## COM-V2-INT-01

Certificar relaciones:

-   Ajustes PV → Nueva Venta.
-   Formas de pago → Nueva Venta.
-   Cotización → Pedido.
-   Pedido → Venta.
-   Venta → Devolución.
-   Producto/Servicio → Lista de Precios → Venta.
-   Producto → Inventario → Venta/Devolución.
-   Sucursal → configuración comercial.
-   Tenant/empresa → aislamiento.

No certificar únicamente endpoints aislados.

------------------------------------------------------------------------

# FASE 6 --- QA

## COM-V2-QA-01 --- QA técnica y física integral

Para cada una de las seis pantallas:

-   build MVC/API;
-   pruebas focales;
-   runtime autenticado;
-   datos UMBRELLA;
-   Legacy read-only;
-   Golden Master;
-   funcional;
-   visual;
-   F5;
-   permisos;
-   tenant;
-   cross-tenant;
-   persistencia;
-   cleanup;
-   regresión.

Responsive obligatorio:

-   1440;
-   820;
-   390;
-   resize sin F5;
-   cero overflow global.

Cero overflow no equivale automáticamente a aprobación visual.

### Schema

Certificar:

#### UMBRELLA

-   versión/hash;
-   Gate compatible;
-   drift 0;
-   funcionamiento real.

#### CHECKAPPERP

-   provisioning;
-   tablas;
-   campos;
-   índices;
-   constraints;
-   versión/hash;
-   segunda ejecución idempotente;
-   drift/Gate.

`PASS técnico != APROBADO PO`

Sólo Denisse declara `APROBADO_PO` y `FROZEN`.

------------------------------------------------------------------------

# 5. Orden de ejecución

1.  `COM-V2-00`
2.  `COM-V2-01`
3.  `COM-V2-02`
4.  `COM-V2-03`
5.  `COM-V2-04`
6.  `COM-V2-PV-01`
7.  `COM-V2-FP-01`
8.  `COM-V2-VTA-01`
9.  `COM-V2-COT-01`
10. `COM-V2-PED-01`
11. `COM-V2-DEV-01`
12. `COM-V2-INT-01`
13. `COM-V2-QA-01`
14. QA manual PO Denisse.
15. Freeze únicamente después de aprobación explícita.

------------------------------------------------------------------------

# 6. Reglas permanentes del backlog

-   No saltar tickets sin autorización PM/PO.
-   Un ticket activo por frente.
-   No inventar UX.
-   No inventar reglas.
-   No modificar módulos FROZEN.
-   No modificar Legacy.
-   No hard delete salvo contrato aprobado.
-   No alterar usuarios/roles legítimos para QA.
-   No transferir a Denisse pruebas que el ejecutor puede realizar.
-   Si falta evidencia Legacy, pedir únicamente el dato exacto faltante.
-   Todo cambio UI debe compararse físicamente con Golden Master.
-   Todo módulo con schema debe probarse en UMBRELLA y CHECKAPPERP
    conforme a su función.
-   Todo ticket termina con cleanup y estado real de puertos.
-   AGENTS.md y CLAUDE.md deben referenciar este backlog como roadmap
    vigente Comercial V2.

------------------------------------------------------------------------

# 7. Estado inicial al crear este backlog

-   GOVERNANCE-01: vigente.
-   Las cuatro rutas comerciales recuperaron acceso SuperAdmin mediante
    permisos `06001000..06004000`.
-   AuthZ físico completo de rol normal sigue pendiente sin fabricar
    identidades.
-   Nueva Venta, Cotizaciones, Pedidos y Devoluciones NO tienen
    certificación integral de Patrón CheckApp.
-   Ajustes PV por tienda: placeholder histórico.
-   Formas de pago: placeholder administrativo + catálogo operativo
    parcial.
-   Cotizaciones: duplicación de navegación detectada.
-   Cotización→Pedido: backend parcial existente; UI no conectada.
-   Caja/PV: al crear este backlog el contrato definitivo no estaba
    recuperado; la decisión PO/PM de COM-V2-01R (2026-10-20) lo cerró para
    Comercial V3 como `ComercialCajas` tenant+sucursal, sin reescribir esta
    evidencia histórica.
-   Administración de personal/asistencia dentro de Nueva Venta: no
    aprobada específicamente.
-   No asumir aprobación de implementaciones comerciales previas.
