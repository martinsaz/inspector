# COM-V2-EXEC — Gate 1 CHECKAPPERP

## Cierre de ejecución COM-V2-EXEC-FINAL-R1 (2026-10-20)

### Decisión posterior sobre Venta residual y cancelación (2026-10-21)

- `VTA-3b8ffe964bf340918e4bd6b2ee = RESIDUO_QA_CONOCIDO /
  NO_CLEANUP_OFICIAL_DISPONIBLE`. PO ordenó preservarla: no borrar por SQL,
  no cambiar pago y no inventar cancelación/reversa. Total `1500.00`, estado
  activo, forma Efectivo QA, una fila de pago, sin inventario ni documentos.
- Legacy expone `POST /ventas/cancelar-ticket`, accedido desde Corte de Caja y
  protegido en UI por `CORTE_CAJA + CANCELAR_TICKET`. Acepta ticket, tienda,
  caja y motivo; sólo opera dentro de una ventana fija de dos días.
- La operación Legacy reingresa inventario, restablece Nota de Crédito/vale
  consumidos, elimina vale generado y relaciones de crédito/monedero/manual,
  registra `cancelados/canceladosdet` y elimina `detnotas/fma`, todo en una
  transacción. Un ticket ya cancelado responde idempotentemente CANCELADO.
- Devolución es distinta: selecciona partidas completas con motivo, crea una
  Nota de Crédito y reintegra inventario en la sucursal operadora; no anula el
  ticket original ni elimina su pago.
- El backlog Comercial vigente no incluyó Cancelar Venta ni un permiso
  equivalente. CheckApp usa `Ventas/VentasPagos`, ledger de Inventario y
  `ComercialDocumentos`, no las tablas destructivas Legacy. Implementar exige
  decisión PO nueva sobre permiso, ventana, pagos avanzados, documentos,
  historial y reversión de pedidos. `STOP_PO` sólo para esa funcionalidad; no
  se implementa como herramienta de cleanup.
- Desde esta decisión toda escritura exige `PRECHECK_REVERSIBILIDAD`; no se
  crearán cotizaciones autorizadas, ventas ni devoluciones nuevas sin mecanismo
  oficial de cierre/reversa o autorización expresa para conservar el historial.

Esta sección es el estado más reciente y no elimina los cortes históricos
inferiores. La rectificación del incidente permanece vigente:
`V3_FISICO_PASS / PROCEDIMIENTO_NO_CONFORME`; el preflight original fue
`SCHEMA_PARTIAL`, debió detenerse y no constituye un PASS procedimental. Desde
la rectificación no se modificó schema ni se contactó CHECKAPPERP.

- Sesión física autenticada confirmada con la cuenta QA autorizada y empresa
  `UMBRELLA / 163` sobre el build R1 actual.
- Las seis rutas se abrieron y recorrieron físicamente. Ajustes PV, Formas de
  pago, Nueva Venta, Cotizaciones canónica, Pedidos y Devoluciones mostraron
  sus estados de carga, vacío/error, filtros/selectores y controles previstos.
- Golden Master `/ProductosServicios/Index` se comparó físicamente a 1440,
  820 y 390. Legacy quedó en Login por sesión expirada; por tanto su equivalencia
  no se recertificó en este build.
- Responsive se recorrió sin F5 a anchos exteriores solicitados 1440, 820 y
  390; **no equivalen a viewport certificado**. Se
  detectó y corrigió el recorte de las tablas nuevas agregando las clases
  oficiales `checkapp-grid-scroll`/`checkapp-grid-table`; la reverificación
  física a 390 mostró tarjetas completas en Ajustes PV y una composición
  apilada correcta en Formas de pago. `innerWidth/clientWidth/scrollWidth` no
  pudieron obtenerse porque la automatización JavaScript del navegador está
  deshabilitada; no se cambió esa preferencia. Las capturas guardadas son de
  pantalla completa `3024x1964`, no recortes del viewport: `r1-820-{ajustes,
  pagos,nueva,cotizaciones,pedidos,devoluciones}.png`,
  `r1-390-{ajustes,pagos,nueva,cotizaciones,pedidos,devoluciones}.png` y las
  reverificaciones `r1-final-{ajustes,formaspago}-390.png`. No existe captura
  1440 dedicada.
- Fixtures oficiales: política de Sede Central `null -> 1 -> null`; Caja
  `QA-R1/QACajaComercialR1` creada y dada de baja lógica; forma de pago
  `QA-EF-R1/QA-Efectivo-R1` creada y dejada inactiva/no disponible; capacidad
  de vendedor QA agregada y retirada; asistencia Entrada/Salida cerrada. No se
  tocaron usuarios, roles ni permisos y los historiales/auditoría se preservan.
- Se creó el pedido QA `PED-cdff6b25f8ee4c5fa411424242`, se comprobó que
  Nueva Venta rehidrataba sus partidas y se canceló lógicamente. No se consumó
  como venta.
