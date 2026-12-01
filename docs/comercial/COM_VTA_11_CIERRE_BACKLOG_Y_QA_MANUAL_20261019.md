# COM-VTA-11 — cierre técnico, backlog y QA manual

Fecha: 2026-10-19  
Estado: `IMPLEMENTADO TÉCNICAMENTE / PENDIENTE QA MANUAL DENISSE / NO APROBADO PO / NO FROZEN`

## Resultado por ticket

| Ticket | Resultado verificable | Estado |
|---|---|---|
| COM-VTA-01R/02 | reglas fuente corregidas y capa MVC/API fail-closed, sin éxitos simulados | terminado técnicamente |
| COM-VTA-03/04 | permisos `06001000`–`06004000`, persistencia, tenant firmado, gate y API autoritativa | terminado; sin grants |
| COM-VTA-05/06 | conversión Cotización autorizada→Pedido, lecturas, catálogos y política por sucursal | terminado técnicamente |
| COM-VTA-07 | diseño de asistencia y elegibilidad de vendedor | diagnóstico superado por COM-VTA-08 |
| COM-VTA-08 | capacidad explícita `VENDEDOR` y asistencia append-only; configuración protegida por `06005000` | implementado; configuración/datos legítimos pendientes |
| COM-VTA-09 | Crédito local | `DIAGNÓSTICO / NO IMPLEMENTAR / NO EJECUTAR` |
| COM-VTA-10 | cobertura por base y defecto del alta empresarial | diagnóstico cerrado por COM-VTA-11 |
| COM-VTA-11 | alta empresarial prepara Comercial V2 + Asistencia V1 mediante identidad resuelta, HMAC, preflight y runners oficiales | terminado técnicamente |
| Cierre técnico de las cuatro pantallas | Nueva, Cotizaciones reutilizada, Devoluciones y Pedidos; schema UMBRELLA certificado | implementado; UI autenticada pendiente, sin ID COM-VTA-09 |

Evidencia: Comercial `127/127` PASS; regresión `1080/1081`. El único fallo es el histórico `ListaPreciosMatrixSqlIntegrationTests.ConsultaMatricialReal_MaterializaTodasLasIdentidadesYDiezNiveles`: la base compartida devuelve `550/0` donde la prueba espera `null`. API/MVC compilan; JavaScript y diff-check pasan.

UMBRELLA 163 conserva Comercial V2 + Asistencia V1, 17/17 tablas y cero filas. Esto certifica schema, no UI autenticada. CHECKAPPERP no se abrió: conexión segura ausente; versión, hashes y tablas físicas `NO VERIFICADOS`.

## Cambio acotado de COM-VTA-11 en LoginController

`LoginController` ya contenía inicio de sesión y registro empresarial. COM-VTA-11 sólo modificó la rama `Registrare` del alta de empresa:

- agregó `EnsureCommercialCompanySchemaAsync`;
- tras el bootstrap organizacional llama `POST api/internal/company-schema/comercial/initialize`;
- firma encabezados `X-ProductosServicios-Proxy-*` con el secreto existente y actor fijo `CHECKAPP_COMPANY_REGISTRATION`;
- persiste sólo `ComercialSchemaCompleto/Codigo/Actualizado`;
- `BootstrapCompleto` exige bootstrap organizacional y schema listo.

No cambió la acción de login, autenticación Firebase, cookies, sesión, claims, roles o autorización. Sí cambió el proceso de **registro empresarial**, que vive en el mismo controller: si schema no queda compatible, el alta queda incompleta y reintentable. No se creó permiso para el endpoint; exige HMAC interna, actor fijo y resolución server-side del tenant. Los permisos comerciales siguen `06001000`–`06005000`, sin grants nuevos.

## Backlog previamente trabajado — fuentes vigentes

| Ticket/fuente | Resultado exacto | Estado vigente |
|---|---|---|
| `OC-QA09` | Nueva OC y QA runtime física PASS | `LISTO PARA QA MANUAL DENISSE`; no aprobado PO, no FROZEN |
| `OC-QA09-CLEAN` | baseline OC UMBRELLA limpio por autorización específica | cerrado; no es regla general |
| `BL03-PREQA-04` | OC + Catálogo + Siembra, alcance 48/48 | `LISTO PARA QA MANUAL DENISSE` |
| `CURVAS-CATALOGO-FREEZE01` | Catálogo de Curvas | `APROBADO_PO / FROZEN` |
| Siembra, según `CURVAS-CATALOGO-FREEZE01` | implementación/evidencia técnica conservada | `PENDIENTE_QA_PO` |
| `OC-CUR-06R3` Huecos/Copetes | consulta read-only certificada; permiso aislado cubierto fail-closed | `LISTO_PARA_QA_MANUAL_PO`; no aprobado PO, no FROZEN |

