# COM-VTA-07 — diseño CheckApp de asistencia y elegibilidad de vendedores

Fecha: 2026-10-18

Estado: `EVIDENCIA LEGACY CONFIRMADA / PROPUESTA POR PUESTO SUPERADA POR COM-VTA-08 / SIN IMPLEMENTACIÓN`

> Nota de vigencia: Denisse confirmó después de esta revisión que CheckApp no tiene puestos equivalentes a Legacy. Se conserva aquí la evidencia de asistencia y separación cajero/vendedor, pero la propuesta `ComercialPuestosCapacidades` y la pregunta sobre puestos quedan sustituidas por `COM_VTA_08_PROPUESTA_CAPACIDAD_COMERCIAL_ASISTENCIA_20261018.md`. La recomendación vigente es capacidad explícita por `Usuario`, no por puesto.

## Alcance y límites de esta revisión

Esta revisión se hizo para resolver la dependencia que hoy mantiene fail-closed el catálogo de vendedores de Comercial. Se inspeccionaron, sólo en lectura:

- la sesión local autenticada de Denisse en `https://tarahumara.app/indicadores/tesoreria/asistencia-personal`;
- la UI y los servicios Legacy de `/Users/denissemendiola/dev/Raramuri.blzr`;
- los endpoints, helpers y scripts históricos de `/Users/denissemendiola/dev/sazapi`;
- los modelos y resolutores actuales de Usuarios, Roles, Puestos, Departamentos, Sucursales y Comercial en CheckApp.

No se registró asistencia, no se modificaron usuarios, roles, permisos ni datos, no se ejecutó DDL/DML y no se agregó código productivo. Los scripts de provisionamiento Legacy prueban intención histórica, no metadatos físicos vigentes.

## Evidencia publicada observada

La pantalla publicada Legacy `Tesorería · Asistencia personal` mostró la sesión autenticada de Denisse con contexto operativo `Sucursal: ALTACIA · Caja 1 · Lista 1`. La consulta del periodo 01/10/2026–18/10/2026 devolvió 236 renglones y expuso estos campos:

- Nombre, Fecha, Hora y Retardo;
- Tienda;
- Tipo Entrada (`MANUAL` o `LECTOR`);
- Movimiento (`ENTRADA` o `SALIDA`);
- Hora Entrada, Hora Salida, Tolerancia, Tolerancia Comida, Tiempo Comida y Tiempo Retardo.

La consulta del reporte fue la única interacción ejecutada. No se abrió ni accionó el registro de asistencia. No hubo bloqueo de sesión o permiso para consultar el reporte. Esta observación prueba el comportamiento del sistema Legacy publicado, pero **no** prueba datos físicos de la empresa QA 163/UMBRELLA de CheckApp: el contexto visible fue ALTACIA. La repetición visual de algunos renglones no se interpreta como duplicidad física sin revisar datos/metadatos reales.

## Regla Legacy confirmada en código

La fuente más robusta es `GetVentaVendedoresElegiblesAsistenciaAsync` en `sazapi/Program.Helpers.cs`:

1. exige las tablas `empleado` y `logdia`;
2. toma únicamente empleados con identidad numérica válida y, cuando existe la columna, estado activo;
3. obtiene movimientos de la fecha de referencia;
4. elige el último movimiento de cada empleado;
5. exige que ese último movimiento pertenezca a la tienda solicitada;
6. considera entrada abierta los tipos `ENTRADA%`, `E` o `ENT`.

Por tanto, la regla comercial confirmada es: **empleado activo cuyo último movimiento del día es una entrada en la tienda operadora**.

`ResolveVentaActorEmpleadoAsync` resuelve por separado al actor autenticado y rechaza identidad ausente, inválida o ambigua. El cajero autenticado y el vendedor seleccionado son identidades distintas; pueden coincidir, pero no son equivalentes por definición.

El endpoint `/ventas/vendedores-disponibles` es una rama activa de Legacy: primero obtiene empleados con entrada y después agrega el catálogo completo para que la UI permita seleccionar cualquier empleado. No es código muerto. Sin embargo, los endpoints de lookup y cobro vuelven a usar `GetVentaVendedoresElegiblesAsistenciaAsync` y rechazan al seleccionado si no está en la lista estricta. Por ello el fallback es una concesión de catálogo/UI inconsistente con la validación final, no una regla de aceptación comercial. CheckApp no elimina una venta válida del Legacy: conserva la regla que decide si la operación se acepta. Si en el futuro se desea mostrar personas no elegibles, deben aparecer explícitamente como no disponibles, nunca dentro del catálogo `elegibles`. Tampoco se traslada el join débil por nombre cuando existe una identidad estable.