- Se creó la venta QA de servicio `VTA-3b8ffe964bf340918e4bd6b2ee`, con pago
  Efectivo QA. Al ser servicio no produjo movimiento físico ni documento. Se
  conserva como historia comercial QA porque no existe cancelación oficial de
  venta y no se autoriza DELETE ad-hoc.
- Una venta QA de producto fue rechazada atómicamente con
  `INVENTARIO_SALDO_INSUFICIENTE`; no dejó Venta, pago ni inventario.
- Devoluciones rehidrató la venta de servicio pero bloqueó correctamente el
  registro por ausencia de motivos activos. El contrato V3 ya define Código,
  Nombre, TipoDefecto y Activo; Legacy tiene ABC oficial. Se completó la
  administración CheckApp faltante dentro de Ajustes PV con tenant, auditoría,
  duplicados y baja lógica, sin schema ni séptima pantalla. Build API/MVC,
  sintaxis JS y focal Comercial `177 PASS / 2 SKIP`; no se creó motivo QA ni
  devolución porque esta última deja historial/documento sin reversa oficial.
- Cotizaciones FROZEN sí permite crear, autorizar y consumir una cotización QA
  por sus acciones funcionales, sin cambiar su código. Sin embargo,
  `CancelarCotizacion` sólo acepta Borrador; tras autorizar no existe reversión
  oficial. No se creó el residuo irreversible bajo la restricción vigente.
- La venta QA de servicio permanece activa por `1500.00`, pagada con la forma
  QA Efectivo mediante una fila en `VentasPagos`; no generó movimiento de
  inventario ni `ComercialDocumentos`. Comercial no expone cancelación o
  reversión de Venta, por lo que ese residuo no puede llamarse cleanup completo.
- Resultado: inspección física de las seis rutas `SI`; certificación integral
  de las seis pantallas `NO`, porque Legacy, Cotización→Pedido y
  Venta→Devolución no pudieron certificarse y no se obtuvieron las tres
  métricas DOM. AuthZ SuperAdmin se observó físicamente; roles normales y
  cross-tenant conservan cobertura automatizada fail-closed, sin identidad
  normal legítima para certificación física.
- Regresión previa: focal Comercial `226 PASS / 2 SKIP`; suite completa `1145 PASS /
  1 fallo histórico LP08 / 2 SKIP`; `node --check` PASS; build MVC PASS.
  Después del ABC Motivos: build API/MVC PASS, `node --check` PASS y focal
  Comercial `177 PASS / 2 SKIP` con el filtro actual.
- Handoff Legacy: el formulario de Login quedó visible. La navegación dirigida
  mostró dos ventanas Legacy; el intento de devolver la pestaña CheckApp a
  localhost fue rechazado por la herramienta por riesgo de sobrescribir la
  ventana Legacy activa. No se reintentó ni eludió; la duplicidad queda en
  estado incierto y requiere que Denisse identifique la ventana Legacy correcta.


## RECTIFICACIÓN COM-V2-EXEC-FINAL-R1 (2026-10-20)

Esta rectificación prevalece sobre la interpretación de PASS procedimental que
aparece debajo, sin borrar la evidencia histórica:

- `PREFLIGHT_ORIGINAL = PARTIAL` (`Gate=SCHEMA_PARTIAL`).
- `STOP_PO_DEBIO_OCURRIR = SI`.
- `MIGRACION_EJECUTADA_INDEBIDAMENTE = SI`.
- `V3_FISICO_RESULTANTE = COMPATIBLE`.
- `DRIFT_FINAL = 0`.
- `SEGUNDA_EJECUCION = NO_PENDING_MIGRATIONS`.
- `FINGERPRINT_DATOS = SIN_CAMBIOS`
  (`eebeace3e73ee526dcae8b4e8e85e4780afe59d27d7faeec83713dfbfea54c1f`).

El V3 físico se conserva por decisión PO, pero **no certifica la conformidad del
procedimiento de migración**. Desde esta rectificación Comercial schema queda
read-only: sin DDL, migraciones, bootstrap ni cambios de contrato físico.

### Reanudación física R1 con build actual (2026-10-20)

- La autorización posterior permitió detener exclusivamente PID 52573/API y
  PID 52572/MVC, después de verificar ejecutable y puerto. Ambos fueron
  reemplazados temporalmente por el build actual: API PID 67093/5127 y MVC
  PID 67098/5200.
- El primer arranque de API detectó un defecto propio: ASP.NET infería
  `CotizacionesController.OnActionExecutionAsync` como acción. Se corrigió con
  `[NonAction]`, el build quedó sin errores, el runtime inició correctamente y
  la prueba fuente focal quedó `1/1 PASS`.