No se incorporan nuevos contratos de Recepción ni tickets adicionales por mera lectura documental.

## Checklist manual básico — ejecutable ahora

Precondición: Denisse inicia sesión con `denisse@checkapp.com.mx` en empresa `163 / UMBRELLA`. No compartir contraseña ni modificar usuario, rol o grants. Si falta un permiso, registrar `NO_CERTIFICADO_FISICAMENTE`.

### Nueva venta — `/Ventas/Nueva`

- Confirmar apertura, encabezado, filtros, captura y estados loading/vacío/error.
- Revisar búsqueda paginada de cliente, sucursal e identidades si el catálogo responde.
- Agregar/quitar partida sólo si existe identidad legítima; comprobar cantidad, variante/presentación excluyentes y precio cero válido.
- Cambiar sucursal y comprobar que el vendedor anterior se limpia.
- Confirmar estado vacío/bloqueado de vendedores sin capacidad/asistencia.
- Intentar continuar sin vendedor, caja o forma de pago: debe mostrar error claro y no guardar Venta, pago ni inventario.
- Confirmar mensaje de ausencia de formas de pago. **No cobrar:** `ComercialFormasPago` tiene cero filas.

### Cotizaciones — `/Ventas/Cotizaciones`

- Confirmar redirección a `/Cotizaciones/Reporte` y filtros/listado/detalle FROZEN según datos existentes.
- Sin Cotización autorizada legítima, no convertir; comprobar únicamente que no se ofrece éxito ficticio.
- Estado `Autorizada=3`, pertenencia y partidas están cubiertos automáticamente; no se pide manipular tenant ni snapshots.

### Devoluciones — `/Ventas/Devoluciones`

- Confirmar apertura y estados loading/vacío/error.
- Verificar mensajes cuando faltan motivos, política o Ventas elegibles.
- Intentar continuar: debe bloquear sin guardar Devolución, NC o inventario.
- **No devolver:** motivos, política y Ventas QA están vacíos.

### Pedidos — `/Ventas/Pedidos`

- Confirmar listado, búsqueda, filtros, paginación y estado vacío.
- Abrir formulario y comprobar validaciones de cliente, sucursal, vendedor, caja y partidas.
- Intentar continuar con requisitos faltantes: error claro y ningún Pedido guardado.
- **No crear/cancelar:** no hay vendedor/configuración ni Pedidos legítimos. Cancelar sólo estados 1/2 queda cubierto automáticamente.

### Revisión visual transversal

- Resize sin F5 a 1440, 820 y 390 px; sin overflow horizontal global.
- Probar F5, abrir/cerrar modales y estados de error/autorización.
- Confirmar A para visualizar y W para mutaciones; `06000000` no sustituye hijos.
- Registrar `PASS`, `FAIL` reproducible o `NO_CERTIFICADO_FISICAMENTE`.

## Operaciones aplazadas/no ejecutables

- Cobrar Venta: no hay formas de pago, capacidad/asistencia ni configuración legítima.
- Crear/cancelar Pedido: no hay vendedor/configuración ni Pedidos legítimos.
- Convertir Cotización: no se confirmó Cotización autorizada legítima.
- Registrar Devolución: motivos, política y Ventas QA están vacíos.
- Panel `06005000`: sólo si la identidad ya posee permiso; no concederlo para QA.
- ABC formas de pago: `/Ajustes/FormasPago` continúa placeholder.
- Crédito, Monedero, Gift/Cupón, Billetiza y Fiscal: tickets/adaptadores independientes.
- CHECKAPPERP: conexión, tenant, identidad, scope y gate no verificados.

## COM-STAB-01 — estabilización técnica