Aunque `cajaId` forma parte de firmas y de algunos flujos Legacy, el helper robusto de elegibilidad no lo usa para decidir la presencia. Con la evidencia disponible, la elegibilidad es por tienda/sucursal, no por caja. Una regla de caja requeriría evidencia o decisión PO adicional.

## Identidades reales de CheckApp

CheckApp no tiene una entidad `empleado` separada. Las identidades reales son:

| Concepto | Fuente CheckApp | Uso correcto |
|---|---|---|
| Usuario autenticado | `Usuarios.id` resuelto por `idFirebase`/claims dentro de `idEmpresa` | Actor de sesión y cajero autoritativo |
| Tipo organizacional | `Usuarios.idPuesto` → `UsuariosPuestos`; `Usuarios.idDepartamento` → `UsuariosDepartamentos` | Clasificación organizacional, no permiso ni asistencia |
| Autorización | `Usuarios.idRol` → `Roles.Permisos` | Acceso/escritura de pantallas; no determina quién vende |
| Sucursal adscrita | `Usuarios.idSucursal` → `Sucursales.id` | Adscripción base; no demuestra presencia actual |
| Sucursal operadora | `Sucursales.id` validada en el contexto comercial tenant-safe | Sucursal donde se realiza la operación y contra la que se valida asistencia |
| Vendedor | `Usuarios.id` que además satisface capacidad comercial explícita, asignación operativa y asistencia abierta | Selección comercial server-authoritative |
| Cajero | usuario autenticado resuelto server-side | Nunca se acepta desde el navegador como autoridad |

El criterio de cuenta administrativa activa ya usado por CheckApp es `borrado = 0 AND (Estado = 1 OR Estatus = 1)`, visible en Login y en la vinculación de Operadores. Comercial debe centralizar y reutilizar esa semántica existente mientras no exista una consolidación oficial; no debe inventar un `AND` diferente ni ignorar ambos campos.

No existe evidencia que permita afirmar qué puestos reales de UMBRELLA equivalen a vendedor. Legacy no filtra elegibilidad por puesto: filtra empleado activo + asistencia. La primera propuesta de este documento planteó seleccionar puestos; Denisse confirmó después que no existen equivalentes y COM-VTA-08 la sustituyó por capacidad explícita por `Usuario`. Tampoco es válido reutilizar la excepción de navegación de Sucursales que reconoce `SuperAdmin` o el puesto con nombre `Supervisor`: esa regla controla alcance administrativo, no capacidad comercial.

## Diseño CheckApp propuesto

### 1. Movimientos de asistencia

Tabla candidata `UsuariosAsistenciaMovimientos`:

- `id`, `idEmpresa`, `idUsuario`, `idSucursal`;
- `TipoMovimiento` con valores cerrados `ENTRADA` y `SALIDA`;
- `FechaHoraUtc` y `FechaNegocioLocal` calculada/validada por servidor;
- `Origen` mediante catálogo/enum cerrado (`MANUAL`, `LECTOR` y futuras fuentes expresamente aprobadas);
- `idUsuarioRegistrador` e `idUsuarioAutorizador` nullable;
- `OperationKey`, `FechaCreacionUtc` y metadatos mínimos de auditoría.

Restricciones candidatas:

- FK tenant-safe `(idEmpresa,idUsuario)` a `Usuarios(idEmpresa,id)`;
- FK tenant-safe `(idEmpresa,idSucursal)` a `Sucursales(idEmpresa,id)`;
- unicidad `(idEmpresa,OperationKey)`;
- índices `(idEmpresa,idUsuario,FechaHoraUtc DESC,id DESC)` y `(idEmpresa,idSucursal,FechaHoraUtc DESC,id DESC)`;
- sólo append; ninguna actualización del movimiento histórico para “corregir” estado.

No se incluye caja en la clave de elegibilidad. Puede conservarse como dato de auditoría nullable si una decisión posterior demuestra que el evento se originó en una caja, pero no cambia la regla comercial sin autorización.

### 2. Tipos de usuario habilitados para vender — propuesta histórica superada

Tabla candidata `ComercialPuestosCapacidades`:

- `idEmpresa`, `idPuesto`, `Capacidad`, `Activo`;
- capacidad inicial cerrada `VENTAS_VENDEDOR`;
- FK tenant-safe al catálogo real `UsuariosPuestos`;
- unique `(idEmpresa,idPuesto,Capacidad)`.

Esta tabla fue una **propuesta nueva de COM-VTA-07**, no una regla encontrada en Legacy ni una tabla ya existente en CheckApp. Queda expresamente descartada por la evidencia posterior. No debe implementarse; COM-VTA-08 define `ComercialUsuariosCapacidades` ligada directamente a `Usuarios`. Roles y permisos permanecen intactos y sólo autorizan la pantalla.