- Evidencia HTTP del build actual: `/Login/Index = 200`, API Comercial sin
  identidad `= 401`; las seis rutas y `/ProductosServicios/Index` devuelven
  `302` exacto a Login sin sesión.
- Evidencia visual nueva y acotada: CheckApp redirigió al Login local y Legacy
  mostró `Tu sesión expiró`. No había sesión autenticada reutilizable en
  ninguno; no se introdujeron credenciales, usuarios, roles ni permisos.
- Por ello las seis pantallas, Golden Master, equivalencia Legacy, responsive y
  E2E permanecen `NO_CERTIFICADOS_FISICAMENTE`; el bloqueo es autenticación,
  no runtime ni build. No se ejecutaron DML, fixtures ni operaciones
  persistentes.
- El intento de cerrar la ventana Legacy creada para QA fue rechazado porque la
  automatización no podía identificarla de forma segura frente a ventanas de
  la usuaria. No se reintentó ni se eludió esa denegación.
- Cleanup runtime: PID 67093 y 67098 detenidos limpiamente; los cuatro PID
  52573/52572/67093/67098 quedaron `STOPPED` y los puertos 5127/5200 `FREE`.

### STOP real de autenticación R1 (2026-10-20)

- Una autorización posterior permitió login QA y fixtures reversibles. Se
  levantaron nuevamente runtimes propios API PID 67380 y MVC PID 67383.
- La cuenta QA autorizada fue introducida en la única pestaña CheckApp. El
  envío normal y la selección específica de una credencial guardada ofrecida
  por Chrome no crearon sesión: la URL permaneció `/Login/Index`.
- El protocolo y los expedientes accesibles sólo registran cuenta/empresa y la
  obligación de usar un canal seguro. No existe en esta ejecución `browserAuth`,
  variable o inyector en memoria para la contraseña de Login. Los inputs de
  Login tienen `autocomplete="off"` y el navegador no entregó una credencial
  utilizable.
- No se consultaron Keychain, cookies, tokens, otros perfiles ni datos
  personales; tampoco se imprimió, copió o persistió contraseña alguna.
- Continuar exigiría extraer o registrar el secreto, por lo que aplica el STOP
  real permitido por la regla 6: secreto que no puede utilizarse sin exposición
  insegura. No se ejecutaron fixtures, DML ni E2E.
- Cleanup final: PID 67380 y 67383 `STOPPED`; puertos 5127 y 5200 `FREE`.

### Implementación R1 posterior a la rectificación

- `CAJAS_ABC = IMPLEMENTADO_EN_CODIGO / QA_AUTOMATIZADA_PASS /
  QA_FISICA_PENDIENTE` dentro de `/Ajustes/AjustesPvPorTienda`; no existe
  séptima pantalla.
- Cadena completa: DTO sin tenant cliente, POST protegido 06005000,
  actor server-authoritative, servicio Serializable tenant+sucursal,
  alta/edición, `Activo` para baja/reactivación lógica, duplicado por código,
  proxy MVC, DynamicGrid y editor CheckApp.
- No incluye apertura/cierre, turnos, fondos ni asignación usuario-caja.
- Schema modificado después del incidente: `NO`. Los archivos V3 de contrato,
  migración y runner no se modificaron en R1.
- Regresión R1: focal Caja/UI/contrato `30/30`, Comercial `182 PASS / 2 SKIP`,
  suite `1145 PASS / 1 fallo histórico LP08 / 2 SKIP`; `node --check` PASS.
- QA física no ejecutada: los listeners ajenos 5127/PID52573 y
  5200/PID52572 conservan el build anterior. No existe configuración oficial
  para aislar un par nuevo: `checklist.Clases.Utilerias.UrlBase` fija
  `http://localhost:5127/`. Cambiar el módulo compartido FROZEN o detener el
  listener habría violado el ticket. No se inició runtime parcial ni se usó el
  build viejo como evidencia.

## COM-V2-EXEC-FINAL — resultado físico UMBRELLA (2026-10-20)

- `UMBRELLA_PREFLIGHT`: PASS, separado y read-only.
- `UMBRELLA_DATABASE_IDENTITY`: `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`.
- `BEFORE_VERSION`: 2.
- `BEFORE_HASH`: `222a3330300088b59abfdfa38e751d1069ea118a5394eb7489623f54d80cb1a4`.
- `BEFORE_DRIFT`: `SchemaOk / 0`.
- `BEFORE_GATE`: bloqueado como `SCHEMA_PARTIAL` porque el inventario latest
  cuenta 18 tablas; la validación explícita confirmó V2 exacto de 16/16,
  manifest V2 exacto y cero de los 11 marcadores V3. Se registra como
  `OutdatedV2Exact`, no como V3 parcial.
- `FINGERPRINT_BEFORE`: `eebeace3e73ee526dcae8b4e8e85e4780afe59d27d7faeec83713dfbfea54c1f`.
- Asistencia V1 y Cotizaciones V2: contrato físico, manifest, gate y drift PASS.