- **Estado: ABIERTO / NO CERRADO.** Los cambios están implementados y las pruebas automáticas fueron ejecutadas, pero GOVERNANCE exige completar la QA física autenticada antes de cerrar el ticket. Este estado no equivale a aprobación PO ni a FROZEN.
- Catálogos de cliente/sucursal: el `COUNT` envolvía un `SELECT` con la expresión `N''` sin alias; SQL Server devolvía 8155 al convertirlo en tabla derivada. Las tres columnas ahora tienen alias explícitos `Id/Codigo/Nombre`.
- Identidades: `UNION ALL` promovía `TipoIdentidad` a `int` por los literales `3/4`, mientras el lector aplica el contrato `tinyint`. Los dos literales ahora se emiten con `CAST(... AS tinyint)`. La verificación física read-only ejecutó únicamente `SELECT TYPE_NAME(c.user_type_id) FROM sys.columns ... ProductosServicios/Tipo` y `SELECT system_type_name FROM sys.dm_exec_describe_first_result_set(...)`; confirmó `dbo.ProductosServicios.Tipo=tinyint` y el resultado corregido `Opciones.TipoIdentidad=tinyint`. No ejecutó DDL, DML, procedimientos mutantes ni imprimió la cadena de conexión.
- Menú/tenant: `BuildMenu` dejó de recibir empresa, conexión y correo desde `sessionStorage`; resuelve el contexto exclusivamente de sesión/claims autenticados en servidor. `HomeController.BuildMenu` y su invocación en `Utilerias.js` son infraestructura compartida por las páginas administrativas: el cambio se limitó a retirar esos cuatro parámetros del request y a reutilizar los resolvers ya existentes. No cambió login, creación de sesión, cookies, claims, el resto de llamadas de `Utilerias.js`, payloads comerciales ni codificó empresa 163.
- Evidencia: API y MVC compilan; JavaScript y diff-check pasan; suite comercial 126/126; suite total 1092/1093 con el único fallo histórico `ListaPreciosMatrixSqlIntegrationTests` por datos compartidos 550/0.
- Smoke HTTP de un cliente `curl` sin cookies: Login 200, las cuatro rutas comerciales 302 a Login, `/Account/AccessDenied` 403 y API comercial 401. Esos resultados prueban el comportamiento sin sesión de ese cliente; no prueban ni permiten inferir que la sesión de Chrome estuviera cerrada o caducada.
- QA autenticada posterior a COM-STAB-01: Denisse/UMBRELLA fue confirmada visualmente y las cuatro rutas se recorrieron secuencialmente en la misma pestaña activa, sin modal. Nueva cargó runtime, clientes, sucursales e identidades con HTTP 200; Cotizaciones redirigió al reporte FROZEN y cargó resumen/listado inicial con HTTP 200; Devoluciones cargó runtime, sucursales y opciones con HTTP 200 y mostró el bloqueo esperado por ausencia de motivos; Pedidos cargó runtime, clientes, sucursales, identidades y listado inicial con HTTP 200. No reaparecieron SQL 8155, `InvalidCastException` ni el error de empresa vacía. Evidencia: `/tmp/com-stab-01-single-{nueva,cotizaciones,devoluciones,pedidos}.png`.
- La herramienta disponible permitió cambiar la URL de esa misma pestaña y capturarla, pero no operar inputs sin usar Accessibility o JavaScript previamente denegados. Por ello búsqueda manual, apertura de selectores y filtros distintos de las consultas iniciales permanecen `NO_CERTIFICADO_FISICAMENTE`; no se ejecutó ninguna mutación.
- COM-AUTHZ-01 conserva cobertura automatizada para SuperAdmin oficial, roles normales fail-closed y respuesta 403. La pantalla Roles y Permisos cargó autenticada (`/tmp/com-stab-01-single-roles.png`), pero sin rol seleccionado; no fue posible operar el selector ni la pestaña Ventas con las herramientas permitidas. Sigue abierto/no certificado físicamente: no se comprobó visualmente cada `060` ON/locked ni la denegación real de un rol normal. No equivale a aprobación.
- Sin DDL, DML, datos, usuarios, roles, grants, login/cookies/claims ni módulos FROZEN modificados.

## Siguiente paso

Denisse ejecuta sólo el checklist básico y devuelve PASS, FAIL reproducible o `NO_CERTIFICADO_FISICAMENTE`. Lo aplazado no debe marcarse como fallo ni como QA lista. Después corresponde revisión PO; Comercial no queda aprobado ni FROZEN.