### 3. Sucursal operativa y movilidad — regla existente

Legacy mantiene una sola tienda operativa persistida en `empleado.tienda`. La operación autorizada `OPERACION_CAMBIAR_TIENDA` hace, dentro de una transacción Serializable, la salida de la tienda anterior cuando corresponde, actualiza esa tienda persistida y registra entrada en la tienda destino. El registro manual aislado bloquea una nueva entrada cuando existe una entrada abierta en otra tienda.

CheckApp ya tiene la equivalencia estructural de una sola sucursal en `Usuarios.idSucursal` y sucursales reales tenant-scoped en `Sucursales`. La adaptación base debe usar ese modelo existente: `Usuarios.idSucursal` como sucursal operativa persistida y el último movimiento como prueba de presencia. La sucursal de la operación comercial debe coincidir con ambas. Una tabla many-to-many `UsuariosSucursalesOperativas` sería una ampliación nueva y no es necesaria para paridad; queda fuera de este diseño salvo solicitud futura expresa.

La excepción actual de `ObtenerSucursalesPorUsuario` que devuelve todas las sucursales a `SuperAdmin` o al puesto textual `Supervisor` sirve para navegación/alcance administrativo. No sustituye la operación de cambio de sucursal ni vuelve presente al usuario en todas ellas.

### 4. Día de negocio — regla existente

Legacy calcula asistencia con hora `Central Standard Time (Mexico)` y usa el día calendario de Ciudad de México; sólo cae a hora local del servidor si SQL Server no soporta la conversión. No existe corte nocturno configurable ni zona por tienda en el código revisado.

Para paridad inicial de UMBRELLA, la elegibilidad debe usar día calendario de `America/Mexico_City`, aunque los timestamps de auditoría se conserven en UTC. Una configuración por sucursal sería una capacidad futura, no un requisito del alcance actual.

### 5. Gobierno del registro — regla existente y límite de alcance

El registro Legacy exige sesión autenticada. En modo manual valida además contraseña del empleado; en modo lector resuelve una credencial NFC única. La tienda se obtiene del usuario autenticado y el request sólo funciona como fallback. No exige autorización de supervisor y persiste `autoriza=0`. El reporte sí tiene permiso específico `ESTADISTICAS_TESORERIA_ASISTENCIA_PERSONAL`; cambiar tienda exige `OPERACION_CAMBIAR_TIENDA`.

CheckApp no tiene todavía pantalla, endpoint ni permiso de asistencia. COM-VTA-07 sólo diseña la lectura de elegibilidad desde Comercial; no propone abrir registro a usuarios, crear grants o modificar Login. El permiso existente de cada pantalla comercial gobierna su consulta interna. Un módulo futuro de registro deberá ser un alcance separado y no es una decisión necesaria para terminar estas cuatro pantallas.

## Resolución autoritativa propuesta

Un servicio `IComercialSellerEligibilityProvider` debe exponer al menos:

- `ListEligibleAsync(idEmpresa, idSucursalOperadora, fechaNegocio)`;
- `ValidateEligibleAsync(idEmpresa, idSucursalOperadora, idUsuarioVendedor, fechaNegocio)`.

Un vendedor es elegible únicamente cuando se cumplen todas estas condiciones:

1. pertenece al mismo tenant;
2. su usuario no está borrado y cumple la semántica activa vigente de CheckApp;
3. su `Usuarios.id` tiene capacidad `VENDEDOR` activa y vigente conforme a COM-VTA-08;
4. su `Usuarios.idSucursal` coincide con la sucursal operadora;
5. su último movimiento determinista del día calendario de Ciudad de México es `ENTRADA` en esa misma sucursal.

Falla cerrado ante ausencia de capacidad, sucursal coincidente, movimiento, último movimiento `SALIDA`, movimiento en otra sucursal o usuario ambiguo/inactivo. El navegador sólo envía el GUID seleccionado; servidor vuelve a validar al preparar y al confirmar la operación.

El cajero se deriva del usuario autenticado y se valida de forma independiente contra tenant, estado y sucursal operadora. No necesita ser el vendedor seleccionado, pero sí debe conservarse como snapshot separado en Pedido, Venta y Devolución. `idCajero` recibido desde el navegador nunca es autoridad.

La sucursal operadora proviene del contexto comercial firmado/validado y se comprueba contra `Sucursales` del tenant. `Usuarios.idSucursal` no sustituye esa resolución ni la asistencia.

## Integración con Comercial existente