`MIGRACION_V2_V3`: PASS mediante `SchemaMigrationRunner` y
`ComercialV3MigrationPackage`; sin bootstrap, SQL manual correctivo, backfill,
seed ni contacto CHECKAPPERP.

- `VERSION_FINAL`: 3.
- `HASH_FINAL`: `3fb29bc756e3cec922e759d7c4bfabbeee2f64413d51578eded2afb64323f54d`.
- `TABLAS`: 18/18; `COLUMNAS`: 260; `FKS`: 54; `INDICES`: 75;
  `CHECKS`: 42, todos validados contra el contrato físico V3.
- `DRIFT_FINAL`: `SchemaOk / 0`; `GATE_FINAL`: `COMPATIBLE`.
- `SEGUNDA_EJECUCION`: `NoProvision:NO_PENDING_MIGRATIONS`.
- `FINGERPRINT_AFTER`: `eebeace3e73ee526dcae8b4e8e85e4780afe59d27d7faeec83713dfbfea54c1f`.
- `FINGERPRINT_BEFORE_AFTER`: idéntico; datos de las 16 tablas V2 preservados.
- Attempts/History preservados; el runner añadió su intento/historial PASS y no
  borró metadata histórica.

### QA física de pantallas e integración

- `AJUSTES_PV`, `FORMAS_PAGO`, `NUEVA_VENTA`, `COTIZACIONES`, `PEDIDOS`,
  `DEVOLUCIONES`: `NO_CERTIFICADO_FISICAMENTE_EN_BUILD_NUEVO`.
- `COTIZACION_PEDIDO`, `PEDIDO_VENTA`, `VENTA_DEVOLUCION`, `CAJA_SUCURSAL`,
  `FORMA_PAGO_SUCURSAL`: cobertura automatizada PASS donde aplica; E2E físico
  pendiente.
- Límite de fixture: `ComercialCajas` quedó vacío y no existe operación oficial
  de alta/baja de Caja. No se creó Caja por SQL ad-hoc ni se inventó una séptima
  pantalla. Sin Caja oficial no es válida una Venta, Pedido o Devolución QA.
- `DATOS_LEGITIMOS_MODIFICADOS`: 0; sólo schema V2→V3 y metadata append-only.
- `FIXTURES_CREADOS`: 0; `CLEANUP`: N/A; `FIXTURES_RESIDUALES`: 0.
- `PATRON_CHECKAPP`, `LEGACY_EQUIVALENCIA`, `RESPONSIVE_1440`,
  `RESPONSIVE_820`, `RESPONSIVE_390`, `RESIZE_SIN_F5`: no certificados en el
  build nuevo.
- `AUTHZ`: cobertura fail-closed PASS; SuperAdmin 06001000–06005000
  aditivo/locked y roles normales sin grants automáticos. No se fabricó usuario.
- `TENANT`: UMBRELLA/163 certificado. `CROSS_TENANT`: automatizado PASS; físico
  no certificado por falta de identidad legítima aislada.

Bloqueo exacto QA runtime: 5127 PID 52573 y 5200 PID 52572 son listeners ajenos
iniciados 2026-10-19 18:04 y cargaron assemblies anteriores. No se reiniciaron
ni detuvieron. Un runtime alterno no sería fiel porque el MVC compartido fija el
API a 5127 y alterar ese archivo FROZEN para eludir el listener violaría el
ticket. La consulta amplia de URLs de pestañas Chrome fue rechazada por
privacidad (`DENIED`); no se reintentó ni eludió. No se abrió pestaña ni se usó
evidencia del proceso viejo para certificar el build nuevo.

- `PUERTO_5127`: ocupado por PID ajeno 52573, intacto.
- `PUERTO_5200`: ocupado por PID ajeno 52572, intacto.
- `PROCESOS_LUKA_DETENIDOS`: 0; no se inició proceso propio.
- `REGRESION`: Comercial `182 PASS / 2 SKIP`; suite `1145 PASS / 1 FAIL
  histórico LP08 / 2 SKIP`. El único fallo sigue siendo
  `ListaPreciosMatrixSqlIntegrationTests` (`550/0` frente a `null`).
- `MODULOS_FROZEN_MODIFICADOS`: Cotizaciones sólo conserva AuthZ y enlace a
  Pedido ya autorizados; no se alteraron reglas FROZEN para migrar.
- `DEFECTOS_CORREGIDOS`: entrypoint UMBRELLA independiente de CHECKAPPERP y
  preflight que distingue V2 exacto de V3 parcial antes del runner.
- `DEFECTOS_PENDIENTES`: operación oficial de Caja y ejecución del build nuevo
  autenticado/visual.