- `ComercialAuthoritativeResolver.ResolveActorAsync` debe reutilizar la semántica activa de CheckApp, además de tenant y `borrado`.
- `ResolveContextAsync` debe dejar de aceptar cualquier GUID existente como vendedor y llamar al provider de elegibilidad antes de obtener el snapshot de nombre.
- Nueva Venta, Pedido y Devolución deben usar el mismo provider; no deben implementar consultas distintas.
- La lista de vendedores debe devolver sólo elegibles. No existe fallback a todos los usuarios ni al usuario autenticado.
- La autorización `06001000`/`06002000`/`06003000`/`06004000` sigue controlando acceso a pantallas. No concede capacidad de vendedor y este diseño no agrega grants.
- Mientras las tablas/configuración no existan físicamente y estén certificadas, `VENDEDORES_ASISTENCIA_NO_CONFIGURADA` sigue siendo el resultado correcto.

## Diferencias deliberadas respecto de Legacy

- Se usan GUID de `Usuarios` y `Sucursales`, no números/nombres de `empleado` y `tiendas`.
- No se une asistencia por nombre.
- No se importan contraseñas de empleado, NFC ni credenciales Legacy.
- No se copian defaults Legacy de horarios/tolerancias (`09:00`, `10`, `5`, `60`, `5`).
- No se considera a todos los usuarios ni a todos los empleados como vendedores.
- No se deriva capacidad de venta desde el rol de acceso ni desde texto de puesto.
- No se usa caja como filtro de presencia sin una regla probada.
- No se modifica login ni el modelo de permisos existente.

## Decisión histórica superada por COM-VTA-08

La pregunta siguiente fue válida durante COM-VTA-07, antes de que Denisse confirmara que CheckApp no tiene puestos equivalentes a Legacy. **Ya no es la decisión vigente ni debe usarse para implementar.** COM-VTA-08 reemplaza esta alternativa por asignación explícita a `Usuarios`.

**¿Qué puestos actuales de UMBRELLA pueden aparecer como vendedor cuando además tienen entrada abierta en la sucursal operadora?**

- **A. Sólo los puestos que Denisse marque explícitamente como vendedores (recomendado).** Evita que administración, caja u otros usuarios aparezcan por accidente; requiere seleccionar los puestos reales una vez.
- **B. Cualquier usuario activo con entrada abierta.** Replica literalmente el helper estricto Legacy, pero contradice la indicación de no tratar a todo usuario como vendedor.
- **C. Quien tenga acceso a la pantalla comercial y entrada abierta.** No requiere una configuración adicional, pero mezcla autorización de pantalla con responsabilidad laboral y podría excluir vendedores que no cobran o incluir supervisores.

Movilidad, fecha/corte y gobierno del registro ya están resueltos por las fuentes para el alcance actual y no deben trasladarse como preguntas a Denisse. Horarios, retardos, correcciones y un módulo completo de registro son ampliaciones futuras; no bloquean el provider de elegibilidad una vez resuelta la selección de puestos.

## Evidencia fuente

- `Raramuri.blzr/Components/Pages/Operacion/OperacionAsistencia.razor`
- `Raramuri.blzr/Models/Operacion/AsistenciaModels.cs`
- `Raramuri.blzr/Services/Operacion/AsistenciaService.cs`
- `sazapi/Endpoints/Program.Endpoints.Asistencia.cs`
- `sazapi/Endpoints/Program.Endpoints.Estadisticas.Tesoreria.cs`
- `sazapi/Endpoints/Program.Endpoints.Ventas.cs`
- `sazapi/Program.Helpers.cs`
- `sazapi/Infrastructure/Provisioning/LegacyScripts/V001/001_inicial.sql`
- `inspectorapi/checklistWs/Models/Usuario/*`
- `inspectorapi/checklistWs/Models/Sucursal/Sucursal.cs`
- `inspectorapi/checklistWs/Controllers/Usuario/UsuarioController.cs`
- `inspectorapi/checklistWs/Controllers/Sucursal/SucursalController.cs`
- `inspectorapi/checklistWs/Services/Comercial/ComercialAuthoritativeResolver.cs`

## Cierre

La conclusión de elegibilidad y asistencia sigue vigente, pero el componente “puesto habilitado” queda sustituido por capacidad explícita del usuario. La equivalencia actual no es `empleado Legacy = cualquier Usuario CheckApp`. Es:

`Usuario CheckApp activo` + `Capacidad VENDEDOR explícita` + `Usuarios.idSucursal = sucursal operadora` + `Último movimiento del día México = ENTRADA en esa sucursal`.

El usuario autenticado/cajero, el vendedor y la sucursal operadora permanecen identidades separadas y server-authoritative. Este documento deja el contrato listo para una implementación posterior, pero no autoriza schema, configuración, datos ni grants.