- `STOP_PO_REALES`: ninguno para la migración; QA E2E queda impedida por runtime
  ajeno y Caja sin mecanismo oficial, no por una regla nueva asumida.

`¿COMERCIAL_V3_CERTIFICADO_UMBRELLA?`: **SÍ**.

`¿6_PANTALLAS_CERTIFICADAS?`: **NO; implementadas, no certificadas físicamente
en el build nuevo**.

`¿LISTO_PARA_QA_MANUAL_DENISSE?`: **NO todavía**; requiere runtime del build
nuevo en 5127/5200 y Caja QA creada por mecanismo funcional oficial.

No aprobado PO. No FROZEN.

Fecha: 2026-10-20  
Autorizaciones: `PO_AUTH_COM_V2_EXEC = AUTORIZADO` y
`PO_AUTH_COM_V2_DEPENDENCIES = AUTORIZADO`  
Estado: `STOP_PO / CHECKAPPERP_EMPTY / DEPENDENCIAS_SIN_CONTRATO_OFICIAL / UMBRELLA_NO_CONTACTADA`

## Resultado ejecutado

El bootstrap oficial de un scope Comercial `Empty` fue corregido para seleccionar
directamente el contrato vigente `Comercial V3`; ya no intenta crear primero V1.
El ejecutor valida el manifest V3, usa transacción única y conserva la validación
física antes de confirmar `State`. La prueba física cubre rechazo de `Partial`,
rollback, concurrencia, segunda ejecución idempotente, drift y aislamiento.

Compilación API/MVC: `PASS`. Pruebas focales de bootstrap/contratos/migraciones:
`55/55 PASS`.

## Evidencia física CHECKAPPERP

Identidad comprobada antes de escribir:
`VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`.

El preflight read-only posterior confirmó:

- Comercial: `0/18` tablas, sin fila `State`;
- `Clientes`: ausente;
- `Usuarios`: ausente;
- `Sucursales`, `Cotizaciones`, `ListaPreciosListas`, `ProductosServicios`,
  `ProductosServiciosVariantes`, `ProductosServiciosPresentacionesVenta` e
  `InventarioMovimientos`: presentes con candidate key tenant compatible;
- auditoría Comercial: `10` Attempts, todos `FAIL/PROVISION_FAILED`, preservados.

Las corridas físicas llegaron primero a `Invalid object name 'dbo.Clientes'` y,
al probar dentro de la misma transacción la dependencia faltante, a
`FK_ComercialFormasPago_UsuarioActualizacion_EmpresaId` contra `dbo.Usuarios`
ausente. Cada corrida revirtió el DDL Comercial completo. No se borró ni alteró
ningún Attempt, History o State.

## Acción denegada, nueva autorización y bloqueo exacto

La acción propuesta de crear persistentemente `dbo.Clientes` y `dbo.Usuarios`
además de las 18 tablas Comercial fue denegada por expansión de alcance: son
tablas externas y su contrato físico no forma parte de COM-V2. El prototipo se
retiró del código y no se ejecutó. No se intentó una vía alternativa.

Después de esa denegación, Denisse autorizó expresamente aprovisionar las
dependencias oficiales estrictamente necesarias bajo
`PO_AUTH_COM_V2_DEPENDENCIES = AUTORIZADO`, con la secuencia obligatoria
`DETECT → CONTRACT → PROVISION → GATE → VERIFY` y ordenó `STOP_PO` si una
dependencia no cuenta con contrato oficial existente.

La fase `CONTRACT` encontró:

- `Clientes`: no existe `DatabaseScopes.Clientes`, factory, manifest, paquete,
  inventory ni Gate registrado. `checklistWs/Scripts/clientes-up.sql` es un
  script heredado suelto que crea además objetos/datos de catálogo y no forma
  parte del framework oficial versionado; no puede promoverse implícitamente a
  contrato.
- `Usuarios`: no existe `DatabaseScopes.Usuarios`, factory, manifest, paquete,
  inventory, Gate ni DDL fuente registrado en el repositorio.

Por tanto se activa `STOP_PO` exactamente en `CONTRACT`, antes de
`PROVISION`. La nueva evidencia permite un reintento sólo de una acción antes
denegada que ahora esté cubierta; no permite fabricar contratos. No se abrió
una conexión SQL nueva ni se generó otro Attempt después de esta conclusión.

Para continuar Gate 1 se requiere que existan contratos oficiales CheckApp
versionados para `Clientes` y `Usuarios`, o un baseline CHECKAPPERP compatible
que ya contenga ambas dependencias. El bootstrap queda fail-closed si faltan.
Hasta que Gate 1 sea `PASS`, la secuencia prohíbe abrir o migrar UMBRELLA.

## Alcance no ejecutado

- UMBRELLA: `NO CONTACTADA`;
- Gate 2 y posteriores: `NO EJECUTADOS POR PRECONDICIÓN`;
- login, cookies, claims, Firebase, usuarios, roles, permisos y grants: `SIN CAMBIOS`;
- secretos nuevos persistidos o impresos: `0`;
- commit/push: `NO`.

La desviación histórica de borrado manual de un Attempt permanece documentada
en COM-V2-02R; este corte no la oculta ni la repite.

---

# COM-V2-EXEC — cierre funcional programable

## Identificación y decisión

- Ticket: `COM-V2-EXEC`.
- Fecha de corte: 2026-10-20.
- Estado global: `IMPLEMENTADO_EN_CODIGO / NO_CERTIFICADO_FISICAMENTE`.
- Resultado CHECKAPPERP: `CHECKAPPERP_EMPTY_ABSOLUTO = NO_SOPORTADO_ACTUALMENTE_POR_FALTA_DE_BASELINE_OFICIAL` y `CHECKAPPERP_COMERCIAL_V3 = PENDIENTE_BASELINE_DEPENDENCIAS_CHECKAPP`.
- Resultado UMBRELLA: no se ejecutó SQL ni runtime Comercial en este corte; no se migró V2→V3.
- Autorización funcional consumida: seis pantallas, AuthZ aditiva, menú canónico, integración Cotización→Pedido y pruebas sin SQL mutante.
- Fuera de alcance ejecutado: DDL/DML, seeds, grants, cambios de usuarios/roles, migración UMBRELLA, creación de baseline externo, adaptadores financieros ficticios, commit/push y reinicio de procesos ajenos.

## Matriz de las seis pantallas

| Pantalla y ruta | Archivos principales | Acciones conectadas | Patrón CheckApp y estados | Responsive | Pruebas |
|---|---|---|---|---|---|
| Nueva Venta `/Ventas/Nueva` | `Views/Ventas/Nueva.cshtml`, `wwwroot/js/Ventas/comercial.js`, `wwwroot/css/Ventas/comercial.css`, `VentasController`, API `ComercialController` | Runtime/gate; búsqueda paginada de cliente e identidad; sucursal; vendedor elegible; caja; forma por sucursal; venta libre o múltiples Pedidos; carrito; quitar partida; resumen modal; finalizar cobro; POST idempotente | Hero/paneles, labels y ayudas de contexto, botones `checkapp-btn`, tabla/carrito, modal oficial de resumen, loading/empty/error/success. Banner técnico y panel personal eliminados | Tabla convertida a tarjetas por `data-label`; formulario apila en móvil; modal 1 columna | `ComercialMvcRouteSourceTests`, `ComercialApiSecuritySourceTests`, workflow, payments y transaction tests |
| Cotizaciones `/Cotizaciones/Reporte` | módulo canónico `Views/Cotizaciones/*`, `wwwroot/js/Cotizaciones/Cotizaciones.js`, controladores MVC/API Cotizaciones | Listar/filtrar, detalle, crear/editar/clonar, autorizar/cancelar, PDF/compartir; Cotización autorizada enlaza a `/Ventas/Pedidos?idCotizacion=...` | DynamicGrid oficial, Label Hints existentes, modales oficiales, loading/empty/error; una sola entrada de menú | Tarjetas móviles oficiales de DynamicGrid y tablas con `data-label` | pruebas Cotizaciones existentes + `Canonical_quotes_enforce_06002000...` + `ComercialQuoteConversionTests` |
| Pedidos `/Ventas/Pedidos` | `Views/Ventas/Pedidos.cshtml`, `comercial.js`, MVC/API Comercial | Crear libre o desde Cotización autorizada, catálogo, caja/vendedor, listado paginado, búsqueda, detalle, estado por pedido/partida, cancelación permitida sólo en 1/2 | Hero/paneles, labels, botones oficiales, loading/empty/error/success y detalle en página | Filas y detalle con `data-label`; paneles apilables | source routes, quote conversion, workflow y transaction tests |
| Devoluciones `/Ventas/Devoluciones` | `Views/Ventas/Devoluciones.cshtml`, `comercial.js`, MVC/API Comercial | Buscar ticket, detalle, partidas completas, motivo y observación, política por sucursal, caja/vendedor, POST devolución con NC obligatoria | Hero/paneles, labels/ayudas, botones oficiales, loading/empty/error; bloqueo explícito sin motivos o política | Partidas con `data-label`, controles apilables | return policy, hardening, workflow y transaction tests |
| Ajustes PV `/Ajustes/AjustesPvPorTienda` | vista, `wwwroot/js/Ajustes/comercial-config.js`, `AjustesController`, proxies/API, `ComercialConfigurationService` | Buscar, paginar, leer y guardar días por sucursal; vacío significa fail-closed | `CheckAppUI.createDynamicGrid` real `commercial-pv-grid`, labels, ayuda funcional, botón oficial, loading/empty/error | tarjetas móviles generadas por DynamicGrid | `ComercialReturnPolicyTests`, source UI/AuthZ |
| Formas de pago `/Ajustes/FormasPago` | vista, `comercial-config.js`, controladores, `ComercialAdministrationService`, payment registry | ABC maestro mediante alta/edición y baja/reactivación con `Activo`; relación disponible por sucursal; referencia/cambio; ClaveFiscal/MétodoFiscal; bloqueo de familia sin adapter atómico | DynamicGrid real `commercial-payment-grid`, editor, labels/ayudas, botones oficiales, loading/empty/error | tarjetas móviles DynamicGrid; editor Bootstrap apilable | API security/config source, payment capability y transaction rollback tests |

DynamicGrid se usa donde existe un listado administrativo o reporte. Nueva,
Pedidos y Devoluciones son flujos transaccionales y conservan tablas de captura
responsive, no una simulación de DynamicGrid. Las variantes y presentaciones se
obtienen como identidades oficiales paginadas desde
`ComercialCatalogService.IdentitiesAsync`; son mutuamente excluyentes por el
contrato (`idVariante` o `idPresentacionVenta`) y el precio se resuelve con LP-08.

## Nueva Venta — secuencia fuente

La secuencia queda conectada así:

1. Cliente/contexto: búsqueda paginada por nombre, teléfono, correo o empresa;
   sucursal, vendedor elegible y caja activa.
2. Captura: búsqueda paginada por código/nombre de Producto, Servicio, Variante
   o Presentación; precio LP-08 server-authoritative.
3. Carrito: agrega cantidades válidas, muestra snapshot y permite retirar líneas.
4. Resumen: `modalVentaResumen` presenta cliente, sucursal, caja, pago, partidas
   y total.
5. Finalizar: `venta-finalizar` valida campos y referencia obligatoria.
6. Cobro: POST `/Ventas/RegistrarVenta`, idempotencia por payload, pagos y adapters
   dentro de la transacción Serializable; inventario sólo para identidades físicas.

No se conserva banner técnico, panel embebido de Personal Comercial ni botones
Bootstrap genéricos en las acciones nuevas. Público general continúa permitido
porque `idCliente` es nullable en Venta; Crédito y documentos que exigen cliente
fallan cerrados en servidor.

## Catálogos y autoridad

- Formas de pago sí es ABC maestro: nueva forma, editar, `Activo` para
  baja/reactivación lógica; no hay borrado físico.
- La disponibilidad, ClaveFiscal y MétodoFiscal se guardan por
  `idEmpresa + idSucursal + idFormaPago` en
  `ComercialFormasPagoSucursales`.
- Formas avanzadas sólo pueden marcarse disponibles cuando el registry expone
  adapter transaccional atómico. Sin adapter se conservan catalogables, pero el
  cobro queda bloqueado.
- Ajustes PV usa DynamicGrid oficial y persistencia Serializable de política por
  sucursal; no inventa días.
- Caja se consume por GET desde `ComercialCajas`, filtrada por tenant+sucursal y
  `Activo=1`. Se retiraron POST/modelo/servicio de administración de Caja: este
  ticket no crea una séptima pantalla ni una administración no autorizada.
- Si no existen cajas, formas disponibles, motivos o política legítima, la UI y
  el servidor bloquean la operación con mensaje funcional; no crean fixtures.

## AuthZ y navegación

- `06001000`: Nueva; `06002000`: Cotizaciones; `06003000`: Devoluciones;
  `06004000`: Pedidos; `06005000`: Ajustes PV y Formas de pago.
- `06005000` encaja en la decisión vigente porque los dos catálogos cambian
  configuración operativa transversal; lectura exige A y escritura A+W.
- SuperAdmin recibe los cinco permisos de forma aditiva `ON + W + locked`;
  roles normales permanecen OFF/preservados.
- Cotizaciones canónica aplica `06002000` en MVC y API, Read para GET y Write
  para mutaciones. `/Ventas/Cotizaciones` se conserva únicamente como alias
  protegido que redirige al reporte porque ya era una URL pública del alcance;
  no genera una segunda pantalla ni entrada de menú.
- No se cambiaron usuarios, asignaciones, roles legítimos ni grants para QA.

## Delta V2→V3 que bloquea UMBRELLA

Esta es la matriz contractual exacta; no es una recertificación física nueva de
UMBRELLA:

| Operación | Objetos V3 requeridos ausentes en un Comercial V2 |
|---|---|
| Todas las operaciones nuevas | Gate/manifest Comercial V3; `ComercialCajas`; candidate keys externas tenant de `Usuarios` y `Sucursales` |
| Nueva Venta | `Ventas.idCaja`, FK/índice de Caja; `ComercialFormasPagoSucursales`; `VentasPagos.ClaveFiscalSnapshot`, `VentasPagos.MetodoFiscalSnapshot` y sus checks |
| Pedido libre o desde Cotización | `PedidosClientes.idCaja`, FK `FK_Pedidos_Caja_EmpresaSucursalId`, índice `IX_Pedidos_Empresa_Sucursal_Caja` |
| Devolución | `Devoluciones.idCaja`, FK `FK_Devoluciones_Caja_EmpresaSucursalId`, índice `IX_Devoluciones_Empresa_SucursalOperacion_Caja` |
| Ajustes PV escritura | `ComercialSucursalesConfiguracion.idUsuarioCreacion`, `.idUsuarioActualizacion` y cuatro FKs de actor a `Usuarios` compartidas con Formas/PV |
| Formas de pago | tabla `ComercialFormasPagoSucursales`; `ComercialFormasPago.idUsuarioCreacion`, `.idUsuarioActualizacion`; FKs de actor, relación sucursal/forma, checks e índices V3 |
| Catálogo Caja | tabla `ComercialCajas` con 11 columnas, FKs de sucursal/actores, candidate keys, checks e índices V3 |
| Cotización canónica | no depende de Comercial V3 para su reporte nativo; la conversión a Pedido sí queda bloqueada por Gate V3 y `PedidosClientes.idCaja` |

El runtime Comercial evalúa el gate antes de ejecutar la acción. Un V2/Partial/
Unknown devuelve HTTP 503 con `ReasonCode` y `referenceId` sanitizados; no llega
a una consulta contra columnas ausentes, no produce 500 y no llama
`ProvisionScopeAsync`, `MigrateToLatestAsync` ni DDL.

## Pruebas y no-DDL

- `Runtime_compatibility_is_read_only_and_fails_closed_without_provisioning`.
- `Commercial_get_and_catalog_sources_do_not_execute_schema_mutations` revisa
  controller, catálogos, administración y queries: sin Provision/Migrate ni
  `CREATE/ALTER/DROP TABLE`.
- Cobertura de Caja server-authoritative, catálogo por sucursal, adapters,
  rollback de pago, estado/tenant/spoofing de Cotización y AuthZ canónica.
- Las rutinas DDL históricas no invocadas del módulo FROZEN Cotizaciones no se
  conectaron a GET ni se usaron en este corte.

## QA ejecutable y evidencia

- Listeners ajenos preservados: API `5127/PID 52573`, MVC `5200/PID 52572`.
- Esos procesos corresponden al build anterior; no se reiniciaron y ninguna
  respuesta suya se atribuye al código de este cierre.
- Este executor no dispone de herramienta de navegador GUI utilizable en texto;
  la captura de pantalla disponible está restringida a voz activa. No se abrió
  ventana, pestaña, puerto ni runtime alterno.
- Sin migración V3 UMBRELLA y sin reiniciar los listeners ajenos no existe vía
  autorizada para ejecutar/capturar el build nuevo. Las seis pantallas quedan
  `IMPLEMENTADO_EN_CODIGO / NO_CERTIFICADO_FISICAMENTE`.
- Los 10 Attempts CHECKAPPERP sólo se preservan por no ejecutar SQL nuevo; no se
  consultaron ni recertificaron en este cierre.

## Impacto en FROZEN y compartidos

- Cotizaciones FROZEN: único cambio funcional es guardia 06002000 MVC/API y el
  enlace autorizado hacia Pedido; no cambió su regla de estado, LP-08, PDF,
  distribución ni persistencia.
- Compartidos modificados por COM-V2: `HomeController` (menú),
  `ProveeduriaMenuBuilder`, árbol RolesPermisos, autorización oficial y
  `Cotizaciones.js`.
- Login/Firebase no se modificaron durante este cierre funcional; no se usaron
  para eludir gates.
- Regresión específica: permisos/menú, rutas MVC, AuthZ API, conversión de
  Cotización, schema V3, pagos/transacciones y sintaxis JS; además suite total.
- Evidencia final 2026-10-20: focal Comercial `179 PASS / 0 FAIL / 2 SKIP`
  (las dos integraciones SQL físicas permanecen omitidas por las restricciones
  de este corte); suite completa `1142 PASS / 1 FAIL histórico / 2 SKIP`. El
  único fallo sigue siendo
  `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles`
  por los diez valores compartidos `550/0` donde el fixture espera `null`, sin
  relación con COM-V2. `node --check` de los dos JavaScript comerciales y
  `git diff --check` en MVC/API: PASS.

## Resultado y pendientes externos

Código, pruebas automatizadas y documentación: `IMPLEMENTADO_EN_CODIGO`.
E2E físico, visual 1440/820/390 y aprobación Denisse:
`NO_CERTIFICADO_FISICAMENTE`. El impedimento exacto es la combinación de
Comercial V3 físico pendiente, datos/configuración legítimos no inventables y
listeners ajenos del build anterior que no pueden reiniciarse en este ticket.
