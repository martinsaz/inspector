# PATRON CHECKAPP OFICIAL - PRODUCTOSSERVICIOS - 2026-09-16

- 2026-10-21 #MOKA COM-V2-NIGHT-EXEC: avance independiente sin DML/browser: builds MVC/API, node y focal Comercial `182/182` PASS (`2` SQL skip); suite `1145/1146` + `2` skip con único fallo histórico LP08. Smoke build actual: Login 200, seis rutas 302 a Login y API Comercial 401 anónima. QA física/Legacy/Golden Master/responsive exacto NO CERTIFICADOS porque no existe pestaña CheckApp inequívocamente identificada y no se reintentó navegación por coordenadas rechazada. Sin fixtures; venta residual intacta; runtimes detenidos, 5127/5200 libres. Detalle en `docs/comercial/BACKLOG_MAESTRO_COMERCIAL_CHECKAPP_V2.md`.

- 2026-10-21 #MOKA R1 VENTA RESIDUAL/CANCELACIÓN: `VTA-3b8ffe964bf340918e4bd6b2ee = RESIDUO_QA_CONOCIDO / NO_CLEANUP_OFICIAL_DISPONIBLE`; preservar venta/pago, sin SQL ni reversa inventada. Legacy `POST /ventas/cancelar-ticket` pertenece a Corte de Caja con `CANCELAR_TICKET`, ventana de 2 días, reversión de inventario/documentos y movimiento destructivo de fma/detnotas hacia historial cancelados. No está en backlog Comercial ni equivale a Devolución; requiere nueva decisión PO sobre AuthZ, ventana, pagos, documentos, ledger e historial. STOP sólo esa funcionalidad. PRECHECK_REVERSIBILIDAD obligatorio antes de toda nueva escritura.

- 2026-10-20 #MOKA COM-V2-EXEC-FINAL-R1 ADDENDUM: MotivosDevolucion ya tenía contrato V3 y fuente Legacy; se completó su ABC dentro de Ajustes PV (06005000, tenant, actor, Serializable, duplicados, Activo/baja lógica), sin schema ni pantalla nueva. API/MVC build PASS, node PASS, focal Comercial 177 PASS/2 SKIP; no hubo DML. Cotización autorizada, Devolución y Venta no tienen reversa oficial; no crear nuevos fixtures irreversibles sin decisión expresa. Responsive previo usó anchos exteriores, no viewport: capturas full-screen 3024x1964 y sin métricas DOM. Venta QA activa residual: 1500 Efectivo, sin inventario/documentos. Handoff Legacy visible pero duplicidad de ventanas incierta tras rechazo de navegación segura; no reintentar/eludir.

- 2026-10-20 #MOKA COM-V2-EXEC-FINAL-R1 CIERRE FÍSICO (PREVALECE PARA QA): sesión autorizada UMBRELLA/163 confirmada y seis rutas inspeccionadas sobre build actual. Caja/forma de pago/política/capacidad/asistencia se probaron con fixtures QA y cleanup lógico; pedido QA cancelado y venta QA de servicio preservados como historia auditable, sin stock/documentos ni cambios de usuario/rol/permiso. Responsive físico 1440/820/390 sin F5; defecto de tablas a 390 corregido y reverificado. Certificación integral sigue NO: Legacy expirado, cero cotizaciones autorizadas, cero motivos de devolución con ABC oficial y métricas DOM no disponibles. V3 físico PASS/procedimiento NO CONFORME; schema sin cambios posteriores. Expediente: `docs/comercial/COM_V2_EXEC_GATE1_CHECKAPPERP_BLOQUEADO_20261020.md`.

- 2026-10-20 #MOKA COM-V2-EXEC-FINAL-R1 RUNTIME: autorización posterior permitió reemplazar exclusivamente PID52573/API y PID52572/MVC por el build actual. API PID67093/5127 y MVC PID67098/5200 iniciaron; se corrigió el defecto propio que exponía `CotizacionesController.OnActionExecutionAsync` como acción agregando `[NonAction]`, con build y prueba focal PASS. HTTP actual: Login 200, API Comercial anónima 401 y seis rutas protegidas 302 a Login. CheckApp no tenía sesión autenticada y Legacy indicó sesión expirada; QA física/responsive/E2E permanece NO_CERTIFICADA_POR_AUTENTICACION, no por build. Sin DML, fixtures, schema, CHECKAPPERP, usuarios, roles o permisos. Cleanup: PID67093/67098 detenidos y puertos 5127/5200 libres. La evidencia histórica R1 inferior se conserva; esta entrada prevalece para el estado runtime.

ROADMAP COMERCIAL VIGENTE: BACKLOG_MAESTRO_COMERCIAL_CHECKAPP_V2.md

- 2026-10-20 #MOKA COM-V2-EXEC-FINAL-R1 IMPLEMENTACIÓN: rectificación preservada; schema Comercial READ-ONLY y sin cambios posteriores. Caja ABC quedó integrada dentro de Ajustes PV: POST 06005000, actor server-side, Serializable tenant+sucursal, alta/edición, Activo baja/reactivación, duplicados, proxy, DynamicGrid/editor; sin séptima pantalla ni apertura/turnos/fondos/asignación. Focal 30/30, Comercial 182 PASS + 2 skip, suite 1145/1146 + 2 skip con único fallo histórico LP08, node PASS. QA física no ejecutada: listeners ajenos 5127/PID52573 y 5200/PID52572 cargan build previo, y `Utilerias.UrlBase` FROZEN fija API 5127 sin override oficial; no se tocaron ni se inició runtime parcial. No aprobado PO/no FROZEN.

- 2026-10-20 #MOKA RECTIFICACIÓN COM-V2-EXEC-FINAL-R1 (PREVALECE): `PREFLIGHT_ORIGINAL=PARTIAL/SCHEMA_PARTIAL`, `STOP_PO_DEBIO_OCURRIR=SI`, `MIGRACION_EJECUTADA_INDEBIDAMENTE=SI`. PO conserva el resultado físico `V3_FISICO_PASS/COMPATIBLE`, drift 0, NO_PENDING y fingerprint sin cambios, pero NO certifica el procedimiento. Schema Comercial queda READ-ONLY: no DDL/migración/bootstrap/contrato. Se autoriza completar Caja dentro de Ajustes PV y continuar QA del build actual sin CHECKAPPERP ni detener procesos ajenos. Expediente: `docs/comercial/COM_V2_EXEC_GATE1_CHECKAPPERP_BLOQUEADO_20261020.md`.

- 2026-10-20 #MOKA COM-V2-EXEC-FINAL (PREVALECE SOBRE LOS CORTES COM-V2 ANTERIORES): autorización PO posterior ejecutada exclusivamente en UMBRELLA/163. Preflight read-only PASS: identidad `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`, Comercial V2 hash `222a3330...cb1a4`, 16/16 tablas, cero marcadores V3, Asistencia/Cotizaciones compatibles, drift 0 y fingerprint `eebeace3...54c1f`. Runner oficial migró V2→V3 sin bootstrap/seeds/backfill: 18 tablas, hash `3fb29bc7...f54d`, Gate COMPATIBLE, drift 0, segunda corrida NO_PENDING y fingerprint idéntico. CHECKAPPERP no contactado. QA de seis pantallas sigue NO_CERTIFICADA_FISICAMENTE: listeners ajenos 5127/PID52573 y 5200/PID52572 cargan build anterior y no se tocaron; Caja no tiene mecanismo oficial de alta, por lo que no se inventó SQL/UI. Comercial 182/182 + 2 skip; suite 1145/1146 con único fallo histórico LP08. No aprobado PO/no FROZEN. Evidencia: `docs/comercial/COM_V2_EXEC_GATE1_CHECKAPPERP_BLOQUEADO_20261020.md`.

- 2026-10-20 #MOKA COM-V2-EXEC CIERRE FUNCIONAL: seis pantallas `IMPLEMENTADO_EN_CODIGO / NO_CERTIFICADO_FISICAMENTE`. Nueva incluye búsqueda paginada cliente/identidad, carrito y resumen modal antes de cobro; Ajustes PV y Formas Pago usan DynamicGrid oficial; Caja es catálogo read-only sin mutación administrativa; Cotizaciones canónica y API exigen 06002000, alias sólo redirige; runtime Comercial y GET/catálogos sin Provision/Migrate/DDL. UMBRELLA V2→V3 no migrada/contactada; listeners ajenos 5127/PID52573 y 5200/PID52572 no reiniciados. CHECKAPPERP y sus 10 Attempts no se consultaron ni recertificaron. Matriz completa y delta V3: `docs/comercial/COM_V2_EXEC_GATE1_CHECKAPPERP_BLOQUEADO_20261020.md`.

- 2026-10-20 #MOKA COM-V2 CONTINUACIÓN FUNCIONAL (PREVALECE SOBRE LOS CORTES COM-V2-02/02R INFERIORES): `CHECKAPPERP_EMPTY_ABSOLUTO = NO_SOPORTADO_ACTUALMENTE_POR_FALTA_DE_BASELINE_OFICIAL`; `CHECKAPPERP_COMERCIAL_V3 = PENDIENTE_BASELINE_DEPENDENCIAS_CHECKAPP`. El baseline externo mínimo, sólo lectura para COM-V2, es `Clientes`, `Usuarios`, `Sucursales`, `ProductosServicios`, `ListaPrecios`, `Inventario` y sus dependencias base; COM-V2 no los aprovisiona. Los 10 Attempts fallidos de CHECKAPPERP quedan preservados, `0/18`, State 0, y no se declara PASS. UMBRELLA no puede migrarse Comercial V2→V3 directa ni indirectamente; el runtime Comercial sólo evalúa gates read-only y falla cerrado, sin Provision/Migrate. Se autoriza continuar las seis pantallas: AuthZ 06001000–06005000, SuperAdmin aditivo ON+W/locked, roles normales OFF, menú Cotizaciones canónico y flujos/configuración V3. Sin DDL/DML/grants, sin cambios Login/Firebase/frozen para eludir el gate.

- 2026-10-20 #MOKA COM-V2-02R CHECKAPPERP-ONLY: autorización COM-V2-02 vigente; UMBRELLA prohibida y no contactada. Mecanismo histórico recuperado desde el adjunto PO local preexistente `0600`: una sola asignación `export MOKA_CHECKAPPERP_QA_CONNECTION` se inyectó exclusivamente al proceso xUnit sin imprimir/copiar el valor. Consumidor histórico KITS en commit API `07f59cbf` (2026-10-15) y expedientes OC/BL-03 confirman el patrón. Identidad física exacta PASS `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`; preflight Comercial `Empty/NO_SCOPE_TABLES_FOUND`, `0/18`, versión/estado NULL, no V2. Por ello V2→V3 no se ejecutó. La rama bootstrap Empty del harness devolvió `PROVISION_FAILED` y revirtió; cleanup exacto eliminó su único attempt, postvalidación final `0/18`, estado 0, attempts 0. Secretos nuevos persistidos 0; login/Firebase/usuarios/roles sin cambios. `CHECKAPPERP_CERTIFICADO=NO`; el bloqueo es baseline V2 ausente y aprovisionar Empty requiere alcance distinto. STOP, no COM-V2-03. Expediente `docs/comercial/COM_V2_02R_CERTIFICACION_CHECKAPPERP_BLOQUEADA_20261020.md`.

## CONSTITUCIÓN DE TRABAJO CHECKAPP / GOVERNANCE-01

**Vigencia:** 2026-10-19. **Autoridad:** decisión explícita PO Denisse en GOVERNANCE-01.
Esta sección es la regla operativa de lectura rápida. Conserva la cronología inferior como evidencia; cuando una entrada histórica contradiga esta Constitución o una decisión PO posterior, prevalece la decisión explícita más reciente. Una certificación técnica nunca permite inferir aprobación PO ni FROZEN.

### Autoridad, roles y STOP_PO

- Denisse es Product Owner y es la única persona que puede declarar APROBADO_PO o FROZEN.
- ChatGPT apoya como PM/PO, auditor de entregas y generador de tickets; no sustituye la decisión de Denisse.
- El agente técnico es ejecutor: no inventa reglas, no reinterpreta decisiones PO, no amplía alcance, no crea utilidad no solicitada y no descarta una experiencia Legacy pedida.
- Una decisión funcional realmente no documentada produce STOP_PO sólo después de revisar los cuatro rectores, documentación, código, contratos, Golden Master y Legacy read-only cuando corresponda.

### Autonomía controlada y alcance

- Existe un solo ticket activo por frente. El ticket autoriza únicamente su alcance literal; no autoriza refactors, schema, permisos, otra pantalla ni el siguiente backlog.
- Dentro del alcance autorizado, el ejecutor resuelve compilación, CSS, JavaScript, responsive, pruebas, fixtures reversibles, puertos propios, sesión duplicada conocida, defectos propios y configuración ya documentada sin transferir trabajo técnico a Denisse.
- Ciclo obligatorio: IMPLEMENTAR → PROBAR → DETECTAR DEFECTOS → CORREGIR → VOLVER A PROBAR → REGRESIÓN → CLEANUP → ENTREGA.
- Si falta una decisión PO real se detiene sólo esa acción; se continúa el trabajo independiente permitido. No se inicia el siguiente ticket sin cierre o autorización PO/PM.

### Jerarquía de fuentes y contradicciones vigentes

1. Decisión PO explícita más reciente del ticket.
2. Esta Constitución y entradas rectoras fechadas más recientes.
3. Contratos/documentos del módulo y código/fuentes reales vigentes.
4. Golden Master CheckApp para lenguaje visual y Legacy read-only para experiencia/reglas cuando Denisse así lo indique.
5. Documentos históricos como evidencia, nunca como permiso nuevo.

Contradicciones reconciliadas:

- IMPLEMENTADO, CERTIFICADO_TECNICAMENTE, PASS o LISTO PARA QA MANUAL no significa APROBADO_PO ni FROZEN.
- ListaPrecios tiene cierres históricos aprobado/frozen, pero prevalece FREEZE-RECOVERY-01 (2026-10-06): PAUSADA / CONGELADA POR DECISIÓN PO, QA manual Denisse incompleta, sin aprobación funcional final; no continuar LP sin autorización.
- CURVAS-CATALOGO-FREEZE01 (2026-10-17) congela Catálogo de Curvas y su integración contractual existente, no todo Curvas: Siembra y Huecos/Copetes siguen pendientes de QA PO.
- Entradas COM-VTA que trasladaban QA pendiente a Denisse no son cierre; primero debe completarse toda QA controlable por el ejecutor.
- Propuestas COM-VTA-07/08 que decían “sin implementación” son históricas; entradas técnicas posteriores describen código/schema existente, sin implicar aprobación PO ni freeze.

### Inventario vigente de módulos protegidos

- /ProductosServicios/Index es Golden Master principal. PS-ACT-01S-R5 y Patrón CheckApp Catálogos V1 para Categorías, Marcas, Unidades, Colecciones y Etiquetas: APROBADO_PO / FROZEN.
- Catálogo de Curvas: APROBADO_PO / FROZEN; integración contractual Curvas–Siembra–motor–OC preservada sin ampliar contratos.
- OC funcional, PDF OC, Excel OC y Reporte OC funcional: FROZEN; UI/UX de Reporte OC pendiente de aprobación PO.
- Kits ABC, Kits Schema V1, Kits Backend y Kits UI/UX actual: APROBADO_POR_AHORA / FROZEN; integraciones futuras con Venta, Inventario u OC no autorizadas.
- T25 y Reporte Líder: FROZEN / NO INICIAR hasta ticket PO explícito.
- Recepción y frentes congelados por FREEZE-RECOVERY-01: no avanzar por inferencia.
- ListaPrecios: PAUSADA / CONGELADA POR DECISIÓN PO; preservar estado, sin tratarla como aprobación funcional final.
- Legacy (Raramuri.blzr, sazapi y Tarahumara publicada): READ-ONLY.

Toda entrega futura reporta MODULOS_FROZEN_TOCADOS; el resultado normal es NINGUNO. Si el worktree compartido ya contiene diffs, distinguirlos de los cambios propios y no apropiarse, revertir ni ampliar esos diffs.

### Módulos pendientes recuperados

- Siembra de Curvas: PENDIENTE_QA_PO.
- Huecos/Copetes / OC-CUR-06R3: técnicamente certificado y listo para QA PO según su decisión, pero no aprobado/no frozen.
- UI/UX de Reporte OC: pendiente de aprobación PO; su funcionalidad frozen no se reabre.
- ListaPrecios: QA manual incompleta y frente pausado/congelado; no continuar.
- Comercial/Ventas, Pedidos y Devoluciones: no aprobados/no frozen; QA técnica, runtime, autenticada, visual y responsive deben cerrarse por ticket antes de Denisse.
- Crédito local COM-VTA-09: diagnóstico; NO IMPLEMENTAR / NO EJECUTAR sin ticket PO separado.
- Cualquier otro backlog permanece sin iniciar hasta ticket/handoff PO explícito.

### Legacy, Golden Master y UI

- Legacy sólo permite estudiar experiencia, flujo, reglas, campos, acciones, comportamiento y equivalencias; nunca se modifica.
- Si Denisse pide conservar experiencia Legacy, Legacy define la base funcional; CheckApp define arquitectura, seguridad, tenant, componentes, diseño homologado y responsive. No copiar defectos técnicos Legacy.
- Toda UI se compara físicamente con /ProductosServicios/Index: tipografía, jerarquía, espaciado, botones, filtros, Label Hints, selects, switches, modales, cards, DynamicGrid, badges, loading, empty/error, confirmaciones y responsive. Una captura concreta de Denisse tiene prioridad dentro del ticket.
- HTML, unit tests o inspección de fuente no bastan para declarar UI terminada.

### QA antes de Denisse

Orden obligatorio: implementación; build; pruebas unitarias/focales; QA funcional autenticada; QA visual; responsive 1440/820/390; resize sin F5; regresión; cleanup; detener procesos propios; verificar puertos; entrega.

En UI se comprueban físicamente innerWidth, clientWidth, scrollWidth, overflow global y estado tras resize sin F5. Denisse realiza la QA manual final y no sustituye la QA del ejecutor. Si queda una prueba obligatoria ejecutable por el agente: ¿LISTO_PARA_QA_MANUAL_DENISSE? = NO y se continúa dentro del ticket autorizado.

### Datos, fixtures, credenciales y sesión

- Sólo cuando un ticket funcional lo autorice/necesite, fixtures mínimos, identificables QA, tenant-safe, reversibles, sin afectar datos legítimos, respetando baja lógica/historial y cleanup oficial.
- Prohibido modificar para facilitar QA usuarios, roles, permisos o datos empresariales legítimos, o abrir Usuarios/Roles salvo ticket PO explícito.
- GOVERNANCE-01 no autoriza fixture, dato, DDL, DML, migración ni ejecución funcional.
- Cuenta QA autorizada documentada: denisse@checkapp.com.mx, empresa 163 / UMBRELLA; nunca documentar/solicitar contraseña si el mecanismo seguro existe.
- No persistir secretos en código, rectores, documentación, logs o commits. Si una credencial/conexión parece faltar, investigar configuración segura e historial antes de declarar bloqueo.
- “Se inició sesión en otro dispositivo con su usuario” no es defecto ni STOP_PO: aceptar, volver al login, reingresar con la cuenta QA autorizada y continuar.

### Entornos QA sin secretos

- UMBRELLA / empresa 163: base operativa para QA autenticada cuando el ticket la autorice.
- CHECKAPPERP: laboratorio/certificación SQL aislada usado históricamente cuando scope/ticket lo autoriza.
- No sustituir una por otra, inventar conexiones, reutilizar una conexión como tenant productivo ni ejecutar pruebas destructivas sobre datos legítimos.
- Migraciones/schema sólo con autorización explícita; SchemaGate fail-closed y tenant server-side.

### Schema, migraciones, tenant y AuthZ

- Sin ticket explícito no crear ni modificar schema.
- Con autorización: contrato versionado, manifest/hash, drift, gate, lock, transacción, XACT_ABORT cuando aplique, idempotencia, rollback, segunda ejecución y certificación aislada antes de base compartida cuando el protocolo del scope lo exija. Nunca reparar drift silenciosamente.
- idEmpresa siempre server-side; nunca confiar en tenant cliente. AuthZ backend fail-closed, cross-tenant rechazado y ocultar botón no sustituye autorización API.
- SuperAdmin sólo por mecanismo oficial; no grants automáticos a roles existentes. Login/Auth/Firebase sólo con ticket PO explícito.

### Puertos, procesos, cleanup y entrega

- Puertos oficiales: API 5127, MVC 5200. Antes de iniciar, identificar listeners y dueños. No matar procesos preexistentes ajenos; se permiten puertos temporales aislados cuando el ticket lo requiera.
- Al finalizar, detener sólo procesos propios y verificar físicamente ambos puertos. LIBRE sólo sin listener; proceso preexistente: OCUPADO/PRESERVADO.
- Cleanup obligatorio: fixtures, temporales, procesos, puertos, datos QA, cambios accidentales, secretos, logs y worktree. Nunca borrar trazabilidad legítima para “dejar limpio”.
- Cada entrega indica pedido, realizado, probado/no probado, defectos, datos modificados, frozen tocados, procesos, puertos y bloqueos. Bajo #MOKA, ChatGPT audita como PM/PO de apoyo. Nunca declarar aprobación PO.
- Al cerrar un ticket, esperar revisión PO/PM; no iniciar el siguiente.

- 2026-10-20 #MOKA COM-V2-02 IMPLEMENTACIÓN V3 / PREFLIGHT CHECKAPPERP EMPTY: `PO_AUTH_COM_V2_02 = AUTORIZADO`. Contrato Comercial V3 y migración oficial `COM-M20261020-V2-V3-CAJAS-FORMAS-PAGO-PV` implementados: 18 tablas, 260 columnas, 75 índices, 54 FKs, 42 checks; manifest `3fb29bc7...3f54d`, SQL `b488e4e4...12e48`. V1/V2 preservados, migración aditiva `SingleTransaction`, sin backfill/semillas/grants. COM-V2-02R recuperó el mecanismo histórico y verificó físicamente CHECKAPPERP, pero Comercial resultó `Empty`, `0/18`, versión/estado NULL, no V2; V2→V3 no se ejecutó. El bootstrap Empty del harness falló/revirtió y su único attempt fue limpiado; estado final tablas/estado/attempts `0/0/0`. UMBRELLA no contactada. Regresión final Comercial sin SQL `170/170`, build API/MVC/test PASS. No avanzar COM-V2-03. Expediente `docs/comercial/COM_V2_02_IMPLEMENTACION_V3_Y_BLOQUEO_SQL_20261020.md`.



- 2026-10-20 #MOKA COM-V2-01R CIERRE CONTRACTUAL: decisión PO/PM cerró Comercial V3 en `16 existentes + ComercialCajas + ComercialFormasPagoSucursales = 18` tablas; Asistencia V1 queda sin cambios y Cotizaciones V2 separado. Caja es entidad estable empresa+sucursal, sin usuario permanente, turnos, apertura/cierre ni backfill; Pedido/Venta/Devolución conservarán `CajaCodigo` y agregarán `idCaja` nullable histórico con FK que incluye sucursal, mientras nuevos writes deberán resolver caja activa server-side. Formas de pago exige maestro activo + relación sucursal disponible + adaptador real; sin relación no está disponible y no hay fallback tienda `-1`. Ajustes PV V3 sólo conserva `DiasParaDevolver` + actores; demás conceptos permanecen en roadmap posterior. Fechas canónicas `FechaCreacion`/`FechaActualizacion`; no se implementó ni ejecutó schema, migración, datos o runtime. Decisión completa en `docs/comercial/BACKLOG_MAESTRO_COMERCIAL_CHECKAPP_V2.md`, COM-V2-01R. COM-V2-02 no iniciado.

- 2026-10-19 #MOKA COM-VTA-11 AUDITORÍA CORRECTIVA: la instrucción Library `libfile_cd36352f92b4819198dc6c73bcba3dbc` fue leída completa (198/198) y RETIRA el cierre/traspaso a QA manual. El mecanismo histórico CHECKAPPERP sí fue recuperado: adjunto PO `MOKA_OC_CUR_02R_CIERRE_DEFINITIVO_CHECKAPPERP_20260923.txt` en Library, conexión temporal por `MOKA_CHECKAPPERP_QA_CONNECTION`, validación obligatoria de `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA` y limpieza final. No se ejecutó SQL: la materialización local del adjunto fue rechazada porque persistiría credenciales y no existe un canal aprobado que las inyecte sólo en memoria. COM-VTA-11 conserva 11/11 pruebas focales existentes, pero éstas usan dobles/pruebas de fuente; no hay integración SQL Comercial/Asistencia sobre CHECKAPPERP ni prueba runtime autenticada/visual/responsive. `LoginController` cambió sólo `Registrare` y la semántica de `BootstrapCompleto`; login/cookies/sesión/claims permanecen sin cambios. Estado corregido: `IMPLEMENTADO / QA_TECNICA_SQL_PENDIENTE / QA_RUNTIME_AUTENTICADA_PENDIENTE / NO LISTO PARA QA MANUAL DENISSE / NO APROBADO PO / NO FROZEN`. Expediente `docs/comercial/COM_VTA_11_CIERRE_BACKLOG_Y_QA_MANUAL_20261019.md`.

- 2026-10-19 #MOKA COM-VTA-09 CRÉDITO LOCAL: `DIAGNÓSTICO / NO IMPLEMENTAR / NO EJECUTAR`; reglas Legacy y contrato candidato documentados sin código productivo, schema, saldos, permisos ni datos. Expediente `docs/comercial/COM_VTA_09_TICKET_CREDITO_DIAGNOSTICO_20261019.md`.

- 2026-10-19 #MOKA COM-VTA-11 ALTA EMPRESARIAL: registro de empresa integra preparación server-side e idempotente de Comercial V2 + Asistencia V1 mediante tenant resuelto, HMAC interno, preflight read-only y runners oficiales; no acepta conexión cliente ni cambia login/cookies/claims/grants. Comercial `127/127`, suite `1080/1081` con único fallo histórico LP08. UMBRELLA conserva certificación; CHECKAPPERP no se abrió por ausencia de `MOKA_CHECKAPPERP_QA_CONNECTION`. UI autenticada Denisse pendiente; no aprobado PO/no FROZEN. Expediente `docs/comercial/COM_VTA_11_CIERRE_BACKLOG_Y_QA_MANUAL_20261019.md`.

- 2026-10-19 #MOKA CIERRE TÉCNICO PANTALLAS COMERCIALES: las cuatro superficies comerciales quedan programadas con patrón CheckApp: Nueva venta, Cotizaciones mediante el módulo FROZEN existente, Devoluciones y Pedidos, con API/MVC tenant-safe, permisos exactos y flujos server-authoritative. En UMBRELLA 163 se ejecutó exclusivamente el framework oficial autorizado: Comercial V1 (15 tablas) + migración V1→V2 (`ComercialUsuariosCapacidades`) y Asistencia V1 (`UsuariosAsistenciaMovimientos`); certificación read-only posterior sobre `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5` confirmó Comercial 16/16 V2 y Asistencia 1/1 V1, hashes exactos, cero intentos activos y ambos gates `COMPATIBLE`. Nueva venta incorpora consulta/configuración explícita de capacidad Vendedor y registro append-only de Entrada/Salida por sucursal; no deriva capacidad de roles/puestos y el cajero sigue siendo el actor autenticado. DDL técnico autorizado sí; asignaciones de capacidad, asistencias, grants, usuarios, roles y datos comerciales 0. Focal Comercial/Asistencia `114/114` y gate/normalizador `75/75` PASS; regresión global `1067/1068`, único fallo histórico LP-08 por datos compartidos. QA visual autenticada 1440/820/390 sigue pendiente de Denisse; no declarar aprobación PO ni FROZEN.

- 2026-10-18 #MOKA COM-VTA-08 PROPUESTA SIN PUESTOS EQUIVALENTES: Denisse confirmó que CheckApp no tiene puestos equivalentes a Legacy. Auditoría de código no encontró dominio `Empleado` separado: la identidad real es `Usuarios`; `UsuariosPuestos` sólo clasifica y `Roles.Permisos` sólo autoriza pantallas. Recomendación vigente: capacidad `VENDEDOR` explícita por usuario en `ComercialUsuariosCapacidades` + presencia append-only en `UsuariosAsistenciaMovimientos`; elegibilidad exige tenant, cuenta activa, capacidad vigente, `Usuarios.idSucursal` coincidente y último movimiento del día México `ENTRADA`. Cajero continúa siendo actor autenticado separado. Contratos propuestos: `Asistencia V1` y `Comercial V2` aditivo, sin alterar hash V1. COM-VTA-07 permanece como evidencia Legacy pero su propuesta por puesto queda superada. Sólo documentación; DDL/DML/grants/Auth/runtime/datos 0. Expediente `docs/comercial/COM_VTA_08_PROPUESTA_CAPACIDAD_COMERCIAL_ASISTENCIA_20261018.md`.

- 2026-10-18 #MOKA COM-VTA-07 DISEÑO ASISTENCIA/VENDEDOR CHECKAPP: inspección read-only de la pantalla Legacy publicada, Raramuri y sazapi confirma vendedor activo + último movimiento del día México `ENTRADA` en tienda operadora; cajero autenticado y vendedor son identidades distintas. La sesión observada fue ALTACIA, no certificación física UMBRELLA. CheckApp usa `Usuarios`, `UsuariosPuestos`, `Usuarios.idSucursal` y `Sucursales` reales: rol autoriza pantalla; puesto habilitado, sucursal única coincidente y asistencia abierta determinan elegibilidad. Legacy resuelve movilidad mediante cambio atómico salida→actualización de tienda→entrada. Su endpoint `vendedores-disponibles` sí agrega todos los empleados, pero cobro/lookup revalidan con helper estricto; es catálogo UI inconsistente, no aceptación comercial. Propuestas nuevas quedan explícitas: movimientos append-only y mapeo de puestos. No se requiere tabla multisucursal para paridad. Única decisión PO: qué puestos UMBRELLA pueden vender. Sin implementación, DDL/DML, registro, grants o Auth; `VENDEDORES_ASISTENCIA_NO_CONFIGURADA` permanece fail-closed. Expediente `docs/comercial/COM_VTA_07_DISENO_ASISTENCIA_VENDEDORES_20261018.md`.

- 2026-10-18 #MOKA COM-VTA-06 CATÁLOGOS/POLÍTICA SUCURSAL/DEPENDENCIA ASISTENCIA: opciones autoritativas paginadas de Clientes, Sucursales e identidades Producto/Servicio/Variante/Presentación ahora se leen tenant-safe y cada identidad resuelve precio LP-08 nivel 1..10; UI Nueva venta captura partidas localmente con validación entero/decimal, Pedidos consulta detalle y Devoluciones selecciona líneas completas y motivo. El contrato candidato Comercial V1 pasa de 14 a 15 tablas al añadir `ComercialSucursalesConfiguracion` con `DiasParaDevolver` nullable, unique tenant+sucursal y sin default; producción registra `SqlComercialReturnPolicyProvider`, que falla cerrada sólo si falta valor y nunca inventa días. DDL/DML/datos/grants 0. Auditoría directa confirmó que CheckApp no posee dominio de asistencia equivalente a Legacy `empleado+logdia`; `Usuarios.idSucursal` no demuestra asistencia, por lo que catálogo Vendedores conserva `VENDEDORES_ASISTENCIA_NO_CONFIGURADA` y cobros/altas no se habilitan. Focal Comercial `71/71` PASS, node PASS; regresión `1026/1027`, único fallo histórico `ListaPreciosMatrixSqlIntegrationTests` por datos compartidos. QA física no ejecutada (sesión autenticada ausente); runtimes no levantados y puertos 5127/5200 libres.

- 2026-10-18 #MOKA COM-VTA-05 CONVERSIÓN AUTORITATIVA/LECTURAS UI: Cotización→Pedido ya no acepta partidas del navegador. API exige Cotización activa `Autorizada=3`, mismo tenant/cliente/sucursal y carga exclusivamente `CotizacionesPartidas` activas con snapshot LP-08 histórico; conserva `PrecioUnitario` autorizado/override sin recalcular precio y rechaza snapshots incompletos, identidades no vigentes y cualquier línea cliente. Se añadieron pruebas de estado/tenant/cliente/sucursal/spoofing. Comercial expone listados paginados y detalles tenant-safe de Pedidos y Ventas; MVC proxifica y las vistas Pedidos/Devoluciones incorporan JS de runtime, búsqueda y detalle responsive. Política de devolución quedó como puerto por sucursal registrado fail-closed, sin días/global inventados. Focal Comercial `68/68` PASS, node PASS; regresión `1023/1024`, único fallo histórico `ListaPreciosMatrixSqlIntegrationTests` por datos compartidos. Schema/DML/grants/login/datos 0. UI física autenticada bloqueada en Login; procesos LUKA 33522/33527 detenidos y puertos 5127/5200 libres.

- 2026-10-18 #MOKA COM-VTA-04 API AUTORITATIVA/GATE REAL: Nueva venta, Devoluciones y Pedidos quedan conectados desde MVC a `api/Comercial` mediante proxy tenant firmado y permiso exacto `06001000/06003000/06004000`; Cotizaciones conserva su módulo FROZEN. El API rehidrata desde el tenant producto/servicio, variante/presentación, equivalencia, LP-08, cliente, sucursal, vendedor, cajero autenticado, formas de pago, documentos y motivos; requests no aceptan empresa, precios ni snapshots como autoridad. Scope Comercial y gate físico read-only V1 quedan registrados, sin runner/bootstrap ni ejecución de schema. Transacciones SQL son Serializable, tenant-scoped, Inventario V1 atómico e idempotencia usa payload canónico y conflicto por reutilización distinta. SuperAdmin no hereda permisos comerciales. Builds MVC/API PASS; focal Comercial `67/67`; full `1017/1018`, único fallo compartido preexistente LP-08 matrix. QA física: puertos oficiales levantaron y cerraron; endpoint sin firma devolvió 401; UI autenticada bloqueada por sesión CheckApp ausente, sin alterar login. Datos/schema/grants 0.

- 2026-10-18 #MOKA COM-VTA-03 PERMISOS/PERSISTENCIA PREPARADA: autorización PO aplicada para definir `06000000` Ventas y nodos independientes `06001000` Nueva venta, `06002000` Cotizaciones, `06003000` Devoluciones y `06004000` Pedidos. RolesPermisos permite asignación manual; defaults y roles existentes quedan OFF, sin grant implícito a SuperAdmin y sin tocar Login. MVC exige el nodo exacto por pantalla; Cotizaciones conserva redirect al módulo FROZEN. Nueva venta/Devoluciones/Pedidos reemplazan placeholders por superficies CheckApp explícitamente bloqueadas, sin simular guardado, hasta certificación física Comercial V1. API incorpora persistencia SQL parametrizada tenant-safe, transacción Serializable, idempotencia, cobros/documentos/NC y movimientos Inventario V1 en la misma transacción; sigue sin DI/controller/runtime/schema ejecutado. Focal Comercial `62/62` PASS, builds MVC/API PASS. UMBRELLA datos/roles/schema 0 cambios; QA física pendiente.

- 2026-10-18 #MOKA COM-VTA-02 SERVICIOS/APLICACIÓN FAIL-CLOSED: preparados sin DI ni endpoints públicos `ComercialRuntimeGuard`, repositorio query deshabilitado explícito, adaptador puro Inventario V1, registro de capacidades avanzadas de pago y puerto de aplicación para Pedido/Venta/Devolución/Cancelación. Scope→gate→schema→READ→WRITE se exige en orden, sin códigos inventados; crédito/monedero/gift/fiscal/Billetiza fallan cerrado sin adaptador; Inventario nunca usa Reserva. `/Ventas/Cotizaciones` sólo redirige al módulo FROZEN funcional; no se expone `/Ventas/Pedidos` ni POST falsos para Nueva/Devoluciones. Focal Comercial `50/50` y regresión lógica `329/329` PASS; SQL/DI/controllers/grants/datos 0. UI funcional/QA visual siguen pendientes de runtime comercial seguro. Expediente `docs/comercial/COM_VTA_01_BASE_SEGURA_VENTAS_20261018.md`.

- 2026-10-18 #MOKA COM-VTA-01R2 RECONCILIACIÓN PROTOCOLO LUKA: protocolo íntegro Library materializado en `/Users/denissemendiola/dev/Inspecciones/.library-input/Texto pegado.md` y contrastado con los cuatro rectores y expediente. Generar factory/manifest/package/preflight inertes está autorizado y no requiere aprobación genérica; se retiró `PO_SCHEMA_REVIEW_REQUIRED`. Permisos no bloquean dominio/interfaces fail-closed, pero modificar Roles/Permisos, menú protegido o grants reales exige `STOP_PO`. CHECKAPPERP es laboratorio general, no autorización implícita para este ticket restringido a QA 163/UMBRELLA; DDL/DML 0. Puertos `5127/5200/5201` libres y procesos Luka/CheckApp pendientes 0. QA visual será física cuando exista UI; tests no equivalen a certificación PO. Expediente actualizado `docs/comercial/COM_VTA_01_BASE_SEGURA_VENTAS_20261018.md`.

- 2026-10-18 #MOKA COM-VTA-01R CORRECCIÓN LEGACY DIRECTA: esta entrada SUPERA las afirmaciones COM-VTA-01 de `surtimiento total exacto`, devolución proporcional/parcial y manifiesto/DDL manual. Auditoría directa de `Raramuri.blzr`/`sazapi` confirma Pedido por una o varias referencias y partidas completas, devolución por renglón completo con motivo y NC obligatoria, reintegro en sucursal operadora, consumo completo de NC/vale y vale nuevo sólo por sobrante documental; vendedor seleccionado y cajero del usuario autenticado son identidades distintas. API corrige el núcleo y agrega `ComercialSchemaContractFactory`, paquete V0→V1, manifiesto/hashes y preflight usando tipos oficiales, todo INERTE: scope/gate/provider/runner/DI sin registro y SQL real 0. El antiguo `comercial-v1-proposal.sql` queda como marcador `OBSOLETO/THROW`, no como DDL. Cotizaciones conserva estados históricos y sólo expone vínculo/auditoría desde Pedido; LP-08 asegura lista y reintenta como Cotizaciones; Inventario V1 recibe unidad base, nunca Reserva. Servicios continúan capacidad no habilitada por falta de evidencia, no regla de no-retorno. Focal Comercial `40/40` y regresión lógica Comercial+Cotizaciones+Inventario+ListaPrecios `319/319` PASS; la corrida con integración SQL fue `319/320` por el fallo preexistente de datos compartidos `ListaPreciosMatrixSqlIntegrationTests`, sin corregir LP ni datos. Sin cambios MVC/UI/login/permisos/roles/datos/runtime ni módulos frozen. Expediente corregido `docs/comercial/COM_VTA_01_BASE_SEGURA_VENTAS_20261018.md`.

- 2026-10-18 #MOKA COM-VTA-01: núcleo interno local para Nueva venta, Cotizaciones, Devoluciones y Pedidos. Auditoría Legacy read-only confirmó venta libre y desde Pedido; CheckApp conserva Cotizaciones LP-08 y sus estados históricos. API agrega contratos, adaptador LP-08 sin recálculo, planificadores tenant-safe, efectos de Inventario para Producto/Variante/Presentación inventariables, surtimiento total de Pedido, devolución por ticket y orquestación transaccional abstracta/idempotente. Variante preserva `idProductoServicio+idVariante`; Presentación LP-08 es exclusiva y convierte a unidad base; Servicio no mueve inventario y sigue fail-closed para devolución. Manifiesto/DDL quedan NO REGISTRADOS/NO EJECUTADOS. Focal Comercial `36/36`, regresión `231/231` y builds API/MVC PASS; rollback simulado en memoria, SQL real no certificado. MVC/UI/endpoints/menú/permisos/roles/login/schema real/datos/runtime sin cambios; empresa 163 modificada 0. No usar Reserva, Línea/Sublínea ni tocar OC/Curvas/Kits/freeze LP-08. Expediente `docs/comercial/COM_VTA_01_BASE_SEGURA_VENTAS_20261018.md`.

- 2026-10-17 #MOKA CURVAS-CATALOGO-FREEZE01 DECISIÓN PO DENISSE: `CURVAS_CATALOGO = APROBADO_PO / FROZEN` en su estado actual. El freeze incluye exclusivamente Catálogo de Curvas: listado, Patrón CheckApp, filtros, KPIs, DynamicGrid; acciones Editar, Desactivar/Reactivar, Eliminar con la semántica aprobada, Ver variantes y Productos asignados; Alta, Edición, switch Activa, fila Nombre/Producto/Activa, estado progresivo inicial, una sola tabla de objetivos, producto base cuando aplique, variantes, Cantidad objetivo, controles +/−, Cantidades iguales, input con placeholder `Cantidad para todas`, contador de piezas e identidades y responsive certificado 1440/820/390. Se congela también su integración contractual existente con Siembra de Curvas, motor Huecos/Copetes y OC, sin ampliar ni reinterpretar contratos. Cualquier cambio futuro al Catálogo de Curvas requiere autorización PO expresa. Este freeze NO congela el módulo Curvas completo: `SIEMBRA_DE_CURVAS = PENDIENTE_QA_PO` y `HUECOS_Y_COPETES = PENDIENTE_QA_PO`. OC continúa FROZEN y no se modifica. Ticket exclusivamente documental: código funcional, UI, schema, datos y runtimes sin cambios; no iniciar automáticamente Siembra ni Huecos/Copetes.

- 2026-10-17 #MOKA CURVAS-QA-CAT04: ajuste final exclusivo de Alta/Edición en `/Proveeduria/Curvas/Catalogo`: se retiró el label exterior `Cantidad para todas` y el mismo input conserva su funcionalidad con `placeholder`/nombre accesible interno. La fila canónica permanece compacta y alineada `[Cantidades iguales][input][contador]` en 1440/820/390 y resize sin F5, con overflow global 0; Refrigerador (Gris/Negro) y Aceite Motor Sintetico (10 L/20 L/5 L/946 ml), cantidades iguales/diferentes, contador, edición y F5 PASS sin guardar datos. `CURVAS_LISTADO = FROZEN_POR_PO` intacto; una sola tabla, switch real y ausencia de botón Cambiar preservados. Focal Curvas `34/34`, builds MVC/API, node y diff PASS. Datos modificados 0; OC, Siembra, Huecos/Copetes, motor, schema, backend productivo y ProductosServicios sin cambios. Alta/Edición quedan listas para QA manual Denisse, pero NO APROBADAS PO ni FROZEN.

- 2026-10-15 #MOKA CURVAS-QA-CAT03: `CURVAS_LISTADO = FROZEN_POR_PO`; listado conservado con Editar, Desactivar/Reactivar, Eliminar lógico definitivo sin hard delete, Ver variantes y Productos asignados. Alta/Edición corregidas exclusivamente en Catálogo: modal compacto, fila desktop Nombre/Producto/switch, empty-state homologado, selector único de producto, herramientas alineadas y una sola tabla canónica `[Usar][Variante][Unidad base][Cantidad objetivo][Acciones]`; sin ficha duplicada, botón Cambiar ni segunda tabla. Runtime autenticado UMBRELLA PASS para múltiples variantes, cantidades distintas/iguales, desmarcar, cambio de producto, guardar/F5/editar/cancelar y responsive `1440/820/390` + resize sin F5, overflow global 0. Producto base sin variantes no pudo certificarse físicamente porque el dataset real sólo ofrece productos elegibles con variantes; soporte nullable/base conservado y cubierto por fuente/pruebas, sin modificar ProductosServicios. Auditoría confirma identidad `idProductoServicio + idVariante nullable` y `CantidadBaseObjetivo` compartidas por Catálogo→Siembra→motor→OC; focal Curvas `34/34`, builds MVC/API, node y diff PASS. Cleanup oficial archivó lógicamente `QA CURVAS-CAT03 EDITADA`, eliminó sus objetivos operativos, dejó el historial como `Eliminada` sin reactivación y preservó `QA DENISSE`; hard delete 0. OC, Siembra, Huecos/Copetes, motor, schema, ProductosServicios y Legacy sin cambios. Alta/Edición quedan implementadas y listas para QA manual Denisse, pero NO APROBADAS PO ni FROZEN hasta dicha QA.

- 2026-10-15 #MOKA CURVAS-QA-CAT02: Catálogo de Curvas corregido exclusivamente sobre Golden Master CheckApp. Acciones separadas `Editar / Desactivar-Reactivar / Eliminar / Ver variantes / Productos asignados`; Eliminar conserva trazabilidad, archiva objetivos, bloquea asignaciones vigentes y no admite reactivación, sin hard delete ni schema. Alta compacta en una fila desktop Nombre/Producto/switch real accesible, carga progresiva de variantes, cantidades iguales/diferentes y sin CTA inventado. Runtime autenticado UMBRELLA PASS con fixture controlado: filtros/KPIs, duplicado, edición/F5, asignaciones CON/SIN, bloqueo de eliminación con siembra, cleanup de 4 siembras y eliminación lógica final; fixtures activos 0 y datos legítimos intactos. Responsive exacto `1440/820/390`, resize sin F5 y overflow global 0; focal Curvas `34/34`, builds MVC/API, node y diff PASS. Contrato OC FROZEN, motor, Siembra funcional, Huecos/Copetes, ProductosServicios y schema sin cambios. Estado `IMPLEMENTADO / QA TÉCNICA PASS / LISTO PARA QA MANUAL DENISSE`; NO APROBADO PO y NO FROZEN.

- 2026-10-14 #MOKA OC-CUR-06R3 DECISIÓN PO: `OC-CUR-06 = IMPLEMENTADO / CERTIFICADO_TECNICAMENTE / LISTO_PARA_QA_MANUAL_PO`. Evidencia técnica conservada: Hueco, Copete, En objetivo, Sin curva, variante, multisucursal, aislamiento por sucursal, exclusión de servicios, filtros, fórmulas contra el motor existente, SuperAdmin, cross-tenant fail-closed, F5, responsive `1440/820/390`, cleanup y regresión focal `61/61` PASS. `SIN_PERMISO_05005003 = NO_CERTIFICADO_FISICAMENTE_POR_FALTA_DE_IDENTIDAD_QA_AISLADA`; queda cubierto por certificación automatizada fail-closed y pruebas focales PASS, y por decisión PO no constituye defecto ni bloqueo funcional ni impide QA manual. No crear/modificar usuarios, roles, permisos o SuperAdmin para fabricar ese escenario. OC-CUR-06 todavía no está aprobado por PO y no queda FROZEN hasta QA manual Denisse. No iniciar OC-CUR-08 ni OC-CUR-09.

- 2026-10-14 #MOKA OC-CUR-06: módulo administrativo independiente `/Activos/Curvas/HuecosCopetes` implementado como consulta read-only con permiso `05005003`, AuthZ MVC/API fail-closed, tenant firmado, SuperAdmin aditivo y roles existentes OFF. Reutiliza `ICurvasSugerenciasMotorService`/`CurvasSugerenciasMotorService`; análisis set-based y paginado cruza sucursal, producto/variante, siembra vigente, Inventario V1 y tránsito OC/Recepción, excluye servicios y trabaja en unidad base. DynamicGrid y filtros server-side de sucursal/producto/estado distinguen Hueco, Copete, En objetivo y Sin curva con tokens CheckApp; sin filtro Familia por ausencia de fuente oficial demostrada. Consulta no llama `CrearSnapshotAsync`, no persiste snapshots y no crea/modifica OC, Inventario, Catálogo ni Siembra. OC-CUR-07 permanece CUBIERTO/FROZEN; OC-CUR-08 y OC-CUR-09 permanecen `PENDIENTES_DE_REEVALUACION_PO` y no fueron iniciados.

- 2026-10-14 #MOKA PS-ACT-01-P2-CLOSE DECISIÓN PO: `PS_ACT_01_PARTE_2 = CERRADO_SIN_IMPLEMENTACION_POR_AUSENCIA_DE_CONTRATO_RECUPERABLE`. La auditoría `PS-ACT-01-P2-RECOVERY` confirmó que no existe contrato, ticket, documento, commit ni evidencia recuperable que defina su alcance funcional. No asumir que PS-ACT-02 o PS-ACT-03 eran Parte 2; su funcionalidad posterior se conserva tal como está. No crear backlog sustituto, inventar funcionalidad ni modificar ProductosServicios por este cierre.

- 2026-10-14 #MOKA KITS-FREEZE01 / RETOMA-BACKLOG01 DECISIÓN PO: `ABC_KITS = APROBADO_POR_AHORA`; quedan `KITS_ABC = FROZEN`, `KITS_SCHEMA_V1 = FROZEN`, `KITS_BACKEND = FROZEN` y `KITS_UI_UX_ACTUAL = FROZEN` sobre el resultado posterior a KITS-QA07R. El freeze incluye Schema Kits V1, backend/API ABC, roles/permisos, listado, alta, edición, baja lógica, reactivación, tipos Producto/Servicio/Mixto, componentes Producto base/Variante/Presentación de venta, cantidad, snapshot de precio, imagen, Paso 1, Paso 2 y responsive certificado. Integraciones futuras con Ventas, Inventarios, Órdenes de Compra u otros procesos quedan en `FASE_POSTERIOR / NO AUTORIZADA`. Ticket exclusivamente documental: código funcional, schema, migraciones, datos, roles y runtime sin cambios. Continuidad recuperada desde los cuatro documentos rectores: el siguiente frente explícito es `PS-ACT-01 PARTE 2`, `NO EJECUTADO` y sujeto a ticket/handoff PO; no asumir Curvas como siguiente. OC funcional/PDF/Excel/Reporte funcional continúan FROZEN y la UI/UX del Reporte sigue pendiente de aprobación PO; Curvas/BL-03/Recepción/T25/Reporte Líder/Legacy permanecen FROZEN según `FREEZE-RECOVERY-01`.
- 2026-10-13 #MOKA KITS-QA05: `PASO_1_KITS = FROZEN POR APROBACIÓN PO`; conservar sin cambios su única palabra `REGISTRO`, stepper al nivel del encabezado, imagen compacta, distribución, ancho del modal, footer y navegación. KITS-QA05 corrige exclusivamente el layout del Paso 2: identidad en primera fila y cantidad/precio/`Agregar` en segunda fila, reutilizando el Patrón CheckApp y sin alterar reglas ni comportamiento. Este freeze aplica sólo al Paso 1; no declara Kits completo, aprobado ni FROZEN general.
- 2026-10-12 #MOKA KITS-05: `KITS_ALTA = IMPLEMENTADA / QA TÉCNICA Y VISUAL PASS`, pendiente QA manual Denisse y sin aprobación PO/FROZEN. `/Kits/Index` expone `+ Nuevo Kit` sólo con `05001011` WRITE; modal XL Patrón CheckApp permite Producto/Servicio/Mixto, Activo/Inactivo, precio independiente, imagen opcional temporal→final tenant-safe con compensación, composición previa atómica, identidades vendibles, precio Lista Nivel 1 editable, cantidades, edición/remoción local, duplicados y cambios de tipo fail-closed. API conserva tenant firmado, Gate Kits V1, READ antes de WRITE, serializable, idempotencia e historial; Kit activo exige componente, inactivo admite cero. Runtime autenticado UMBRELLA creó y verificó Producto base, Variante, Presentación de venta, Servicio y Mixto Producto+Servicio; precio Kit `0` independiente, doble clic, DynamicGrid y F5 PASS. Cleanup exacto dejó Kits/Componentes/Historial `0/0/0`. Golden Master y responsive 1440/820/390 + resize sin F5, sin overflow; la selección física de archivo quedó limitada por el permiso local de archivos de la extensión Chrome y no generó temporal. Builds API/MVC, node y focal Kits 37/37 PASS; suite completa 946/947 con único fallo histórico ListaPrecios. No se implementó KITS-06 ni se modificaron dominios congelados.
- 2026-10-12 #MOKA KITS-04R: `KITS_SCHEMA_V1 = CERTIFICADO`, `KITS_BACKEND_V1 = CERTIFICADO`, `KITS_PERMISOS = CERTIFICADOS`, `KITS_LISTADO = CERTIFICADO / QA RUNTIME AUTENTICADA PASS`, `KITS_ALTA = NO IMPLEMENTADA`, `KITS_EDICION = NO IMPLEMENTADA`, `KITS_COMPONENTES_UI = NO IMPLEMENTADA`, `KITS_PO = NO APROBADO`, `KITS_FROZEN = NO`. En UMBRELLA se comparó físicamente `/Kits/Index` contra el Golden Master `/ProductosServicios/Index`; 1440/820/390 y resize sin F5 pasan sin overflow, con loading/error/empty state real y DynamicGrid verificados. Se corrigieron únicamente dos defectos visuales de KITS-04: variante del botón Buscar y posicionamiento móvil del selector de columnas. Matriz fail-closed/READ/WRITE/SuperAdmin certificada sin cambios netos a roles; UMBRELLA terminó en 0 Kits, 0 KitsComponentes y 0 KitsHistorial. No se inició KITS-05.

- 2026-10-12 #MOKA KITS-02: `KITS_SCHEMA_V1 = CERTIFICADO`, `KITS_BACKEND_V1 = IMPLEMENTADO/CERTIFICADO`, `KITS_UI = NO IMPLEMENTADA`, `KITS_PO = NO APROBADO`, `KITS_FROZEN = NO`. Backend/API `api/Kits` cerrado con listado/detalle/opciones/precio Lista 1, agregado transaccional, baja/reactivación, componentes e historial; tenant firmado, Gate Kits V1 y permisos futuros `05001010/05001011`. MVC, menú, RolesPermisos, DynamicGrid, imágenes Firebase e integración con otros dominios permanecen sin cambios. No construir UI ni avanzar a KITS-03 sin ticket.

- 2026-10-12 #MOKA KITS-01R: `KITS_SCHEMA_V1 = IMPLEMENTADO/CERTIFICADO`. CHECKAPPERP es exclusivamente laboratorio oficial de schema/autogeneración/versionado y quedó Kits V1 hash `0fdd4824...fd64`, 3 tablas/6 FKs/9 checks/12 índices, `SchemaOk/0`, Gate `COMPATIBLE`, segunda resolución no-pending, partial/rollback/drift/cross-tenant/duplicados/reactivación/concurrencia PASS y fixtures 0. Sólo después, UMBRELLA (QA funcional empresa 163) fue aprovisionada por infraestructura oficial con el mismo V1/hash, `SchemaOk/0`, Gate compatible, 0 Kits/0 componentes/0 historial y fingerprint comercial preservado. No mezclar propósitos ni copiar datos. `KITS_BACKEND = NO IMPLEMENTADO`, `KITS_UI = NO IMPLEMENTADA`, `KITS_PO = NO APROBADO`, `KITS_FROZEN = NO`; no avanzar a KITS-02 sin ticket.

- 2026-10-11 #MOKA KITS-01: scope oficial `Kits` V1 preparado exclusivamente para `dbo.Kits`, `dbo.KitsComponentes` y `dbo.KitsHistorial`; tipos de Kit `1 Producto/2 Servicio/3 Mixto`, identidades `1 Producto base/2 Servicio/3 Variante/4 Presentación`, sin `EntregaInicial`. Tenant safety física por FKs `(idEmpresa,id)`, checks y uniques filtrados; el pareo Variante/Presentación→Producto queda para KITS-02 porque Producto V4 no ofrece clave candidata triple y está prohibido modificarlo. Estado: contrato/framework/tests unitarios y preflight UMBRELLA read-only PASS; certificación SQL aislada BLOQUEADA por falta de `CREATE DATABASE`, por lo que UMBRELLA NO fue migrada y KITS-01 NO está cerrado. Producto/Variantes/Presentaciones/ListaPrecios/Roles/Auth/Firebase/OC/PDF/Excel/Reporte OC permanecen congelados e intactos. No declarar el módulo Kits terminado ni avanzar a KITS-02.

- 2026-10-08 #MOKA OC-QA12 alcance congelado: en Nueva OC, Pasos 1/2 permanecen sin modificaciones; Paso 3 conserva búsqueda automática, cards seleccionables, Producto/Servicio y textos ya aprobados; el modal conserva explicación, selector/acciones de curva, modos por sucursal/global, cantidad base, métricas, grid por variante, checks rojos, costo informativo y controles `− / cantidad / +`. ProductosServicios queda fuera de alcance. OC-QA12 sólo puede ajustar la semántica/color de estados, la etiqueta comprensible de compra en unidad base y el Paso 5 (métricas, edición inline y eliminación), sin declarar aprobación PO ni congelamiento integral de OC.

- 2026-10-07 #MOKA OC-QA09-CLEAN: por autorización expresa de Denisse previa al QA manual, el histórico existente de Órdenes de Compra del tenant UMBRELLA fue descartado para iniciar el nuevo flujo OC V5 desde baseline limpio. Limpieza tenant-scoped en transacción `XACT_ABORT`/`TRY-CATCH`: OC `55→0`, detalles `134→0`, destinos `68→0`; recepciones/partidas/series/movimientos/saldos eran 0. ProductosServicios 11, variantes 7, proveedores 4, sucursales 8, curvas 1, siembras 2, usuarios 4 y roles 3 preservados. OC V5/Recepción V2 y constraints intactos; Reporte muestra 0 registros y Nueva OC está lista. Decisión exclusiva de este baseline QA, no regla general productiva. Expediente `docs/compras/OC_QA09_CLEAN_LIMPIEZA_TOTAL_BASELINE_20261007.md`.

- 2026-10-07 #MOKA OC-QA09: modal de captura Nueva OC reconstruido Producto→Sucursal→configuración/resumen/grid, con curva temporal validada sin persistencia y soporte correcto de curvas temporales parciales, modos por sucursal/global vía Swal CheckApp, métricas y estados semánticos, PresentacionCompra/Base directa real, costo sólo informativo y steppers de pedido. Legacy 501 read-only re-auditado (Esteban sin curva; Altacia `24/-1/54/0/29/24`). A–T físico PASS: filtro, Producto/Servicio, multisucursal, OC mixta, modos/curvas, borrador/F5/generación, PDF/Excel y responsive `1440/820/390`; OC QA `OC-000060`, 10 renglones/15 piezas/$10,488, cancelada oficialmente antes del cleanup total posterior. Pasos 1/2 modificados: 0. Estado `LISTO PARA QA MANUAL DENISSE`; no aprobado PO ni FROZEN. Expediente `docs/compras/OC_QA09_CORRECCION_FINAL_PASO3_MODAL_CAPTURA_20261007.md`.

- 2026-10-07 #MOKA OC-QA05R: cierre visual autenticado Legacy read-only ↔ CheckApp PASS en pasos 1–5. Se corrigieron únicamente la compresión/superposición del grid de Configuración a 1440 y el estado inicial marcado de `Solo productos de este proveedor`, conforme a Legacy; sin funcionalidad/schema nuevos. Multisucursal, chips, búsqueda Producto/Servicio, captura individual/todas, variante/PresentaciónCompra, edición/eliminación, guardar/generar e inmutabilidad PASS; OC de QA cancelada por flujo oficial. Responsive físico `1440/820/390` con `innerWidth=clientWidth=bodyScrollWidth`, sin overflow global. Build MVC/node PASS, focal `46/46`, diff check PASS; inventos/diferencias no autorizadas 0. Estado: `LISTO PARA QA MANUAL DENISSE`; no aprobado PO ni FROZEN. Expediente `docs/compras/OC_QA05R_CIERRE_VISUAL_FINAL_20261007.md`.

- 2026-10-07 #MOKA OC-QA05: contrato OC V5/Recepción V2 corregido (3+2 constraints duplicadas retiradas de `Indexes`; manifests nuevos `843193...b8d`/`24f73a...803`, SQL hashes sin cambio), SQL temporal y gates productivos PASS, CHECKAPPERP reconciliado/migrado V5/V2 y UMBRELLA migrada 47 destinos/96 detalles con fingerprint comercial idéntico. Runtime V5/V2 activo y Nueva OC multisucursal implementada. QA API real UMBRELLA PASS con OC mixta, 3 destinos, variante, todas/individual, edición/eliminación, recarga, generar, inmutabilidad, PDF/Excel y cleanup cancelado; hotfix real elimina referencia inexistente a `Sucursales.Codigo`. Focal `444/444`, full `888/889` con único fallo ListaPrecios preexistente/no bloqueante, builds/node/diff/secret scan PASS. Gate final `NO LISTO QA DENISSE`: al reiniciar MVC expiró la sesión local y falta inspección física CheckApp + responsive `1440/820/390`; no se inventaron credenciales/bypass. Expediente `docs/compras/OC_QA05_RECUPERACION_V5_V2_CIERRE_NUEVA_OC_20261007.md`. No aprobado PO, no FROZEN.

- 2026-10-07 #MOKA OC-QA04: `STOP_PO`. CHECKAPPERP migró OC V4→V5 por runner oficial con hash/manifest exactos, historial 1, objetos esenciales presentes y datos negocio 0, pero el gate posterior devuelve `SchemaDrift` por tres `INDEX_MISSING`: el contrato declara las `UNIQUE CONSTRAINT` también como índices ordinarios, mientras el validador excluye `IsUniqueConstraint`; las constraints físicas sí existen. Recepción permanece V1 `SchemaOk/0` y V2 no se ejecutó; su propuesta repite el patrón para dos constraints. UMBRELLA/runtime/UI/Legacy/ListaPrecios/Curvas intactos. Expediente `docs/compras/OC_QA04_STOP_PO_DRIFT_CONTRATO_V5_20261007.md`. No continuar hasta corrección contractual/versionada y resolución PO del V5 ya persistido.

- 2026-10-07 #MOKA OC-QA03S5: hotfix DDL local de OC V5 y Recepción V2 certificado en SQL Server real aislado. `sys.sp_executesql` evita resolución prematura de columnas/objetos nuevos sin romper transacción, rollback, idempotencia ni rechazo partial/drift. MigrationIds/manifests permanecen; hashes SQL nuevos OC `19fbdeb7...d71d` y Recepción `a0d0d9b4...742a`, anteriores SUPERSEDED. Integración temporal PASS con fixture completo, backfill 1 destino/2 detalles y valores intactos; V5/V2 físicos exactos, segundo run no-op, partial/drift detectados y base eliminada. CHECKAPPERP sólo read-only sigue OC V4/Recepción V1, SchemaOk/drift/datos/residuos 0; DDL/DML real 0. UMBRELLA no consultada. Focal 107/107, SQL real 1/1, builds PASS. Dictamen `DDL_V5_V2_SQL_REAL_CERTIFIED`; expediente `docs/compras/OC_QA03S5_HOTFIX_DDL_V5_V2_SQL_REAL_20261007.md`. No reintentar CHECKAPPERP, activar V5/V2, tocar UI/runtime ni continuar QA manual sin revisión PO.

- 2026-10-07 #MOKA OC-QA03S4: `STOP_PO`. CHECKAPPERP inició exacto en OC V4/Recepción V1, drift/datos 0. El runner oficial intentó únicamente OC V4→V5 y SQL Server rechazó el DDL con `Invalid column name 'idSucursal'` porque el batch agrega y referencia estáticamente `OrdenesCompraDetalle.idSucursal`. Rollback íntegro certificado: OC sigue V4 hash `a3895245...937a`, drift 0, historial V5 0, sin objetos parciales ni cambios de datos. Recepción V2 no se ejecutó y sigue V1 hash `c26551d2...fd5f`, drift/datos 0. UMBRELLA no consultada/modificada. Focal 103/103 y builds PASS. Expediente `docs/compras/OC_QA03S4_STOP_PO_EJECUCION_V5_V2_20261007.md`. No corregir/reintentar DDL, ejecutar V2, activar runtime/UI ni QA Denisse sin nueva autorización PO.

- 2026-10-07 #MOKA OC-QA03S3: CHECKAPPERP actualizado exclusivamente por runner oficial OC V2→V3→V4 y certificado en V4 hash `a3895245...937a`, `SchemaOk`/drift 0, gate `COMPATIBLE`, 0 OC/0 detalles y datos de negocio modificados 0. Historial V2→V3 y V3→V4 una vez cada uno; nueva resolución `NO_PENDING_MIGRATIONS`. Un wrapper temporal incompleto fue rechazado `HISTORIAL_INCONSISTENTE` antes de DDL; V3 se revalidó limpio y el provider oficial completo ejecutó V3→V4. Recepción continúa V1 hash `c26551d2...fd5f`, drift/datos 0. Preflight V5 sólo read-only PASS, incompatibilidades/backfill 0 y `ApprovedForExecution=false`; V5/V2 no ejecutados. UMBRELLA no consultada/modificada. Regresión 103/103 y builds PASS; secretos persistidos 0. Dictamen `CHECKAPPERP_V4_CERTIFIED`; expediente `docs/compras/OC_QA03S3_ACTUALIZACION_CHECKAPPERP_V2_V3_V4_20261007.md`. No continuar V5, Recepción V2, UI ni QA manual sin autorización PO.

- 2026-10-07 #MOKA OC-QA03S2R: mecanismo PO de CHECKAPPERP usado previamente por Lista de Precios localizado y reutilizado sólo en memoria; identidad actual exacta `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`, sin secretos nuevos persistidos. CHECKAPPERP: OC V2 hash exacto `0977353...e802`, Recepción V1 hash exacto `c26551...fd5f`, ambos `SchemaOk`/drift 0; 0 OC/detalles/recepciones/partidas/series/movimientos e incompatibilidades de datos 0. Gate global `STOP_PO`: el package OC V5 requiere V4 y quedan pendientes las migraciones oficiales V2→V3 y V3→V4; no se ejecutaron. UMBRELLA preserva `READY` individual certificado en OC-QA03S2. DDL/DML/datos 0. Expediente `docs/compras/OC_QA03S2R_RECUPERACION_CHECKAPPERP_CIERRE_PREFLIGHT_20261007.md`.

- 2026-10-07 #MOKA OC-QA03S2 PREFLIGHT READ-ONLY: global `STOP_PO`. UMBRELLA 163 PASS con OC V4/Recepción V1, hashes exactos, drift 0, 47 OC/96 detalles, backfill 47/96, recepción/series/movimientos/backfill Recepción 0 e incompatibilidades 0. Simulación oficial read-only protegida por `MIGRATION_NOT_AUTO_APPLICABLE`; DDL/DML/datos 0. CHECKAPPERP no verificable: variable QA ausente, sin conexión Firebase al catálogo y credencial configurada sin acceso; no inferir estado ni ejecutar. No activar V5/V2, UI o QA manual. Expediente `docs/compras/OC_QA03S2_PREFLIGHT_REAL_OC_V5_RECEPCION_V2_20261007.md`.

- 2026-10-06 #MOKA OC-QA03S1: contrato coordinado OC V5 + Recepción V2 + Inventario cerrado por decisión PO, sólo diseño/package local. Una OC, múltiples destinos, cada partida en una sucursal; mutabilidad sólo en Borrador e inmutabilidad/retención al generar o recibir. Recepción de una sucursal con FKs tenant-safe a destino y detalle; parciales/múltiples, `OperationKey`, cantidades, series y auditoría preservados. Producto llega a Inventario en la misma sucursal; Servicio no mueve inventario. Orden local OC V4→V5 y luego Recepción V1→V2, ambos `ApprovedForExecution=false`/`AutoApplicable=false`; runtime sigue V4/V1. SQL real, datos, UI y Legacy: 0. Estado: `CONTRATO CERRADO PO / PENDIENTE REVISIÓN PO PRE-EJECUCIÓN`; no QA Denisse, aprobación PO general ni FROZEN. Expediente `docs/compras/OC_QA03S1_CONTRATO_RECEPCION_V2_OC_V5_20261006.md`.
- La entrada OC-QA03S inmediatamente inferior queda `SUPERSEDED` por OC-QA03S1; sus hashes y decisiones pendientes son históricos, no vigentes.

- 2026-10-06 #MOKA OC-QA03S: contrato OC V5 multisucursal diseñado sólo local/no ejecutable. Modelo C: `OrdenesCompraSucursales` declara destinos y `OrdenesCompraDetalle.idSucursal NOT NULL` asigna cada partida con FK tenant-safe `(idEmpresa,idOrdenCompra,idSucursal)`. `OrdenesCompra.idSucursal` histórico se conserva nullable, nunca como sucursal principal ni autoridad V5. Backfill V1–V4 conserva sucursal, cantidades, importes, estados y recepciones. Package `OC-M20261006-V4-V5-MULTISUCURSAL-PARTIDA`, manifest V5 `328f6e4592e2cb4790bffa9d6da3f9613f1e62e69f3bf30b474ad2e03406aaf3`, SQL hash `e8617759e3014b03b98b610409c77bdc64b0a533d02df39a21974d2157e52db6`, `ApprovedForExecution=false`, `AutoApplicable=false`; provider/gate/runtime siguen V4. Recepción V2 coordinada es requisito previo al runtime V5. Focal 14/14 y regresión contractual 73/73 PASS; full 867/868 con único fallo ListaPrecios preexistente/fuera de alcance. Sin UI, DDL real, datos ni Legacy. Estado: `CONTRATO PROPUESTO / PENDIENTE REVISION PO / SIN SQL REAL`; expediente `docs/compras/OC_QA03S_CONTRATO_SCHEMA_V5_MULTISUCURSAL_20261006.md`.

- 2026-10-06 #MOKA OC-QA03: QA manual Denisse RECHAZA OC-QA02; OC-QA01 y OC-QA02 quedan RECHAZADOS/SUPERSEDED y OC-QA03 es el alcance vigente. Auditoría física read-only de Legacy confirmó multiselección real de tiendas, chips sin duplicados, reingreso de opciones al quitar, filtro real de proveedor y captura independiente por tienda; cada renglón persiste `IdTienda`. CheckApp V4 no puede representar esa paridad: `OrdenesCompra.idSucursal` es singular/NOT NULL, `OrdenesCompraDetalle` no tiene sucursal y el request solo admite `IdSucursal`; generar OCs separadas por sucursal queda expresamente revocado. Estado obligatorio: `STOP PO SCHEMA / SIN IMPLEMENTACIÓN PRODUCTIVA / NO LISTO QA DENISSE`. No modificar schema, API, MVC ni Steps 4/5 hasta decisión PO sobre modelo multisucursal por orden y sucursal por partida. Expediente `docs/compras/OC_QA03_STOP_PO_SCHEMA_NUEVA_OC_20261006.md`.

- 2026-10-06 #MOKA OC-QA02: OC-QA01 queda formalmente RECHAZADO y sustituido porque separó el flujo en paneles, ocultó contexto previo y omitió controles Legacy. Regla permanente: `/Activos/OrdenesCompra/Nueva` conserva una sola pantalla continua con cinco etapas visibles (Configuración, Sucursal destino, Producto/Servicio, Captura y Partidas/Guardar); dependencias visibles pero bloqueadas, regreso/edición sin perder datos y cero cards/resúmenes/pasos inventados. Diferencias autorizadas únicamente: Producto+Servicio, OC mixta, Variante/PresentacionCompra, una OC por sucursal, razón social interna resuelta por sucursal y folio personal opcional separado del folio automático. `SHIP` no es un control/estado visible en Legacy: su equivalente operativo es la sucursal destino asignada a la captura/renglón; no inventar un estado SHIP. UMBRELLA certificó Producto+Servicio, variante, borrador, folio personal, F5, generación y cleanup oficial; responsive 1440/820/390 sin overflow. Estado: IMPLEMENTADO / QA TÉCNICA PASS / PENDIENTE QA MANUAL DENISSE; no aprobado PO ni FROZEN. Expediente `docs/compras/OC_QA02_RECONSTRUCCION_ESTRICTA_NUEVA_OC_20261006.md`.

- 2026-10-06 #MOKA OC-QA01: QA manual Denisse de Nueva OC quedó RECHAZADA por paridad operativa insuficiente. `/Activos/OrdenesCompra/Nueva` vuelve a la experiencia Legacy de cinco etapas adaptadas: Configuración, Sucursal destino, Producto/Servicio, Captura equivalente a Tallas y Partidas/Guardar. Se eliminaron como inventos la revisión independiente, la barra/porcentaje de avance y el panel lateral de resumen. CheckApp conserva únicamente las diferencias autorizadas: Producto/Servicio, OC mixta, Variante/PresentacionCompra aplicables, una OC por sucursal, rango de fechas, folio seguro, tenant/permisos/auditoría y patrón V1. Legacy y dominios congelados permanecen intactos. Runtime UMBRELLA: servicio, producto con variante, mixta, borrador, F5, generación y cleanup oficial PASS; producto base sin variante y PresentacionCompra no ejecutables por ausencia de datos reales, sin fabricar fixtures. Responsive 1440/820/390 PASS. Estado: PENDIENTE QA MANUAL DENISSE; no aprobado PO ni FROZEN. Expediente `docs/compras/OC_QA01_PARIDAD_NUEVA_ORDEN_COMPRA_20261006.md`.

- 2026-10-06 #MOKA BL03-PREQA-04 DECISIÓN PO: alcance actual OC + Catálogo + Siembra queda LISTO PARA QA MANUAL DENISSE. Estados OC 4/5 están correctamente mapeados como Parcialmente recibida/Recibida y su certificación E2E queda diferida a la futura UI oficial de Recepción; no son defecto ni bloqueo OC y queda prohibido crear rollback/reversión/fixtures artificiales para QA. El fallo `ListaPreciosMatrixSqlIntegrationTests` es preexistente, fuera de alcance y no bloqueante BL-03; ListaPrecios permanece pausada/congelada e intacta. Legacy sigue estrictamente read-only; Etiquetas/Configuración permanecen C) decisión PO posterior. Ninguna extensión no solicitada puede introducirse para facilitar QA. Revalidación BL-03 369/369 PASS; OC 22/22, Catálogo 13/13, Siembra 13/13, alcance actual 48/48=100%; BL-03 global 69/92=75%. No iniciar OC-CUR-06 ni desarrollo posterior hasta resultado QA PO. Expediente `docs/compras/BL03_PREQA_04_CIERRE_FORMAL_OC_CURVAS_20261006.md`.

- 2026-10-06 #MOKA BL03-PREQA-03: OrdenesCompra V3 agrega `FechaMinima/FechaMaxima` nullable mediante migración oficial idempotente `OC-M20261006-V2-V3-RANGO-FECHAS`; UMBRELLA 163 quedó V3, hash `f301f05fb2928d941d2cd7bf1d312da78629db4002ab1e4ab06225464ab2ffc1`, drift 0 y segunda corrida no-op. OC `OC-000050` persistió ambas fechas tras F5/reapertura y se canceló por cleanup oficial. Responsive autenticado Nueva/Reporte/Catálogo/Siembra `1440/820/390` sin overflow; Catálogo y Siembra 13/13, inventos 0. Estados OC 4/5 no certificados porque Recepción no ofrece rollback oficial y no se fabricaron datos irreversibles. Focal 53/53 y BL03 369/369 PASS; full 850/851 con único fallo ListaPrecios preexistente, sin modificar ese dominio. Estado: NO LISTO QA DENISSE; no OC-CUR-06, Recepción UI, Legacy ni aprobación PO/FROZEN. Expediente `docs/compras/BL03_PREQA_03_CIERRE_OC_CURVAS_20261006.md`.

- 2026-10-06 #MOKA OC-CUR-05R1: cierre oficial de siembra implementado sin schema/migracion mediante la misma transicion de reemplazo (`Estado=3`, `FechaVigenciaFin`, `FechaActualizacion`, `idUsuarioActualizacion`), transaccion serializable, tenant firmado y permiso `05005002` WRITE. UI agrega `Quitar siembra` con confirmacion CheckApp y refresco de DynamicGrid. Runtime UMBRELLA 163 PASS para baseline 0, sembrar, persistencia/F5, reemplazo con una sola vigente, cierre logico, F5 y baseline final 0; responsive `1440/820/390` sin overflow; 0 fixtures/roles/usuarios/hard deletes/residuos y datos legitimos netos 0. Preview Huecos/Copetes runtime queda BLOQUEADO: `api/CurvasSugerencias/Preview` no tiene consumidor MVC ni contexto proxy autenticado; motor no modificado y no se agrega proxy/UI fuera de autorizacion. Regresion focal `364/364`, full `845/846` con unico fallo ListaPrecios preexistente; builds/node/diff/secret scan PASS. Estado: `CIERRE OFICIAL IMPLEMENTADO / QA SIEMBRA PASS / QA OC-CUR-05 NO CERRABLE POR PREVIEW RUNTIME`; no aprobado PO, no FROZEN, OC-CUR-06 no iniciado.

- 2026-10-06 #MOKA OC-CUR-05R QA RUNTIME: login QA autenticado en UMBRELLA 163; ruta separada, permiso `05005002` WRITE, sucursal Sede Central, curva `QA DENISSE`, detalle objetivo y responsive exacto `1440/820/390` PASS, sin overflow. STOP REAL antes de sembrar: el tenant parte con 0 siembras activas y el flujo no ofrece cierre/reversion oficial de la ultima siembra; ejecutar H dejaria datos legitimos imposibles de restaurar sin SQL/hard delete. No se crearon siembras/fixtures ni se modificaron datos, roles o usuarios. H-N, F5, reemplazo y Preview post-siembra quedan NO EJECUTADOS; no declarar QA completa, aprobado PO ni FROZEN. Siguiente paso: definir/autorizar cierre oficial reversible o proporcionar tenant desechable/baseline reversible; OC-CUR-06 NO ejecutado.

- 2026-10-06 #MOKA OC-CUR-05 IMPLEMENTACION LOCAL: Siembra de Curvas queda implementada en MVC con ruta separada `/Proveeduria/Curvas/Siembra`, seleccion de sucursal/curva activa, objetivos producto-variante, confirmacion CheckApp, DynamicGrid de vigentes y permiso granular `05005002` en menu/Roles/MVC/escritura. API operativa y servicio existente endurecido quedan en `inspectorapi`; no schema, migracion, ListaPrecios ni motor Huecos/Copetes modificados. Builds MVC/API PASS, JS PASS, focal Curvas `29/29`, full `845/846` con unico fallo preexistente permitido `ListaPreciosMatrixSqlIntegrationTests`. Estado: `IMPLEMENTADO / QA RUNTIME AUTENTICADA BLOQUEADA POR SESION CHROME NO AUTENTICADA`; no declarar PASS A-N, responsive, aprobado PO ni FROZEN hasta login QA y cleanup verificable.

- 2026-10-06 #MOKA OC-CUR-04R RECUPERACION BL-03: auditoria read-only de MVC/API/contratos confirma OC-03/OC-03R implementado tecnicamente pero pendiente QA PO; REC-01 conserva schema/API/servicio e Inventario V1 sin UI operativa; OC-CUR-04S conserva Catalogo de Curvas completo y requiere QA manual Denisse tablet/mobile, sin correccion tecnica nueva identificada en Catalogo. OC-CUR-05 queda PARCIAL: `CurvasSiembra` y `CurvasScopeService.SembrarAsync` existen, pero no hay endpoint, permiso `05005002`, ruta MVC, menu ni UI. OC-CUR-03 conserva motor Preview read-only de Huecos/Copetes, sin UI ni persistencia desde Preview. Defecto comprobado pendiente: Recepcion puede llevar OC a estados 4/5, mientras `OrdenesCompraController.GetEstadoNombre*` solo mapea 1/2/3 y puede mostrar `Desconocido`. Focal BL-03 `73/73` PASS; suite global `838/839`, unico fallo ajeno en integracion ListaPrecios por datos no nulos; no corregir dentro de BL-03. No se implemento OC-CUR-05, no hubo schema/DDL/datos/puertos ni cambios funcionales. Siguiente desarrollo nuevo recomendado, sujeto a revision/autorizacion PO Denisse: `OC-CUR-05 - Siembra de Curvas`.

- 2026-10-06 #MOKA FREEZE-RECOVERY-01: Lista de Precios queda `PAUSADA / CONGELADA POR DECISION PO` en `LP-QA10R`. QA tecnica Codex realizada; QA manual Denisse INCOMPLETA; no declarar QA Denisse PASS, aprobacion PO final ni FROZEN funcional definitivo. Preservar exactamente el estado actual: no continuar tickets LP, corregir, agregar features, refactorizar, reinterpretar Legacy ni tocar UI/API/schema. La cronologia MVC/API coincide: el frente inmediatamente anterior fue Productos y Servicios; `PS-ACT-01S-R5` quedo `APROBADO PO` y FROZEN como Golden Master SIMPLE/COMPACTO de Categorias, Marcas, Unidades de medida, Colecciones y Etiquetas, aplicable a quick-create, Alta y Edicion. Retomar desde `PS-ACT-01 PARTE 2`, que permanece NO EJECUTADO y requiere ticket/handoff PO especifico. No regresionar Parte 1, `PS-ACT-01S-R5`, Patron CheckApp Catalogos V1, permisos `05001003`..`05001007`, AuthZ/Gate/idEmpresa, DynamicGrid, baja logica/reactivacion ni contratos reales de Colecciones/Etiquetas. BL-03, Ordenes de compra, Recepcion, Curvas, T25, Reporte Lider y Legacy continúan FROZEN.

- REGLA PO PERMANENTE (LP-QA05): cuando Denisse ordene auditar un sistema hermano, el comportamiento encontrado es la referencia. Codex no agrega pasos, complementos ni "mejoras" por iniciativa propia; cualquier desviación requiere autorización PO. En Editar Precios no se muestran Preview, Historial, Calcular precios finales ni Vigencia. El flujo sí conserva precios/descuentos, redondeo, alcance y "Aplicar redondeo a todas" según Legacy, además de los bloques solicitados de Datos adicionales y Promociones hasta donde exista persistencia real autorizada.

- 2026-10-05 #MOKA LP-QA05S3: hotfix V3 certificado y activado. Se reemplazaron precondiciones descriptivas no ejecutables por SQL real, se separó la unicidad activa Producto/Servicio en índices filtrados compatibles y el hash final quedó `0ce8a1e391f89577ce20a0e29f5a048b48109a93951346a395b5618073b794e5`; el hash `086c8e7fe0aced219dda9e3937ac0ddc2299c27b202ec2827c5eeda3916b732d` queda `SUPERSEDED`. CHECKAPPERP y UMBRELLA fueron migradas por `SchemaMigrationRunner`, con drift 0, datos legítimos sin cambios, extensión vacía, segunda corrida no-op y Gate `COMPATIBLE`. `LatestVersion`, versión conocida y package runtime quedan en V3. Persistencia del modal Datos adicionales/Promociones sigue fuera de alcance; no declarar aprobación PO ni FROZEN.

- 2026-10-05 #MOKA LP-QA05: paridad estricta del modal Editar Precios implementada y QA técnica PASS. Se retiraron Preview, Historial, Calcular precios finales y Vigencia; matriz 10 listas y redondeo Legacy certificados; Datos adicionales y Promociones permanecen visibles pero no editables hasta autorización de persistencia. Focales `189/189`, específicos `6/6`, full `787/787`, builds/node/diff/secret scan PASS y responsive `1440/820/390` PASS. Estado exclusivo: `CORRECCIONES UX IMPLEMENTADAS / STOP PO SCHEMA / PENDIENTE AUTORIZACIÓN`; no aprobado PO ni FROZEN.
- 2026-10-05 #MOKA LP-QA05S: contrato no ejecutable diseñado en scope `ProductosServicios` V2→V3 para una extensión comercial por identidad vendible y su historial. `ProductosServicios.Descripcion` sigue canónica; `ListaPreciosPromociones` permanece intacta; SQL/DDL/runtime/QA visual 0. Hash propuesto `5abf54a4648c69304e260be2e2912ac6e8d391b43b977826a26bcc028ae0cb87`; `LatestVersion` oficial continúa V2 y el MigrationId no está aprobado. LP-QA05 sigue `STOP PO SCHEMA`; LP-QA05S queda pendiente revisión PO.
- 2026-10-05 #MOKA LP-QA05S1: PO cerró el contrato ProductosServicios V3. Hash final `086c8e7fe0aced219dda9e3937ac0ddc2299c27b202ec2827c5eeda3916b732d`; package local preparado `PS-M20261005-V2-V3-IDENTIDAD-COMERCIAL` sobre infraestructura oficial, con unicidad activa separada para Producto/Servicio, Variante y PresentacionVenta para no depender de NULL. `LatestVersion`, Gate y package runtime permanecen V2; SQL real CHECKAPPERP/UMBRELLA y runtime del modal siguen prohibidos hasta autorización expresa. Documento `docs/lista-precios/LP_QA05S1_MIGRACION_PRODUCTOSSERVICIOS_V3_20261005.md`.

- 2026-10-02 #MOKA LP-QA02: QA manual PO de LP-QA01 fue RECHAZADA VISUALMENTE; se corrigió únicamente la composición local de filtros ListaPrecios, títulos públicos y responsive `1440/820/390` (`bodyScrollWidth=390`). Focal `179/179`, full `777/777`, Build MVC/node PASS; estado exclusivo `CORRECCIÓN VISUAL IMPLEMENTADA / QA TÉCNICA PASS / PENDIENTE QA MANUAL DENISSE`. No declarar aprobado PO ni FROZEN definitivo; al terminar QA local liberar `5127/5200`.

- 2026-10-02 #MOKA LP-QA01: paridad operativa Legacy implementada para filtros plegables/chips, descuento triestado, sucursales múltiples, fotos OFF, matriz P1/D1..P10/D10, existencia accionable, editor matricial y Excel. Estado exclusivo: `IMPLEMENTADO / QA TÉCNICA PASS / PENDIENTE QA MANUAL PO`; no declarar aprobado/frozen. Documento `docs/lista-precios/LP_QA01_CORRECCION_QA_MANUAL_PO_20261002.md`.

- 2026-10-01 #MOKA LP-20C4 CERRADO: baseline historico Cotizaciones V1/V2 reconciliado con evidencia commit `83a2b21`; `IX_Cotizaciones_Empresa_Cliente` y `FK_CotizacionesPartidas_Cotizaciones` son objetos historicos obligatorios y se preservan en V2 junto con FK tenant-safe. Hashes vigentes: V1 `ae905dfc622135c5858fdf2c551287b38193fe3f92d4ccbe61eec374a1deb9b8`, V2 `5310c00e5991ed0e1c06bc84560a7d94b861b8ab1e310ad395a0303e9426e765`; anteriores superseded. CHECKAPPERP reconciliado oficialmente y UMBRELLA 163 adoptada/migrada: SchemaOk/0, gates COMPATIBLE, 19 cotizaciones/70 partidas y fingerprint preservados, PRE_LP08 NULL, backfill 0, segunda corrida NO_PENDING_MIGRATIONS. Regresion 29/29, 38/38, 9/9, 36/36, 129/129, full 740/740 y builds PASS. Documento `docs/lista-precios/LP_20B_SCHEMA_VERSIONADO_COTIZACIONES_LP08_20260930.md`. Runtime Cotizaciones aun NO integrado; no ejecutar LP-21/LP-22. Archivos protegidos FROZEN.

- 2026-10-01 #MOKA LP-20B CERRADO local: contrato fisico Cotizaciones V1/V2, scope, inventory, manifest y package `COT-M20260930-V1-V2-LP08-SNAPSHOT` implementados en infraestructura oficial. V1 hash `b12ba03b8757a01a3922ca6bc8f75d451233336dc5d96309e4ca10233244aaa7`; V2 hash `e936afda626b83bafbc3c09091f721c94bffaa0957ef96f00fad9c0a38c1c8da`. Seis decisiones PO quedan FROZEN; 19 cotizaciones/70 partidas PRE_LP08 preservables, sin backfill. Focal 32/32, runner 35/35, ListaPrecios 129/129, full 725/725 y builds PASS. SQL/DDL real NO; runtime/UI/tenant resolver/Program.cs sin cambios. Documento `docs/lista-precios/LP_20B_SCHEMA_VERSIONADO_COTIZACIONES_LP08_20260930.md`. No integrar LP-08 ni ejecutar LP-21/LP-22 sin autorizacion PO; archivos protegidos FROZEN.

- 2026-09-30 #MOKA LP-20A contrato Cotizaciones consumidor LP-08: estado `CONTRATO EN REVISION PO / SIN IMPLEMENTACION`. Documento `docs/lista-precios/LP_20A_CONTRATO_COTIZACIONES_CONSUMIDOR_LP08_20260930.md`. Se propone scope oficial `Cotizaciones`, adopcion historica V1 solo tras validar contrato fisico y migracion futura aditiva `COT-M20260930-V1-V2-LP08-SNAPSHOT`; no se ejecuto DDL ni migracion. Precio se resuelve server-side al agregar identidad mediante LP-08 y snapshot firmado/opaco; cantidad usa snapshot persistido; cambio de identidad exige nueva resolucion; 19 cotizaciones/70 partidas actuales quedan `PRE_LP08`, sin backfill inventado ni recalculo. Lista explicita en encabezado + snapshot por partida es recomendacion tecnica. Override de precio, descuento adicional, cambio de lista, clonado y reemplazo del hard delete de borradores permanecen DECISION PO PENDIENTE. Cotizaciones NO es consumidor certificado todavia; LP-20 sigue STOP PO, LP-19 bloqueado y LP-21/LP-22 no ejecutados. Codigo productivo/SQL/DDL/fixtures/datos: 0; FROZEN preservado.

- 2026-09-30 #MOKA LP-20 consumidores reales: `LP-20 = STOP PO / SIN CONSUMIDOR REAL CERTIFICABLE`. Auditoria de codigo y persistencia real UMBRELLA 163 identifico Cotizaciones como unico dominio comercial funcional, con 19 documentos y 70 partidas activas, pero NO certificable para integrar LP-08 sin autorizacion adicional: toma `PrecioPublico` en cliente, permite editar precio/descuento, recalcula en JS/API, rechaza precio `0.00`, solo identifica Producto/Servicio, usa `SqlConnectionFactory` fijo sin resolver/gate ListaPrecios y su persistencia carece de lista, Variante, PresentacionVenta y los 13 campos de snapshot LP-08 auditados. Integracion correcta requiere decision PO sobre schema y tenant; no se ejecuto DDL ni se modifico Cotizaciones. Ventas y Facturacion son placeholders; Pedidos no existe como dominio CheckApp; OC/Recepcion/Inventario no son consumidores de precio de venta. Documento `docs/lista-precios/LP_20_CONSUMIDORES_PRECIOS_20260930.md`. LP-19 permanece BLOQUEADO. Codigo productivo, SQL, schema, fixtures y datos modificados: 0. LP-21/LP-22 NO ejecutados; FROZEN preservado.

- 2026-09-30 #MOKA LP-19D Ventas como contexto: `LP-19 = BLOQUEADO / DEPENDENCIA EXTERNA DOMINIO VENTAS CHECKAPP / SIN IMPLEMENTACION / SIN REGRESION SOBRE LP-01..LP-18`. Auditoria read-only UMBRELLA 163 sobre DatabaseIdentity saneada `DB_A883C3_CHECKLIST`: 162 objetos SQL inspeccionados y ninguna fuente canonica certificable de Ventas, tickets, devoluciones, pedidos o documentos de venta. `/Ventas/Nueva` y `/Ventas/Devoluciones` son placeholders MVC; no existe API, servicio, persistencia ni contrato canonico CheckApp de Ventas. Legacy `fma`, `detnotas` y `detdev` permanece referencia funcional read-only y no puede usarse en runtime. Inventario/OC/Recepcion no sustituyen Ventas. LP-19 es consumidor y solo puede reabrirse cuando el dominio Ventas certificado exponga tenant, identidades, sucursal, fecha, cantidad, devoluciones, permisos y API/servicio. Documento `docs/lista-precios/LP_19_VENTAS_COMO_CONTEXTO_20260930.md`. LP-01..LP-18 permanecen CERRADOS/FROZEN. LP-20 NO ejecutado. Codigo productivo, SQL, DDL, schema y fixtures: 0; `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Auth, Inventario, ProductosServicios, Legacy y placeholders Ventas sin cambios.

- 2026-09-30 #MOKA LP-15R2 Copiar Lista CERRADO: se corrigio exclusivamente `ListaPreciosService.PrepareCopyAsync`, que confundia destino canonico `1..10` con fila activa previa en `ListaPreciosListas`; el destino vacio ahora usa la semantica LP-08/LP-14 y se materializa transaccionalmente por `EnsureListaAsync`. UMBRELLA 163 PASS con Producto/Servicio/Variante/PresentacionVenta, precio `0.00`, preview sin persistencia, confirmacion, MERGE crear/omitir, SOBRESCRIBIR actualizar/omitir/reactivar, historial `COPIA_LISTA`, correlacion, rollback y cross-tenant. Responsive `1440/820/390` y smoke LP-09..14 PASS. Cleanup UI oficial: 8 fixtures `Activo 1 -> 0`, Lista 8 activos `0`, Lista 9 activos `0`, residuos/datos legitimos/hard delete `0`; historial append-only preservado. Focal `94/94`, full suite `660/660`, builds/node/diff/secret scan PASS. Documento `docs/lista-precios/LP_15_COPIAR_LISTA_20260930.md`. Dictamen: `LP-15 = CERRADO / COPIAR LISTA CERTIFICADO / MERGE + SOBRESCRIBIR CERTIFICADOS / QA RUNTIME AUTENTICADA PASS / LISTO HANDOFF LP-16`. LP-16 NO ejecutado. `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Schema, Auth, Inventario, ProductosServicios y Legacy permanecen FROZEN/sin cambios.

- 2026-09-30 #MOKA LP-14R2 Ajuste masivo de precios CERRADO: hotfix acotado registra reactivacion `Activo 0 -> 1` con operacion `REACTIVACION`, origen `MASIVO` y correlacion comun cuando no cambia ningun valor comercial; evita duplicados si existe cambio comercial o no-op activo y preserva `INDIVIDUAL`. QA autenticada UMBRELLA 163 PASS con Producto/Servicio, precio exacto `0.00`, preview `2/0`, ejecucion unica, historial, F5, regresiones LP-09..13 y responsive `1440/820/390`. Cleanup autorizado por PO mediante baja logica oficial: ambos fixtures `1 -> 0`, historial append-only, configuraciones activas `0`, residuos `0`, datos legitimos/usuarios/roles modificados `0`. Focal `75/75`, full suite `640/640`, builds/node/diff/secret scan PASS. Dictamen: `LP-14 = CERRADO / AJUSTE MASIVO CERTIFICADO / HISTORIAL MASIVO CERTIFICADO / QA RUNTIME AUTENTICADA PASS / LISTO HANDOFF LP-15`. LP-15 NO ejecutado. `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Auth, Schema, ProductosServicios, Inventario y Legacy permanecen FROZEN/sin cambios.

- 2026-09-30 #MOKA LP-13R Existencias y movimientos integrados CERRADO: QA visual autenticada UMBRELLA 163 PASS en `/ListaPrecios/Index`; 10 identidades, 9 inventariables con existencia real `0`, servicio `N/A` sin accion, detalle de producto/variante/presentacion con estado vacio correcto y 5 sucursales reales. Filtros runtime PASS (`con=0`, `sin=9`, cantidad `<1=9`, sucursal aislada `10`, limpiar `10`), F5 conserva sesion/empresa y responsive exacto `1440/820/390` PASS (`innerWidth=390`, `clientWidth=390`, `bodyScrollWidth=390`, modales `378` sin overflow). Smoke LP-09/10/11/12 PASS. Regresion: focal `89/89`, full suite `619/619`, builds/node/diff/secret scan PASS. Sin SQL/DDL/fixtures ni datos legitimos modificados; codigo productivo LP-13R: 0 archivos. Dictamen: `LP-13 = CERRADO / EXISTENCIAS Y MOVIMIENTOS INTEGRADOS CERTIFICADOS / QA VISUAL AUTENTICADA PASS / LISTO HANDOFF LP-14`. LP-14 es el siguiente ticket y NO fue ejecutado. `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Auth, Schema, ProductosServicios y Legacy permanecen FROZEN/sin cambios.

- 2026-09-30 #MOKA LP-13 Existencias y movimientos integrados: implementacion y QA API real UMBRELLA 163 PASS; cierre BLOQUEADO solo por QA visual autenticada `1440/820/390` tras expirar la sesion Chrome. Documento `inspector/docs/lista-precios/LP_13_EXISTENCIAS_MOVIMIENTOS_INTEGRADOS_20260930.md`. Fuente unica Inventory V1: 10 identidades, 5 sucursales, 9 inventariables con existencia real 0, servicio N/A, movimientos reales 0; filtros/backend/detalle/cross-tenant 403 PASS. Focal 89/89, full suite 619/619, builds/node/diff PASS. Sin SQL/DDL/fixtures/datos modificados; permisos existentes `05001008`; `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js` y CSS LP-11R2 FROZEN sin cambios. LP-14 NO ejecutado.

- 2026-09-30 #MOKA LP-12 DynamicGrid operativo ampliado ListaPrecios CERRADO: documento `inspector/docs/lista-precios/LP_12_DYNAMICGRID_OPERATIVO_AMPLIADO_20260930.md`. Grid unico CheckApp expone Foto, identidad, codigo, tipo, categoria, marca, identidad vendible, lista, Precio Lista, Descuento, Precio final, origen, estatus y Editar LP-09; cards usan `nombre` y nunca URL tecnica como titulo. QA autenticada UMBRELLA 163 PASS con 10 registros, Producto/Servicio/Variante/PresentacionVenta, Columnas, sorting, paginacion, busqueda interna, toolbar, Excel fisico, F5, filtros/re-render LP-10 y responsive `1440/820/390` (`bodyScrollWidth=390`). Regresion `62/62`, full suite `613/613`, builds/node/diff/secret scan PASS. Existencias LP-13, masivos LP-14/15/16, Excel ampliado LP-17, historico LP-18, ventas LP-19 y sugerencias LP-21 NO adelantados. `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js` y CSS LP-11R2 permanecen FROZEN sin cambios. LP-13 es siguiente ticket y NO fue ejecutado.

- 2026-09-30 #MOKA LP-09R Edicion individual operativa ListaPrecios CERRADO: documento `inspector/docs/lista-precios/LP_09_EDICION_INDIVIDUAL_OPERATIVA_20260930.md`. QA visual autenticada UMBRELLA 163 PASS en `/ListaPrecios/Index`: login normal, empresa `UMBRELLA`, 10 registros, listas 1..10, modal Producto/Servicio/Variante/PresentacionVenta, preview sin persistencia, GuardarPrecio, Precio Lista `0.00` sin fallback, historial `INDIVIDUAL`, baja logica y fallback posterior. Cleanup UI PASS: configurados activos `1 -> 0`, datos legitimos/usuarios/roles modificados `0`, SQL/DDL `NO`, credencial persistida `NO`. Responsive PASS `1366/1440/820/390`. Regresion PASS: `node --check`, pruebas focales `48/48`, full suite `599/599`, build API/MVC PASS, diff check PASS, secret scan acotado PASS. Dictamen: `LP-09 = CERRADO / EDICION INDIVIDUAL OPERATIVA CERTIFICADA / QA VISUAL AUTENTICADA PASS / LISTO HANDOFF LP-10`. NO ejecutar LP-10 sin revision PO. `Utilerias.js`, `_Layout.cshtml` y `checkapp-ui.js` permanecen FROZEN sin diff.

- 2026-09-30 #MOKA LP-08C consolidacion documental pre-handoff LP-09: LP-08 queda CERRADO con dictamen `MOTOR COMERCIAL V2 CERTIFICADO / PASS TECNICO SQL REAL / LISTO HANDOFF LP-09`. Documento actualizado `inspector/docs/lista-precios/LP_08_API_MOTOR_V2_ADMINISTRACION_COMERCIAL_20260930.md`: CheckAppErp laboratorio tecnico V2 `SchemaOk/0`, Gate `COMPATIBLE`, sin residuos; UMBRELLA 163 tenant funcional real por Firebase/tenant resolver normal, DatabaseIdentity `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`, V2 hash `e7a388ec985a19fb2b3beb73e8c2cf28d5dda17d3f3bb2f0363683c166092882`, producto/servicio/variante/PresentacionVenta, precio 0, fallback, descuento, redondeo, vigencia, preview, guardar, historial, baja logica y cross-tenant fail-closed PASS; cleanup PASS; regresion `37/37` y `598/598`, builds/diff/secret scan PASS. LP-09 es el siguiente ticket (`EDICION INDIVIDUAL OPERATIVA`) y NO fue ejecutado. `checklist/wwwroot/js/Utilerias.js` y `checklist/Views/Shared/_Layout.cshtml` permanecen FROZEN / PROHIBIDO SIN AUTORIZACION PO; preservar ademas todos los FROZEN existentes.

- 2026-09-29 #MOKA LP-07R4 Lista de Precios hotfix migracion V1->V2 / SQL REAL CHECKAPPERP CERTIFICADO: documento `inspector/docs/lista-precios/LP_07_SCHEMA_VERSIONADO_COMERCIAL_20260929.md`. Defecto LP-07R3 corregido en package `LP-M20260929-V1-V2-COMERCIAL` con SQL dinamico para constraints/indices/FKs dependientes, sin modificar runner ni contrato V2. CheckAppErp `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA` queda V2 hash `e7a388ec985a19fb2b3beb73e8c2cf28d5dda17d3f3bb2f0363683c166092882`, drift `SchemaOk/0`, Gate `COMPATIBLE`, segunda corrida `NO_PENDING_MIGRATIONS`, fixtures reversibles PASS y cleanup 0. UMBRELLA 163 no migrado; no LP-08; sin secretos persistidos.

- 2026-09-29 #MOKA LP-BACKLOG-R1 Lista de Precios backlog corregido post LP-05R7: documentos `inspector/docs/lista-precios/LP_BACKLOG_CORREGIDO_POST_R7_20260929.md` y `inspector/docs/lista-precios/LP_DECISIONES_PO_POST_R7_20260929.md`. ListaPrecios evoluciona a CONSOLA OPERATIVA; descuentos, redondeos y promociones son obligatorios; LP-05 queda como base/fachada read-only y NO como modulo completo. No ejecutar LP-06 sin revision PO.

- 2026-09-29 #MOKA LP-06 Lista de Precios contrato funcional extendido comercial ejecutado / LISTO REVISION PO: documento `inspector/docs/lista-precios/LP_06_CONTRATO_FUNCIONAL_EXTENDIDO_COMERCIAL_20260929.md`. Cierra contrato canonico de precio base/original, Precio Lista, descuento, precio final, fuente de verdad, NULL/fila ausente, `0.00`, fallback, vigencia, redondeo y consumidores/snapshot. Legacy Raramuri/sazapi auditado read-only; redondeo Legacy identificado como Sin redondeo, A 4/9 y Solo a 9, aplicado despues del descuento, con clamp a precio base y modo no persistido. Promociones 2x1/3x2/descuento segundo/monedero quedan obligatorias como dominio, con decisiones PO pendientes para semantica transaccional, acumulabilidad, prioridad y alcance monedero. LP-07 NO ejecutado; sin schema/API/UI/BD/DDL/Legacy.

- 2026-09-29 #MOKA LP-06R cierre documental decisiones PO incorporado: documentos `inspector/docs/lista-precios/LP_06_CONTRATO_FUNCIONAL_EXTENDIDO_COMERCIAL_20260929.md` y `inspector/docs/lista-precios/LP_DECISIONES_PO_POST_R7_20260929.md`. PO cierra regla base 2x1 = compras 2 productos participantes y pagas 1; 3x2 = compras 3 productos participantes y el menor precio queda gratis; descuento segundo = porcentaje configurable por usuario, rango 0..100. Descuentos <0 o >100 se rechazan, no clamp. Monedero queda PENDIENTE DEFINICION FUNCIONAL; no schema/motor/UI operativa ni algoritmo. Promociones no sobrescriben Precio Lista. LP-07 NO ejecutado; sin codigo/BD/DDL/API/UI/Legacy.

- 2026-09-28 #MOKA LP-05 Lista de Precios pantalla base implementada / PENDIENTE QA FINAL: documento `inspector/docs/lista-precios/LP_05_PANTALLA_BASE_LISTA_PRECIOS_20260928.md`. `/ListaPrecios/Index` reemplaza placeholder con Patron CheckApp y Golden Master `/ProductosServicios/Index`: hero, summary, filtros, DynamicGrid, Columnas, Exportar Excel, paginacion y estados. Filtros: busqueda, Lista 1..10 default 1, tipo, categoria, marca, estatus. MVC proxy read-only `/ListaPrecios/ObtenerCombos` y `/ListaPrecios/Consultar` firmado server-side; requiere `05001008`, `05001009` no requerido para consulta. Sin edicion masiva, sin LP-06/LP-07, sin consumidores, sin DDL/schema, sin Auth/Login/Firebase/Session/Cookies/Claims/Program.cs, sin Legacy, sin tocar ProductosServicios modal.

- 2026-09-28 #MOKA LP-04R3 Lista de Precios Roles/Permisos certificado final / LISTO QA PO: documento actualizado `inspector/docs/lista-precios/LP_04_ROLES_PERMISOS_MENU_20260928.md`. Corrige LP-04R2: CheckAppErp es base QA tecnica para schema/gate/drift, no fuente de Usuarios/Roles/Permisos. Fuente real AuthZ: `db_a883c3_checklist` (`dbo.Usuarios`, `dbo.Roles`, `Roles.Permisos`, `Usuarios.idRol -> Roles.id`). Mecanismo QA historico reutilizado con fixtures SQL temporales `MOKA-LP04R3-*`, cleanup 0. NOACCESS, PARENTONLY, READONLY, WRITE y ADMINONLY certificados; `api/ListaPrecios` exige `05001008` READ antes de `05001009` WRITE para Guardar/Baja, de modo que admin sin access no salta navegacion/acceso. CheckAppErp `ListaPrecios` V1 `SchemaOk/0`, Gate `COMPATIBLE`. Suite 575/575 PASS, builds MVC/API PASS, node/diff PASS. Sin Firebase/Login/Auth/session/Program.cs/DDL/menu/Legacy/LP-05.

- 2026-09-28 #MOKA LP-04 Lista de Precios Roles/Permisos/Menu CERRADO / LISTO QA PO: documento `inspector/docs/lista-precios/LP_04_ROLES_PERMISOS_MENU_20260928.md`. Codigos oficiales agregados bajo `Proveeduria > Productos y Servicios`: `05001008` Lista de Precios acceso solo y `05001009` Administrar precios acceso+escritura. Padres no conceden hijos; roles existentes no reciben permisos automaticamente; SuperAdmin se resuelve por fusion aditiva oficial sin editar JSON. Menu apunta a `/ListaPrecios/Index`, ruta protegida y placeholder tecnico sin UI funcional LP-05. API `api/ListaPrecios` usa `05001008` para lectura/resolver y `05001009` WRITE para guardar/baja. No DDL, no schema, no login/Auth flow, no Legacy, no consumidores, no backlog ni LP-05.

- 2026-09-28 #MOKA LP-03 Lista de Precios cerrado / PASS TECNICO API + SQL REAL CHECKAPPERP: documento `inspector/docs/lista-precios/LP_03_API_MOTOR_RESOLUCION_PRECIOS_20260928.md`. API `api/ListaPrecios` y motor V1 implementados en backend; MVC no fue modificado. Reglas: producto/servicio/variante/PresentacionVenta, fallback server-side, precio `0.00` valido, tenant fail-closed, validacion exacta Variante->Producto y PresentacionVenta->Producto. SQL real CheckAppErp PASS con `SchemaOk/0`, Gate `COMPATIBLE`, fixtures reversibles y cleanup 0. No UI, no menu, no permisos/Auth nuevos, no consumidores, no Legacy, no backlog ni LP-04 sin autorizacion PO.

- 2026-09-28 #MOKA LP-02 Lista de Precios implementacion tecnica local completa / QA SQL REAL BLOQUEADO: documento `inspector/docs/lista-precios/LP_02_SCHEMA_V1_VERSIONADO_GATE_20260928.md`. Scope API `ListaPrecios` V1 hash `d4f0bbdc05f56c96026d6364f9c333799ccb0ddc9acdf8993fe040b92b48ce7e`; tablas `ListaPreciosListas` y `ListaPreciosDetalle`; versionado/gate en API. Decision PO: `Precio Lista = 0.00` es valido y no fallback; NULL/fila inexistente es no configurado. MVC no fue modificado: sin UI, sin menu, sin permisos, sin Auth y sin consumidores. Tests contrato LP PASS 8/8. SQL real CheckAppErp no ejecutado por falta de `MOKA_CHECKAPPERP_QA_CONNECTION`.

- 2026-09-25 #MOKA Patron CheckApp Catalogos V1 formalizado / APROBADO PO: documento `inspector/docs/pattern/PATRON_CHECKAPP_CATALOGOS_V1_20260925.md`. Golden Master SIMPLE/COMPACTO: PS-ACT-01S-R5 sobre Categorias, Marcas, Unidades de medida, Colecciones y Etiquetas, aplicable a quick-create, Alta y Edicion. El Patron de Catalogos NO define ancho unico universal: clasificar cada nuevo catalogo como SIMPLE/COMPACTO o AMPLIADO segun formulario real; altura por contenido, sin espacios vacios artificiales; TinyMCE solo si el contrato requiere descripcion enriquecida; Etiqueta solo Nombre. Sucursales es ejemplo conceptual ampliado, NO Golden Master ampliado ni implementacion autorizada. No migrar otros catalogos todavia. BL-03/OC/Recepcion/Curvas/T25/Reporte Lider/Legacy/Parte 2 permanecen FROZEN.

- 2026-09-24 #MOKA PS-ACT-01 PARTE 1 Catalogos ProductosServicios: documento `inspector/docs/productos-servicios/PS_ACT_01_PARTE1_CATALOGOS_COLECCIONES_ETIQUETAS_20260924.md`. Catalogos vigentes bajo Proveeduria > Productos y Servicios > Catalogos: Categorias `05001003`, Marcas `05001004`, Unidades de medida `05001005`, Colecciones `05001006`, Etiquetas `05001007`. Colecciones usa `ProductosServiciosColecciones` y `ProductosServicios.idColeccion`; Etiquetas usa `ProductosServiciosTags` + `ProductosServiciosProductoTags` many-to-many. Padres no conceden hijos; SuperAdmin sigue aditivo/protegido. BL-03/OC/Recepcion/Curvas/T25/Legacy permanecen FROZEN.

- 2026-09-23 #MOKA BL-03 FASE D OC-CUR-04 implementado tecnico / SQL REAL PASS / BLOQUEADO QA VISUAL AUTENTICADA LOCAL: documento `inspector/docs/compras/BL03_FASE_D_OC_CUR_04_CATALOGO_CURVAS_PATRON_CHECKAPP_20260923.md`. Catalogo de Curvas en `/Proveeduria/Curvas/Catalogo` con DynamicGrid oficial, menu Proveeduria > Curvas > Catalogo, permisos `05005000` agrupador y `05005001` Catalogo Acceso+Escritura, SuperAdmin aditivo protegido, alta/edicion/baja/reactivacion, detalle ProductoServicio + Variante nullable + CantidadBaseObjetivo, servicios excluidos/rechazados, Gate `Curvas` y multitenant. SQL real CheckAppErp PASS: Curvas V1 hash vigente, drift `SchemaOk/0`, Gate `COMPATIBLE`, CRUD fixtures reversibles y cleanup 0. Suite/build/node PASS. No se declara LISTO QA PO porque localhost redirige a Login y no hubo sesion autenticada local para desktop/tablet/mobile ni RolesPermisos runtime. No Siembra UI, no Huecos UI, no Nueva OC, no Legacy; T25 y reporte lider FROZEN.

- 2026-09-23 #MOKA BL-03 FASE C OC-CUR-03 cerrado / PASS TECNICO SQL REAL CHECKAPPERP: documento `inspector/docs/compras/BL03_FASE_C_OC_CUR_03_MOTOR_HUECOS_COPETES_SUGERENCIAS_20260923.md`. Motor backend read-only de sugerencias implementado: `CurvaObjetivo + Existencia Inventario V1 + Transito OC/Recepcion = Cobertura`; `Hueco=max(CurvaObjetivo-Cobertura,0)`; `Copete=max(Cobertura-CurvaObjetivo,0)`. Estados `SIN_CURVA/HUECO/COPETE/COMPLETA`; modos `Manual/Pedido inicial/Rellenar curva/No pedir`; servicios rechazados; producto con/sin variante; multisucursal sin mezcla; cross-tenant fail closed; preview no persiste snapshot. `PresentacionCompra` cerrada redondea hacia arriba y libre conserva cantidad exacta. SQL real CheckAppErp `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`: Curvas V1 hash vigente, State/History/Attempts, drift `SchemaOk/0`, Gate `COMPATIBLE`, fixtures reversibles y cleanup 0. Sin UI final, sin generar OCs hijas, sin mover inventario, sin Legacy, sin OC-CUR-04; T25 y reporte lider FROZEN.

- 2026-09-23 #MOKA BL-03 FASE C OC-CUR-02 cerrado / PASS TECNICO SQL REAL CHECKAPPERP: documento `inspector/docs/compras/BL03_FASE_C_OC_CUR_02_SCHEMA_VERSIONADO_CURVAS_SIEMBRA_20260923.md`. API/schema agrega scope `Curvas` V1 hash `85167e40a617c4535514563c03cfd3c49ec5c0f915f122b0d0c533779e88d4f5` con `CurvasCatalogo`, `CurvasDetalle`, `CurvasSiembra`, `CurvasOperacionesCompra`, `CurvasOperacionOrdenesCompra`, `CurvasSugerenciasSnapshot`; `OrdenesCompra` vigente V2 hash `0977353cc806ec35d21c95c4149e16cdf41b3480d52b929b13ec82185957e802` agrega `OrdenesCompraPresentacionesCompra.PermiteCantidadBase`. SQL real CheckAppErp saneado `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`: State/History/Attempts presentes, segunda corrida idempotente, drift `SchemaOk/0`, Gate `COMPATIBLE`, fixtures reversibles, cross-tenant fail closed, OperationKey y cleanup 0. Redondeo PO resuelto: presentacion cerrada redondea sugerencia hacia arriba, presentacion libre conserva cantidad exacta, usuario decide `CantidadFinal`. Sin UI, sin OC-CUR-03, sin Legacy, sin PresentacionVenta, sin permisos navegables definitivos; T25 y reporte lider FROZEN.
- 2026-09-23 #MOKA BL-03 FASE C OC-CUR-01 cerrado / PASS PM-PO: documento `inspector/docs/compras/BL03_FASE_C_OC_CUR_01_CONTRATO_FUNCIONAL_CURVAS_CHECKAPP_20260923.md`. Decisiones PO aprobadas permanentes: Curvas CheckApp SI multisucursal mediante operacion agrupadora que genera OCs independientes por sucursal; Catalogo de Curvas + Siembra SI; Curvas son sugerencias y usuario conserva CantidadFinal; Servicios permanecen en OC mixta pero fuera de Curvas V1; modos vigentes Manual/Pedido inicial/Rellenar curva/No pedir. Curvas trabaja en unidad base por ProductoServicio + Variante/combinacion nullable, no por talla; PresentacionCompra no es dimension de Curva; OC no mueve inventario, Recepcion confirmada mueve Inventario V1; T25 y reporte lider FROZEN. Al cierre de OC-CUR-01, OC-CUR-02/03 no estaban iniciados.
- 2026-09-21 #MOKA BL-03 FASE B OC-03R / PASS TECNICO PENDIENTE QA PO: documento `inspector/docs/compras/BL03_FASE_B_OC03R_QA_PO_PATRON_CHECKAPP_20260921.md`. Reglas permanentes: pantallas complejas usan `/ProductosServicios/Index` como Golden Master real; tablas operativas desktop priorizan controles/acciones y la descripcion no puede forzar scroll horizontal obligatorio; el scroll horizontal se conserva como fallback; HTML nunca se muestra crudo; copy tecnico no pertenece a UI; `Guardar borrador` y `Generar orden` deben distinguir borrador vs emision; `PresentacionCompra` y `PresentacionVenta` son contratos independientes; LISTO QA PO requiere navegador autenticado real + comparacion visual contra Golden Master. OC-03R no ejecuta OC-04, Recepcion UI, Legacy, T25 ni reporte lider.
- 2026-09-21 #MOKA BL-03 SEC-01R incidente menu SuperAdmin restaurado / PASS TECNICO: documento `inspector/docs/compras/BL03_SEC01R_INCIDENTE_RESTAURACION_MENU_SUPERADMIN_20260921.md`. Causa: SEC-01R sustituyo el menu global SuperAdmin por `OfficialSuperAdminPermissions()` parcial de Proveeduria. Regla permanente: las extensiones de permisos/menu para SuperAdmin son estrictamente ADITIVAS; ningun resolver parcial de modulo puede sustituir el menu global ni eliminar opciones preexistentes; toda modificacion de permisos exige snapshot BEFORE/AFTER y prueba automatica de no perdida del menu completo. Fix: fusionar en memoria permisos oficiales de Proveeduria sobre `Roles.Permisos` real completo, sin modificar JSON ni quitar proteccion. Runtime: Checklists, Inspecciones, Ventas, Facturacion, Cotizaciones, Clientes, Activos, Proveeduria, Reportes y Ajustes restaurados; OC Nueva/Reporte visibles; Recepcion permisos ALLOW sin links UI.
- 2026-09-21 #MOKA BL-03 SEC-01R SuperAdmin corregido / PASS TECNICO: documento `inspector/docs/compras/BL03_REAPERTURA_SEC01R_ROLES_PERMISOS_OC_RECEPCION_20260921.md`. SuperAdmin es protegido/no editable y no debe requerir switches manuales del PO. Las nuevas opciones registradas oficialmente deben resolverse automaticamente mediante el mecanismo oficial (`ProveeduriaMenuBuilder.OfficialSuperAdminPermissions` / resolver oficial API). Denisse QA SuperAdmin resuelve `05003000/05003001/05003002/05004000/05004001/05004002` con `ALLOW`; escritura `05003001` y `05004001` con `ALLOW`; `Roles.Permisos` no se modifico. Menu SuperAdmin muestra ProductosServicios, Proveedores y Ordenes de compra > Nueva/Reporte; Recepcion tiene permiso efectivo, pero NO links hasta UI funcional. Roles normales siguen sin herencia de padre a hijos. OC-03 intacto.
- 2026-09-21 #MOKA BL-03 FASE B OC-03 cerrado / PASS TECNICO: documento `inspector/docs/compras/BL03_FASE_B_OC03_NUEVA_OC_PATRON_CHECKAPP_20260921.md`. Nueva OC existente `/Activos/OrdenesCompra/Nueva` conserva wizard 4 pasos y queda conectada a OC V1: productos, servicios, variantes, `OrdenesCompraPresentacionesCompra`, cantidad compra/base, factor snapshot, costo y OC mixta. API recalcula/valida snapshots server-side; crear/generar OC no mueve `InventarioSaldos`, `InventarioMovimientos` ni `InventarioSeries`. No usar `PresentacionesVenta`, `ProductosServiciosExistencias` ni `ProductosServiciosMovimientosInventario` como fuente operativa. No Recepcion UI, no Legacy, T25 y reporte lider FROZEN.
- 2026-09-21 #MOKA BL-03 FASE A REC-01 cerrado / PASS TECNICO: documento `inspector/docs/compras/BL03_FASE_A_REC01_MODELO_SCHEMA_RECEPCION_20260921.md`. Scope `Recepcion` V1 creado/certificado con hash `c26551d2eb625dda1138a2b5aad2ad83a3b074ea026082feb7714c97c229fd5f`; tablas `RecepcionFolios`, `Recepciones`, `RecepcionPartidas`, `RecepcionSeries`; API tecnica `api/Recepcion`; servicio `RecepcionScopeService`. SQL real tenant `163`: BEFORE/AFTER preserva OC=43, partidas=88, ProductosServicios=8, proveedores=3, sucursales=5; drift `SchemaOk` items 0; gate compatible; QA reversible: recepcion parcial + retry idempotente + segunda recepcion + servicio + variante + series + Inventario V1 con 3 movimientos y 2 saldos; cleanup PASS. No usar `ProductosServiciosExistencias` ni `ProductosServiciosMovimientosInventario` como fuente de verdad. No UI final, no Legacy, T25 y reporte lider FROZEN.
- 2026-09-21 #MOKA BL-03 FASE A INV-02 cerrado / PASS TECNICO: documento `inspector/docs/compras/BL03_FASE_A_INV02_LIMPIEZA_HISTORICO_INVENTARIO_20260921.md`. Decision PO aplicada: eliminar 10 unidades historicas de `Aceite Motor Sintetico`, sin `UNKNOWN`, sin sucursal ficticia y sin movimientos inventados. SQL real tenant `163`: `ProductosServiciosExistencias` 1 -> 0, `ProductosServiciosMovimientosInventario` 0 -> 0, segunda ejecucion 0, maestros/OC/partidas preservados. `ProductosServiciosController` ya no referencia tablas legacy de inventario; lee stock desde `InventarioSaldos`, movimientos desde `InventarioMovimientos`, bloquea endpoints legacy de movimiento por falta de sucursal/origen/idempotencia y no recrea existencias legacy al guardar. INV-01 queda desbloqueado y `CERRADO / PASS TECNICO`; Inventario V1 es fuente operativa. REC-01 no ejecutado; T25 y REPORTE LIDER siguen FROZEN.
- 2026-09-21 #MOKA BL-03 FASE A ARQ-01 cerrado como recomendacion tecnica, no decision PO: documento `inspector/docs/compras/BL03_FASE_A_ARQ01_INVENTARIO_VARIANTE_SUCURSAL_20260921.md`. Auditoria SQL real read-only: ProductosServicios=8, Existencias=1 por `idEmpresa+idProductoServicio`, MovimientosInventario=0, Variantes=4, PresentacionesVenta=57, Sucursales=136, OrdenesCompra=43, OrdenesCompraDetalle=88. Brecha confirmada: existencia/movimiento actual no tiene SucursalId ni VarianteId. `RECOMENDACION_ARQ01`: scope `Inventario` separado con ledger + saldo materializado por `idEmpresa+SucursalId+ProductoServicioId+VarianteId nullable`, cantidades en unidad base y PresentacionCompra como snapshot. `REQUIERE_DECISION_PO_INVENTARIO_VARIANTE_SUCURSAL` sigue pendiente de PO; no DDL, no migraciones, no UI, no Legacy, no OC-02/REC-01; T25 y REPORTE LIDER siguen FROZEN.
- 2026-09-21 #MOKA BL-03 FASE A SEC-01 cerrado: documento `inspector/docs/compras/BL03_FASE_A_SEC01_PERMISOS_CODIGOS_OC_RECEPCION_20260921.md`. Codigos finales: `05003000` Ordenes de compra agrupador solo Acceso, `05003001` Nueva OC Acceso+Escritura, `05003002` Reporte OC Acceso+Escritura para acciones mutables; `05004000` Recepcion agrupador solo Acceso, `05004001` Nueva Recepcion Acceso+Escritura, `05004002` Reporte Recepcion Acceso+Escritura futura. Preflight SQL real read-only: 124 roles, codigos nuevos en 0 roles/0 empresas; sin colisiones persistidas. Padres NO conceden hijos. Menu, RolesPermisos, MVC y API OC usan permiso funcional especifico. Sin DDL, sin Legacy, sin normalizacion masiva, sin ARQ-01/OC-02/REC-01; T25 y REPORTE LIDER siguen FROZEN.
- 2026-09-21 #MOKA BL-03 FASE A OC-01 cerrado como contrato funcional canonico: documento `inspector/docs/compras/BL03_FASE_A_OC01_CONTRATO_FUNCIONAL_OC_RECEPCION_20260921.md`. Decisiones PO congeladas: `PresentacionCompra` separada de `PresentacionVenta` = APROBADA (Opcion C); Recepcion independiente dentro de Proveeduria = APROBADA; OC admite Producto + Servicio + Mixta + Variantes; Series vigentes solo en Recepcion para producto/variante con control serial; Recepcion parcial = SI; sobre-recepcion = NO por ahora; crear/generar OC no mueve inventario; confirmar recepcion de producto inventariable si mueve inventario. `REQUIERE_DECISION_PO_INVENTARIO_VARIANTE_SUCURSAL` queda pendiente tecnico para ARQ-01. No implementar UI/API/DDL, no modificar Legacy, no inventar codigos de permisos, no ejecutar SEC-01/ARQ-01/OC-02/REC-01 desde OC-01.
- 2026-09-21 #MOKA reauditoria OC/Recepcion/Permisos: documento `inspector/docs/compras/MOKA_REAUDITORIA_INTEGRAL_OC_RECEPCION_PERMISOS_20260921.md`. Hechos PO vigentes: OC productos=SI, servicios=SI, mixta=SI, variantes=SI cuando existan, series en Recepcion=SI cuando aplique, recepcion parcial=SI, sobrerrecepcion=NO por ahora, crear OC no aumenta inventario, confirmar recepcion de producto si aumenta inventario, `idEmpresa` server-side y cross-tenant fail closed. Pendientes: `REQUIERE_DECISION_PO_PRESENTACIONES_OC`, `REQUIERE_DECISION_PO_CODIGOS_OC_RECEPCION`, `REQUIERE_DECISION_PO_INVENTARIO_VARIANTE_SUCURSAL`. No implementar OC/Recepcion sin cerrar esos contratos.
- 2026-09-20 #MOKA OC/Recepcion auditoria aprobada: documento `inspector/docs/compras/MOKA_AUDITORIA_OC_RECEPCION_COMPLETO_20260920.md`. Decisiones PO vigentes para el siguiente diseno: Variantes en OC = SI, Compra de Productos = SI, Compra de Servicios = SI, OC mixta Productos+Servicios = SI, numeros de serie en Recepcion cuando aplique = SI. Decision pendiente: `REQUIERE_DECISION_PO_PRESENTACIONES_OC`; no convertir recomendacion PM/PO en regla hasta aprobacion. Legacy SKNC sigue solo lectura; no modificar legacy, no DDL, no migraciones, no Firebase, no Hosting, no Conexiones, no T25; reporte lider permanece FROZEN.
- 2026-09-17 #MOKA V3: el core PO de 30 controles del Patron CheckApp permanece congelado; los controles 31-36 son extension operativa separada. ProductosServicios es GOLDEN MASTER LITERAL. Descripcion/Notas libres requieren editor HTML oficial TinyMCE, persistencia `NVARCHAR(MAX)` versionada, sanitizacion server-side, iconos con contraste oficial y comparacion runtime real A-Y contra ProductosServicios. QA manual PO posterior invalida PASS tecnico contradictorio.
- 2026-09-18 #MOKA DynamicGrid catalogos: Golden Master literal `/ProductosServicios/Categorias`. Sucursales/Razones/Regiones deben usar `CheckAppUI.createDynamicGrid`/adaptador oficial con `Estatus`, baja logica, reactivacion, filtro Estatus, Columnas, Excel, buscador, paginacion 25/50/100 y responsive. Default activos preserva conteos PO 5/1/5; `Todos` incluye baja logica. No hard delete, no UI/CSS paralelo.
- 2026-09-18 #MOKA acciones DynamicGrid: los catalogos deben usar `.ps-catalog-actions` desde `ProductosServicios.css`. `Editar`, `Dar de baja` y `Reactivar` son botones de icono independientes con tooltip, foco/hover, separacion y contraste oficial; nunca icono gris sobre rojo/rosa/primario ni baja logica como delete fisico.
- 2026-09-17 #MOKA reconstruccion UI/UX: para Sucursales/Razones/Regiones usar `inspector/docs/pattern/PATRON_CHECKAPP_GOLDEN_MASTER_COMPONENT_MATRIX_20260917.md`. No reintroducir `checkapp-admin-page` ni CSS que redefina hero/panel/botones/grid base; `checkapp-admin-catalogs.css` debe ser adaptador minimo sobre `checkapp-theme.css` + `ProductosServicios.css`.
- 2026-09-17 #MOKA catalogos simples: el Golden Master especifico es `ProductosServicios -> quick-add -> Nueva categoria`. ABC Sucursales, Razones Sociales y Regiones no deben usar segunda card interna, textos `Informacion de...`, subtitulos tecnicos ni huecos artificiales; usar header -> campos -> editor HTML si aplica -> footer.
- Proveedores V3: codigo autogenerado/no capturable; filas oficiales: 01 Nombre, 02 Descripcion HTML, 03 Razon social/RFC/Telefono, 04 Telefono 1/Email/[Limite+Clasificacion contable], 05 Cuenta contable/Contacto/Cuenta bancaria; no fila 06.
- Scope Sucursales V2: `RazonesSociales.Notas`, `Zonas.Notas`, `SucursalesTipos.Notas`, `Sucursales.Notas` a `NVARCHAR(MAX)` solo por migracion oficial `SUC-M20260917-V1-V2-NOTAS-NVARCHAR-MAX`; preservar datos existentes Proveedores=3, Sucursales=5, Razones=1, Regiones=5.
- Puertos: liberar solo procesos que Codex haya iniciado. Si `5200`/`5127` ya estaban levantados manualmente por el Product Owner, dejarlos intactos y reportarlo.
- 2026-09-16 #MOKA: Patron CheckApp aplicado en MVC a `/Sucursales/SucursalesABC`, `/RazonesSociales/Index` y `/Regiones/Index`. Documento: `inspector/docs/pattern/APLICACION_PATRON_CHECKAPP_SUCURSALES_RAZONES_REGIONES_20260916.md`. Sin DDL, Firebase, Hosting, Conexiones ni T25.
- Antes de homologar UI/UX CheckApp, leer `inspector/docs/pattern/PATRON_CHECKAPP_OFICIAL_20260916.md`.
- La pantalla base oficial es `/ProductosServicios/Index`; no extrapolar a otras rutas sin autorizacion PO.
- T25 permanece `FROZEN`; no iniciar T25, Hosting, Firebase, Conexiones, bases QA ni bootstrap.
- En trabajo local con servidores MVC/API, liberar y verificar puertos `5200` y `5127` al terminar solo si Codex los inicio; no cerrar procesos preexistentes del Product Owner.
- Excepcion PO vigente para MOKA DynamicGrid 2026-09-18: si el ticket usa `5200`/`5127`, liberarlos al final y verificar `lsof` sin listeners.

# PRODUCTOSSERVICIOS_SCHEMA_V2_DESCRIPCIONES_HTML - 2026-09-16

- PO resolvio `REQUIERE_DECISION_PO_TIPO_DESCRIPCION`: usar `NVARCHAR(MAX)` para descripciones HTML de `ProductosServiciosCategorias`, `ProductosServiciosMarcas` y `ProductosServiciosColecciones`.
- V1 historico queda inmutable con hash `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`; V2 vigente hash `1b5c75e4b44fcfcb3af4219660095ddb2a99419db8da300aff6e4a38c731a705`.
- Migracion aprobada: `PS-M20260916-V1-V2-DESCRIPCIONES-NVARCHAR-MAX`, solo por T17/T19 con History/Attempts/State y validacion T18. No usar ALTER aislado.
- Base real 163 migrada: `CurrentVersion=2`, T18 `SchemaOk`, `DriftCount=0`, segunda corrida `NO_PENDING_MIGRATIONS`, datos preservados. T25 sigue `FROZEN`.

# POST-T24 CONSOLIDADO / T25 FROZEN - 2026-09-16

- PRODUCTOSSERVICIOS_SCHEMA_UNKNOWN_RUNTIME_REGRESSION, 2026-09-16: tenant real Denisse/empresa `163` resuelto desde Firebase `Conexiones/163` a `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`, `idEmpresa=b17aaece-2b78-4e35-b554-9e694eeb15a7`. BEFORE: T14 tables existian, pero `CheckAppSchemaState` no tenia fila para `DatabaseIdentity+ProductosServicios`; T13/T20 bloqueaban como `SCHEMA_UNKNOWN`, `CurrentVersion=NULL`, `SchemaResult=N/A`. T18 read-only confirmo V1 exacto: 20 tablas, 255 columnas, 50 indices, 24 FK, 14 CHECK, hash `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`, drift 0.
- Correccion controlada: se implemento `IProductosServiciosHistoricalBaselineAdopter` como operacion administrativa trazada. Solo adopta bases historicas `Unknown/VERSION_EVIDENCE_MISSING` con scope completo y T18 `SchemaOk`; registra `Attempt ADOPT_BASELINE`, `History ADOPTED` y `State CurrentVersion=1` con baseline `PRODUCTOSSERVICIOS_V1_HISTORICAL_BASELINE`. No ejecuta DDL ni reconstruye schema.
- AFTER real 163: `CurrentVersion=1`, manifest hash V1, T13 `Current/VERSION_EVIDENCE_CURRENT`, T20 `COMPATIBLE`, T18 `SchemaOk`, drift 0; endpoints `ObtenerProductosServicios` y `ObtenerCombosProductosServicios` respondieron 200 sin `SCHEMA_UNKNOWN` ni `SCHEMA_SERVICE_UNAVAILABLE`.
- AuthZ corregido: ProductosServicios ya no usa fallback fijo `ConnectionStrings:CadenaConexionSQLServer`; lee Roles/Permisos usando `TenantDatabaseDescriptor` resuelto server-side. Agrupadores `05000000`, `05001000`, `05001002` son acceso-unicamente: aunque exista `Escritura=1` legacy, no conceden WRITE. ABC WRITE depende de `05001001.Acceso=1` + `05001001.Escritura=1`.
- Denisse QA: `denisse@checkapp.com.mx`, SQL id `aaf77600-e70c-44df-8257-ba2cca7098ba`, Firebase UID `JqXJBMdaZMYnZ88QaGLYodyinKf2`, rol `SuperAdmin`. Protección SuperAdmin en UI/backend se conserva. No Firebase, no Hosting, no Conexiones, no DDL, no schema, no `nxt_*`; T25 sigue `FROZEN`.

- Documento consolidado: `inspector/docs/database/POST_T24_CORRECCIONES_PERMISOS_Y_CONGELAMIENTO_T25_20260916.md`.
- T24: IMPLEMENTADO Y CERTIFICADO. T25: `FROZEN / NO INICIADO FORMALMENTE`; reanudar solo con autorizacion explicita del Product Owner.
- PRODUCTOSSERVICIOS - PERMISOS: cada opcion navegable independiente requiere permiso propio. Agrupadores: Acceso unicamente. Pantallas funcionales: Acceso + Escritura cuando corresponda. Padres NO conceden hijos.
- Arbol definitivo: `05000000` Proveeduria agrupador; `05001000` Productos y Servicios agrupador; `05001001` ABC; `05001002` Catalogos agrupador; `05001003` Categorias; `05001004` Marcas; `05001005` Unidades de medida.
- SuperAdmin permanece protegido contra edicion manual. No usar otro rol como workaround para SuperAdmin. Denisse QA autorizada debe resolver SuperAdmin mientras esa sea la regla vigente del entorno.
- Correccion historica Denisse: estaba como `QA Activos 163`; se restauro a SuperAdmin en SQL `Usuarios.idRol` y Firebase `Usuarios/{uid}.idRol`. No otorgar permisos PS al rol equivocado.
- T25 freeze: NO ejecutar, NO preparar, NO modificar Hosting, NO modificar bases QA, NO provisionar, NO iniciar bootstrap, NO iniciar QA manual. No cambiar codigos `05000000`-`05001005` sin autorizacion PO.

# PRODUCTOSSERVICIOS_PERMISSION_GRANULARITY_REGRESSION - 2026-09-16

- ProductosServicios usa permisos granulares: `05000000` Proveeduria, `05001000` Productos y Servicios, `05001001` ABC Productos y Servicios, `05001002` Catalogos, `05001003` Categorias, `05001004` Marcas, `05001005` Unidades de medida.
- El padre `05001000` es agrupador de solo Acceso y no autoriza hijos automaticamente. Menu/Home, MVC directo, proxy y API deben exigir el codigo especifico; ausencia de permiso granular falla cerrado. Si `05001000.Escritura` existe en JSON legacy, se ignora y no concede WRITE.
- RolesPermisos muestra el arbol completo y conserva la proteccion SuperAdmin: no permitir edicion manual ni eliminar el mensaje "No se pueden cambiar los permisos del SuperAdmin".
- SuperAdmin PO fue habilitado por operacion administrativa controlada con snapshot de `Roles.Permisos`, actualizando solo codigos ProductosServicios granulares. No modificar otros roles/usuarios ni hacer asignacion masiva.
- Control: no DDL, no Firebase, no Hosting, no Conexiones tenant, no `nxt_*`. Al terminar cualquier QA/trabajo local, liberar y verificar puertos 5200 y 5127.
- QA vigente de esta regresion: tests API/MVC `403/403` PASS, builds API/MVC PASS, `git diff --check` PASS.

# Estado T24 - QA integral T11-T23 ProductosServicios #MOKA, 2026-09-14

- T24 certificado: T11-T23 PASS en conjunto, fuente real Roles/Permisos `db_a883c3_checklist`, codigos `05000000`/`05001000` libres, NOACCESS/READONLY/WRITE reales PASS y fixtures restaurados (6 filas eliminadas, 0 remanentes).
- CheckAppErp final PASS: CurrentVersion 1, hash V1 `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`, T18 SchemaOk, DriftCount 0, T20 COMPATIBLE, conteos 20/255/50/24/14, objetos temporales MOKA 0.
- Correcciones cerradas: AuthZ ya no trata `05001000` como pendiente y lee Roles/Permisos desde `ConnectionStrings:CadenaConexionSQLServer` legacy server-side, con fallback sólo para pruebas.
- Regresion final PASS: tests 388/388, build API PASS, build MVC PASS, diff check PASS, secret scan `SECRET_HITS=0`. Runtime PO 5200/5127 respetado; MVC PS sin sesion redirige a Login y API sin contexto devuelve 401.
- No DDL, no schema changes, no Firebase, no Hosting, no Conexiones tenant, no `nxt_*`, no asignacion masiva, no roles productivos ajenos, no T25. Documento: `inspector/docs/database/TICKET24_QA_INTEGRAL_MULTITENANT_PRODUCTOSSERVICIOS_20260914.md`.

# Estado T23 - certificacion AuthZ final fuente real Roles/Permisos #MOKA, 2026-09-14

- Fuente real Roles/Permisos: conexion legacy configurada `ConnectionStrings:CadenaConexionSQLServer`, base `db_a883c3_checklist`; contiene `dbo.Usuarios`, `dbo.Roles`, `Roles.Permisos`, 124 roles y joins `Usuarios.idRol` -> `Roles.id`.
- Codigos `05000000` y `05001000` libres en SQL real. QA con tres roles/usuarios temporales: NOACCESS deny READ/WRITE, READONLY allow READ deny WRITE, WRITE allow READ/WRITE, otra empresa no autoriza. Cleanup: 6 filas eliminadas, 0 remanentes.
- AuthZ service corregido para leer Roles/Permisos desde la fuente legacy configurada; `05001000` ya no se trata como pendiente.
- CheckAppErp final: V1, hash V1, SchemaOk, DriftCount 0, T20 COMPATIBLE; no contiene ni recibe Roles/Usuarios.
- Regresion final PASS: tests 388/388, build API PASS, build MVC PASS, diff check PASS, secret scan `SECRET_HITS=0`. No DDL, schema, Firebase, Hosting, Conexiones tenant, asignacion masiva ni T24.

# Estado T23 - certificacion SQL real con credencial PO #MOKA, 2026-09-14

- Credencial QA PO usada solo en memoria para SQL real CheckAppErp; no persistida. Secret scan repo: `SECRET_HITS=0`.
- CheckAppErp no contiene `dbo.Roles`, `dbo.Usuarios` ni columnas `Permisos`; `05000000`/`05001000` no tienen uso funcional en esa base, pero no existe ahi el mecanismo `Roles.Permisos` para certificar fixtures AuthZ reales. No crear DDL/schema.
- CheckAppErp final: CurrentVersion 1, ManifestHash V1 `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`, T18 SchemaOk, DriftCount 0, T20 COMPATIBLE.
- Correccion aplicada: `ProductosServiciosAuthorizationService` ya no trata `05001000` como codigo pendiente.
- Regresion final: tests 388/388 PASS, build API PASS, build MVC PASS, git diff --check PASS. No Firebase, Hosting, Conexiones tenant, roles productivos, asignacion masiva, DDL, schema, nxt_* ni T24.

# Estado T23 - certificacion SQL final solicitada #MOKA, 2026-09-14

- Intento de cierre SQL final ejecutado sin imprimir secretos. `MOKA_CHECKAPPERP_QA_CONNECTION` no estuvo disponible en proceso, zsh login ni launchctl; no usar connection string fija.
- SQL real no ejecutado: no se validaron `05000000`/`05001000` en `Roles.Permisos`, no se persistieron fixtures QA y no se confirmo CheckAppErp final en esta ejecucion.
- Regresion local final PASS: tests 388/388, build API PASS, build MVC PASS, `git diff --check` PASS en ambos repos.
- Control preservado: no DDL, no schema, no Firebase, no Hosting, no Conexiones tenant, no `nxt_*`, no asignacion masiva, no T24.

# Estado Ticket 23 - AuthZ ProductosServicios #MOKA cierre final, 2026-09-14

- Decision PO aplicada: `05000000` Proveeduria / `05001000` Productos y Servicios. API, MVC, menu y tests usan `ProductosServicios:PermissionCode=05001000`; `02000000` queda excluido como Inspecciones y no autoriza PS.
- AuthZ server-side implementada con `IProductosServiciosAuthorizationService` / `ProductosServiciosAuthorizationService`: lee `Usuarios.idRol` a `Roles.Permisos` JSON por empresa autorizada, evalua `Acceso`/`Escritura` de forma recursiva y fail-closed; API bloquea antes de T20/T22/SQL de negocio. MVC y Home/menu bloquean/ocultan por `05001000.Acceso`, sin reemplazar al backend.
- Matriz vigente: 51 endpoints identificados; 24 READ y 27 WRITE. READ requiere Acceso; WRITE requiere Acceso+Escritura. NOACCESS/MISSING/02000000 bloquean, READONLY bloquea WRITE antes de gate/SQL.
- Preflight local: sin colision funcional exacta de `05000000`/`05001000`; unico hallazgo relacionado `m05001000` en breadcrumb/menu legacy de configuracion, no codigo JSON exacto. SQL preflight y persistencia real no ejecutados porque `MOKA_CHECKAPPERP_QA_CONNECTION` no esta disponible; no usar connection string fija ni modificar roles productivos sin conexion QA autorizada.
- QA local: `dotnet test inspectorapi/checklistWs.sln --no-restore --verbosity minimal` PASS 388/388; builds API/MVC PASS; `git diff --check` PASS en `inspectorapi` e `inspector`. No T24.

# Estado Ticket 23 — Seguridad y contexto multitenant, 2026-09-14

- T23 NO CERRADO: implementación independiente terminada; REQUIERE_DECISION_PO para identificar permiso/política funcional de ProductosServicios. MVC sólo tenía Authorize y API no aplica AuthZ funcional; el menú directo no define un permiso. No inventar códigos ni equivalencia autenticado=autorizado. La mención histórica de «autorización» en T22 no certifica AuthZ funcional.
- API exige autenticidad, sujeto/empresa/GUID consistentes, firma y ventana existente; rechaza claims sin autenticación y contradicciones. MVC valida claims/sesión y conserva UID Firebase string. Contexto canónico/init-only; query/form/JSON no sustituyen tenant; conexión/identity/scope siguen server-side. No nuevo esquema crypto/nonce/Login.
- Logs de controller/resolver/gate saneados; identidad textual de T20/T22 sustituida por digest de correlación. T11–T22 conservan comportamiento, incluido NO_REQUIRED_COMPANY_SEEDS. Fixtures T22 añaden sujeto requerido; no se crean semillas.
- Tests 384/384 PASS (105 T23 nuevos, 279 previos); builds API/MVC PASS, 0 errores; warnings de dependencias existentes. Los tests no sustituyen el requisito AuthZ pendiente. 51 acciones HTTP auditadas y probadas sin identidad antes de SQL.
- QA SQL real CheckAppErp con firma sintética/lector T11 fixture A/B: 7 filas propias creadas/eliminadas; hashes originales restaurados; listado/ficha/PDF propios 200, ajenos 404, payloads discrepantes bloqueados. T22 15 llamadas NO-OP. T20 BLOCK 503 con gate fixture, sin DDL. V1/hash intacto, SchemaOk, drift0, COMPATIBLE, 20/255/50/24/14.
- Sin Firebase/Hosting/Conexiones data/schema/otros verticales/T24/T25; sin commit/push ni reinicio de puertos existentes. Login sólo perímetro 302 y archivos intactos; sin E2E Firebase. Multimedia certificada en guards/ownership API, no acceso directo a Storage.
- Informe y checklist completo 98: `inspector/docs/database/TICKET23_SEGURIDAD_CONTEXTO_MULTITENANT_20260914.md`; runner y evidencia en `inspector/docs/database/t23-qa/`. Resolver regla AuthZ, implementar y repetir QA antes de cerrar T23 o iniciar T24. Este bloque es el estado actual; las entradas siguientes son históricas.

# Estado Ticket 22 — Bootstrap empresarial separado del schema, 2026-09-14

- T22 IMPLEMENTADO Y CERTIFICADO en la rama NO-OP expresamente aprobada: PS no requiere semillas predefinidas al incorporar empresa. Categoría/unidad son obligatorias al guardar artículo y se crean/seleccionan por CRUD; no inventar valores por alta.
- IProductosServiciosCompanyBootstrapper / ProductosServiciosCompanyBootstrapper exige descriptor server-side y T20 compatible, retorna NO_CHANGES/NO_REQUIRED_COMPANY_SEEDS con cero items. Se integra después de autorización/resolución/T20 en el controller API, antes del CRUD; sin endpoint nuevo ni autoridad cliente. Conserva gate del controller y verifica otra vez en servicio, con coste adicional de metadata conocido.
- Sin escritores, estado persistido, transacción empresarial ni locks en NO-OP; no escribe State/History/Attempts. Parciales/rollback/creación por seed son N/A para conjunto obligatorio vacío, no pruebas de operaciones ficticias. T16 EMPTY sigue separado.
- QA automática 279/279 PASS, incluyendo 32 T22 y 247 anteriores. Builds API/MVC PASS; git diff --check en los dos repositorios PASS. PIDs preexistentes 49365/49371 y puertos 5127/5200 respetados.
- QA SQL real CheckAppErp PASS: 15 llamadas C/D incluyendo 10 repeticiones y concurrencia C/C,C/D; T22 creó 0 filas y ejecutó 0 DDL. Dos categorías fixture A/B preservadas durante T22 y eliminadas exclusivamente por sus IDs; hashes originales restaurados, sin productos demo ni tenants Firebase nuevos.
- V1/hash inalterados; snapshot físico y datos/control idénticos. Final 20 tablas/255 columnas/50 índices/24 FK/14 CHECK, SchemaOk, drift 0, T20 COMPATIBLE. Perímetro HTTP 302 Login/401 API; controller actual SQL: listado/catálogos 200 vacíos, ficha ausente 404, discrepancia tenant 403. No se realizó login Firebase interactivo ni ficha/PDF poblada sin productos QA.
- No se modificaron Firebase, Hosting, Conexiones, Auth, schema V1, servicios T11–T21, otros verticales ni MVC. T23+ sin iniciar; sin commit/push. Pendiente QA/cierre del PO, no implementación T22.
- Informe y checklist 85: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET22_BOOTSTRAP_EMPRESARIAL_SEPARADO_SCHEMA_20260914.md`; evidencia y runner saneados en `inspector/docs/database/t22-qa/`. Esta entrada actualiza el estado T22 sin borrar bitácoras previas.

# Estado Ticket 21 — Integridad multitenant por idEmpresa ProductosServicios, 2026-09-14

- TICKET 21 IMPLEMENTADO Y CERTIFICADO: el CRUD de ProductosServicios quedó auditado/reforzado para que dos empresas en la misma `DatabaseIdentity` no puedan leer ni modificar datos entre sí.
- La autoridad de empresa sigue en `context.IdEmpresa` resuelto server-side desde T11/T12; el `idEmpresa` cliente no puede cambiar la empresa efectiva y se rechaza si contradice el contexto.
- Se reforzaron actualizaciones sensibles de inventario/existencias con `WHERE idEmpresa = @IdEmpresa AND id = @Id`, y se validaron IDs anidados de multimedia, atributos, opciones, valores y variantes contra `idEmpresa + producto padre` antes de sincronizar.
- Auditoría de 49 endpoints PASS: 45 resuelven contexto directamente antes de SQL y 4 exportaciones delegan a endpoints ya protegidos. SELECT, INSERT, UPDATE, bajas, activaciones, exportaciones, inventario y relaciones quedan cubiertos.
- QA automatizado API PASS: suite completa 247/247; pruebas T21 específicas 23/23. Build API PASS; build MVC PASS. Este checkout no contiene `.git`, por lo que se sustituyó `git diff --check` por revisión de whitespace en archivos tocados, sin hallazgos.
- QA SQL real CheckAppErp PASS: empresas QA `3bdad8ea-c040-443e-8aed-7e542abcbc1a` y `39eb2199-f030-4c17-b655-1e75bbf2d16a` compartieron `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`; A no pudo listar, consultar, actualizar, dar de baja ni resolver relaciones de B; B permaneció intacta; fixtures limpiadas.
- T20 preservado: gate `True/COMPATIBLE`, `CurrentVersion=1`, hash V1 `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`, `SchemaOk`, drift 0. Auth runtime preservado: MVC 5200 redirige a Login y API 5127 responde 401 sin credenciales.
- No se ejecutó DDL, no se crearon migraciones, no se creó V2, no se adelantó T22, no se modificó Firebase, Hosting, Login/Auth, permisos, sesión, datos reales de negocio ni bases históricas. No se persistieron secretos.
- Dictamen: `TICKET 21 IMPLEMENTADO Y CERTIFICADO — AISLAMIENTO MULTITENANT DE PRODUCTOSSERVICIOS POR idEmpresa OPERATIVO — SELECT/INSERT/UPDATE/BAJAS Y RELACIONES CERTIFICADOS — DOS EMPRESAS EN LA MISMA DATABASEIDENTITY NO PUEDEN LEER NI MODIFICAR DATOS ENTRE SÍ — idEmpresa DEL CLIENTE NO ES AUTORIDAD — T20 PRESERVADO — SIN DDL, MIGRACIONES NI ADELANTO DE T22 — LISTO PARA QA/Cierre DEL PRODUCT OWNER.`
- Documento: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET21_INTEGRIDAD_MULTITENANT_IDEMPRESA_20260914.md`.

# Estado Ticket 20 — Gate server-side de compatibilidad ProductosServicios, 2026-09-14

- TICKET 20 IMPLEMENTADO Y CERTIFICADO: se agregó `IProductosServiciosCompatibilityGate` / `ProductosServiciosCompatibilityGate` para decidir en API si el CRUD de ProductosServicios puede operar sobre la base SQL resuelta.
- La decisión exige `DatabaseIdentity + Scope` válidos, `CurrentVersion=1`, hash T15 V1 `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`, ausencia de attempts activos T16/T17/T19 y T18 `SchemaOk` sin drift.
- Estados bloqueados de forma controlada: `EMPTY`, `PARTIAL`, `OUTDATED`, `FUTURE`, `UNKNOWN`, `UNAVAILABLE`, evidencia de versión faltante, versión incompatible, hash distinto, bootstrap/preparing, migración en progreso, drift, drift crítico, validación inconclusa y requiere revisión.
- El controlador API de ProductosServicios invoca el gate antes de ejecutar SQL de negocio; ante incompatibilidad responde 503 saneado con `code`, `message` y `referenceId`. Auth 401/403 existente se preserva antes del flujo tenant/base.
- El MVC no decide compatibilidad ni puede simular ALLOW; conserva el proxy y muestra/propaga el mensaje controlado de API. No se movió lógica de negocio al frontend.
- El gate no ejecuta DDL, no provisiona, no migra, no repara, no actualiza `CheckAppSchemaState`, no escribe `History` ni crea `Attempts`, y no usa cache permisiva.
- QA automatizado API PASS: suite completa 224/224; tests T20 específicos 29/29. Build API PASS, build MVC PASS, `git diff --check` PASS, secret scan T20 PASS; único match fue `ApiKey` como nombre de propiedad/configuración existente, sin valor secreto literal.
- QA SQL real CheckAppErp PASS: BEFORE `IsAllowed=True/COMPATIBLE`, `CurrentVersion=1`, hash V1, `SchemaOk`, drift 0. Drift fixture real sobre `IX_ProductosServiciosMovimientos_Empresa_FechaMovimiento` bloqueó `IsAllowed=False/SCHEMA_DRIFT`; índice restaurado a contrato; AFTER `IsAllowed=True/COMPATIBLE`, `SchemaOk`, drift 0.
- No se creó V2, no se adelantó T21, no se modificó Firebase, Hosting, Login/Auth, permisos, sesión, datos de negocio ni bases históricas. No se persistieron secretos.
- Dictamen: `TICKET 20 IMPLEMENTADO Y CERTIFICADO — GATE SERVER-SIDE DE COMPATIBILIDAD DE PRODUCTOSSERVICIOS OPERATIVO — CRUD PERMITIDO ÚNICAMENTE CON DATABASEIDENTITY + SCOPE COMPATIBLES — ESTADOS EMPTY/PARTIAL/OUTDATED/FUTURE/UNKNOWN/DRIFT/PREPARING/MIGRATING BLOQUEADOS DE FORMA CONTROLADA — CHECKAPPERP V1 / SCHEMA_OK CONFIRMADA COMO ALLOW — RESPUESTAS HTTP/MVC SANEADAS — SIN DDL, MIGRACIÓN NI REPARACIÓN DESDE EL GATE — SIN ADELANTAR T21 — LISTO PARA QA/Cierre DEL PRODUCT OWNER.`
- Documento: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET20_GATE_COMPATIBILIDAD_PRODUCTOSSERVICIOS_20260914.md`.

# Estado Ticket 19 — Locking, transacciones e idempotencia ProductosServicios, 2026-09-14

- TICKET 19 IMPLEMENTADO Y CERTIFICADO: se agregó `ISchemaOperationLock` / `SqlSchemaOperationLock` con autoridad SQL Server (`sp_getapplock`), timeout finito, validación explícita de retorno y clasificación `LOCK_TIMEOUT`, `LOCK_CANCELLED`, `LOCK_DEADLOCK`, `LOCK_FAILED`.
- La unidad de lock es `DatabaseIdentity + Scope`, no `idEmpresa`, tenant, usuario, PID, instancia API ni connection string textual. Recursos canónicos: `CheckApp.Schema.Control:{fingerprint}` y `CheckApp.Schema.ProductosServicios:{fingerprint}`; el orden obligatorio es Control→Scope y el release queda en `finally`/`IAsyncDisposable`.
- T16/T17 consumen el lock canónico mediante adaptador `ISchemaProvisionLock`. Bootstrap mueve infraestructura/Attempt/relectura efectiva dentro del lock; después del lock relee attempts y clasificación T13 antes de DDL. Migración mantiene relectura de State/History dentro del lock y ahora clasifica fallos de lock sin ejecutar DDL.
- Transacción/idempotencia: provisionamiento y migración conservan `SqlTransaction`; T17 mantiene `SET XACT_ABORT ON`; T18 post-validación usa misma conexión/transacción. Rollback no avanza State ni escribe History SUCCESS; 10 reintentos tras éxito no duplican DDL, State ni History.
- QA automatizado API PASS: 195 pruebas, 0 fallas. T19 agrega cobertura de recursos, aliases, orden Control→Scope, release, timeout/cancel/deadlock/error fail-closed, relectura post-lock, dos empresas misma DB, dos DB distintas e idempotencia de 10 reintentos.
- QA SQL real CheckAppErp PASS: BEFORE `SchemaOk/DriftCount=0`, `CurrentVersion=1`, hash T15 V1, conteos 20/255/50/24/14; A adquirió lock de scope, B quedó bloqueado/timeout mientras A retenía, B adquirió después del release, otro scope y otro recurso/base no se bloquearon indebidamente; fixture QA `dbo.__MOKA_T19_Idempotencia` ejecutó DDL efectivo 1 vez en 10 intentos y fue limpiada; AFTER `SchemaOk/DriftCount=0`, conteos 20/255/50/24/14.
- No se creó V2, no se implementó T20/gate CRUD, no se modificó Firebase, Hosting, Conexiones, Login/Auth, UI/CRUD, datos de negocio ni base histórica 163. No se persistieron secretos.
- Dictamen: `TICKET 19 IMPLEMENTADO Y CERTIFICADO — LOCKING SQL POR DATABASEIDENTITY + SCOPE OPERATIVO — DOBLE CREATE/MIGRACIÓN EVITADO ENTRE EMPRESAS E INSTANCIAS — RELECTURA POST-LOCK, TRANSACCIONES, ROLLBACK E IDEMPOTENCIA CONFIRMADOS — CONCURRENCIA SQL REAL CERTIFICADA — CHECKAPPERP PERMANECE V1 / SCHEMA_OK — SIN IMPACTO A FIREBASE, TENANTS, DATOS NI BASE HISTÓRICA — LISTO PARA QA/Cierre DEL PRODUCT OWNER.`
- Documento: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET19_LOCKING_TRANSACCIONES_IDEMPOTENCIA_20260914.md`.

# Estado Ticket 18 — Certificación real de drift físico CheckAppErp, 2026-09-14

- TICKET 18 CERTIFICADO EN SQL SERVER REAL: PO autorizó provocar un drift estructural controlado y reversible exclusivamente en QA `CheckAppErp`, con restauración obligatoria. Se ejecutó preflight read-only y la base estaba sana antes del DDL temporal.
- BEFORE: `DB_NAME=CheckAppErp`, identidad saneada `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`, `CurrentVersion=1`, hash T15 V1 `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`, `GlobalResult=SchemaOk`, `DriftCount=0`, conteos 20 tablas / 255 columnas / 50 índices / 24 FK / 14 CHECK.
- Fixture seguro: índice no PK, no UNIQUE y no requerido por FK `IX_ProductosServiciosMovimientos_Empresa_FechaMovimiento` en `dbo.ProductosServiciosMovimientosInventario`; restauración preparada desde contrato T15 antes del DROP con `CREATE NONCLUSTERED INDEX` sobre `idEmpresa ASC, FechaMovimiento ASC`.
- DRIFT: se ejecutó únicamente `DROP INDEX` temporal sobre ese índice en `CheckAppErp`; T18 reportó `GlobalResult=SchemaDrift`, `DriftCount=1`, 49 índices, `INDEX_MISSING=True`, `ObjectName=dbo.ProductosServiciosMovimientosInventario.IX_ProductosServiciosMovimientos_Empresa_FechaMovimiento`, `Actual=<ABSENT>`, `ChangedState=False`, `ExecutedDdl=False`; el índice siguió ausente después del validador, certificando que T18 no repara.
- RESTORE/AFTER: se recreó exactamente el índice; T18 final volvió a `GlobalResult=SchemaOk`, `DriftCount=0`, conteos 20/255/50/24/14, `CurrentVersion=1`, hash T15 V1 intacto. No se creó V2, no se ejecutó T17, no hubo `History MIGRATED`, no se tocaron Firebase, Hosting, Conexiones, Login/Auth, UI/CRUD, datos de negocio ni base histórica 163.
- Dictamen: `TICKET 18 CERTIFICADO EN SQL SERVER REAL — CHECKAPPERP V1 SANA VALIDADA — DRIFT FÍSICO REAL PROVOCADO Y DETECTADO — T18 IDENTIFICÓ INDEX_MISSING SIN REPARACIÓN AUTOMÁTICA — ESTRUCTURA RESTAURADA EXACTAMENTE A V1 — SCHEMA_OK FINAL CONFIRMADO — SIN IMPACTO A DATOS, FIREBASE, TENANTS NI BASE HISTÓRICA — LISTO PARA CIERRE DEL PRODUCT OWNER.`
- Documento: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET18_VALIDADOR_FISICO_DRIFT_20260911.md`.

# Estado Ticket 16 — Bootstrap autosuficiente ProductosServicios V1, 2026-09-10

- TICKET 16 IMPLEMENTADO: `IProductosServiciosSchemaBootstrapper` / `ProductosServiciosSchemaBootstrapper` provisiona el scope `ProductosServicios` sólo cuando T13 clasifica `Empty`.
- El bootstrap usa contrato T15 V1 y hash `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`; genera DDL desde `SchemaContract`, valida físicamente y confirma T14 sólo en PASS.
- Estados no permitidos: `Partial`, `Current`, `Outdated`, `Future`, `Unknown`, `Unavailable`; devuelven `NoProvision` con reason code específico. `Partial` nunca se completa automáticamente.
- Control T14: crea `Attempt PROVISION`, registra `History PROVISIONED` sólo tras validación y confirma `State CurrentVersion=1 + ManifestHash` sólo tras PASS. No inventa V0, Ticket09/10 ni eventos `MIGRATED`.
- Concurrencia mínima: lock SQL `sp_getapplock` por `DatabaseIdentity + Scope` y re-clasificación dentro del lock; no se bloquea por `idEmpresa`.
- QA 163 read-only: `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5` sigue `Unknown/VERSION_EVIDENCE_MISSING` con 20/20 tablas; T16 rechazó `PROVISION_NOT_ALLOWED_UNKNOWN` sin State/History/Attempts nuevos.
- Documento: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET16_BOOTSTRAP_BASE_NUEVA_PRODUCTOSSERVICIOS_20260910.md`.

# Estado Ticket 15 — Contrato versionado ProductosServicios V1, 2026-09-10

- TICKET 15 IMPLEMENTADO: el API define `SchemaContract` + `SchemaManifest` para `ProductosServicios` con `ContractVersion = 1` y hash canónico determinista `4d51ce43a30ec3d583ce4252c8324f1053a52fdd89a7d80b3e01a6e8b780fb06`.
- Archivos de contrato: `/Users/denissemendiola/dev/Inspecciones/inspectorapi/checklistWs/Services/Tenant/SchemaContractModels.cs` y `/Users/denissemendiola/dev/Inspecciones/inspectorapi/checklistWs/Services/Tenant/ProductosServiciosSchemaContractProvider.cs`.
- El contrato cubre las 20 tablas del scope, 255 columnas, 50 índices adicionales a PK, 24 FK y 14 CHECK. No contiene datos de negocio ni secretos.
- T15 no adopta ni modifica bases históricas: no escribir `CurrentVersion`, `ManifestHash`, `ADOPTED`, history ni attempts por la mera existencia del contrato. T13 debe permanecer `Unknown/VERSION_EVIDENCE_MISSING` cuando T14 State no tenga evidencia.
- QA real read-only en tenant 163: Firebase resolvió la base, DatabaseIdentity `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`, 20/20 tablas, discrepancias contrato vs metadata `0`, `CheckAppSchemaState` sin filas para ProductosServicios.
- Documento: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/TICKET15_CONTRATO_VERSIONADO_PRODUCTOSSERVICIOS_20260910.md`.

# AGENTS

## Auditoría Firebase → tenant → database → bootstrap, 2026-09-09 — vigente

- Reglas YA APROBADAS: N empresas por base; versión por DatabaseIdentity + Scope; filas por idEmpresa; DDL una vez/base/scope; bases distintas pueden tener versiones diferentes y sus miembros comparten versión; validar versión + física y datos por empresa; destructivos no automáticos; ProductosServicios primero. Firebase es fuente de configuración tenant: no crear catálogo paralelo.
- Evidencia estática: Login enlaza UID → Usuarios.empresa → Conexiones por clave → IdEmpresa/Cadena. Hosting se lee en Registrare sólo para nueva empresa y se copia a Conexiones; los históricos conservan su copia. Esto no certifica el destino efectivo de PS.
- Destinos actuales mixtos: Registrare usa Servidor MVC para gran parte del negocio; InsertarPrimerZona usa factory fija API; login/usuario SQL consumen Conexiones mediante cadena en request; PS usa CadenaConexionSQLServer de factory. No atribuir a esa configuración fija el significado Hosting/legacy/fallback sin evidencia. Resolver backend unificado NO implementado.
- BootstrapCompleto/BootstrapIds reflejan alta empresarial, no schema. El flujo inserta rol, razón social, zona, sucursal, departamento/puestos y luego usuario; presupone tablas. No se localizó inserción Empresa SQL en esa ruta. Las 20 tablas PS no bastan para plataforma/login/menú sobre base vacía; dependencias físicas y contrato mínimo pendientes.
- Base vacía legítima no es tenant roto: diseño pendiente propone instalación directa del contrato vigente y evento Provisioned; estructura previa coincidente usa Adopted; histórica usa Migrated secuencial; reparación explícita usa Repaired. No replay automático Ticket09/10, no GUID empresarial nuevo si Firebase ya lo asignó.
- Hallazgo de Auth que matiza bitácoras anteriores: ResolveAdministrativeAccessAsync condiciona requireFirebaseStatus al propio status; status=false puede seguir por usuario SQL activo y reparación escribir status=true. No afirmar bloqueo absoluto por status Firebase. No se ejecutó ni corrigió; requiere revisión PO. Persiste fallback query MVC y cadena legacy vía request.
- Auditoría de código concluida; certificación física y aprobación de implementación del bootstrap pendientes. Recomendación: coordinador administrativo backend automático por alta/destino, locks y gate por base/scope, separando estructura y negocio. No hay servicio, tablas de control ni versionador implementados.
- Informe: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/AUDITORIA_FIREBASE_TENANT_DATABASE_BOOTSTRAP_20260909.md`; planeación consolidada en `PLANEACION_VERSIONAMIENTO_SCHEMA_MULTITENANT_20260909.md`, capítulo 31. Esta entrada prevalece sobre inferencias históricas incompatibles, sin reabrir Ticket10 cerrado por PO.
- Sólo documentación. Sin cambios funcionales, Firebase/Auth/sesión/roles/permisos/configuración ni SQL. Sin secretos/datos personales nuevos, sin commit/push. Esperar revisión PO antes de implementar.

## Decisión posterior PO/Líder — Planeación 01 corregida, 2026-09-09

- Una misma base física puede contener varios tenants/empresas; compartir base es válido y no exige bases exclusivas.
- El schema se versiona por **DatabaseIdentity + Scope**, con una sola versión física compartida por sus empresas; la versión no pertenece al tenant individual.
- El aislamiento de datos corresponde a **idEmpresa**; base compartida no autoriza consultar o modificar filas de otra empresa.
- El DDL se ejecuta una sola vez por base/scope, agrupando previamente sus tenants; éstos figuran como contexto del impacto, no como migraciones independientes.
- Esta regla arquitectónica está confirmada por PO/Líder. La implementación continúa **NO aprobada / NO iniciada**; esperar nueva aprobación expresa. Documento consolidado: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/PLANEACION_VERSIONAMIENTO_SCHEMA_MULTITENANT_20260909.md`.

## Planeación 01 — schema multitenant, 2026-09-09 — PENDIENTE DE APROBACIÓN

- Única iteración de planeación documentada en `/Users/denissemendiola/dev/Inspecciones/inspector/docs/database/PLANEACION_VERSIONAMIENTO_SCHEMA_MULTITENANT_20260909.md`. Arquitectura PROPUESTA, no aprobada; implementación NO iniciada. Esperar aprobación expresa del PO / Líder de Proyecto.
- Hallazgos estáticos: catálogo real de configuración en Firebase `Conexiones`; ProductosServicios abre hoy la conexión fija de `SqlConnectionFactory`, sin asociación tenant→base certificada. MVC conserva fallback de empresa desde query; el helper `Firebase.GetCadenaConexion` no une la clave de conexión con la empresa y no tiene llamada activa localizada. No reutilizar estos comportamientos para DDL.
- No se encontró versión SQL, baseline ni runner secuencial en fuentes. Hay scripts manuales, guardas parciales y DDL bajo petición en Cotizaciones. 20 tablas del núcleo declaradas; no son inventario físico certificado. Esta iteración no consultó catálogo vivo ni SQL; el SQL 18456 corresponde a la auditoría anterior, no a todos los tenants.
- Recomendación pendiente de aprobación: ejecutor administrativo separado, catálogo/resolver backend sin fallback, contratos inmutables + SQL revisado, adopción sin historia falsa, versión/historial local, validación física por paso, lock por base y transacción por transición. Bases compartidas requieren grupo de impacto: el DDL no se aísla por idEmpresa.
- Scripts Ticket 09/10 mezclan DDL/DML y algunos cambian consumidores externos o eliminan unidades; no envolverlos como auto-reparación. Backfills, suspendidos, grupos compartidos, ventana, política de incompatibilidad y activación quedan sujetos a decisiones explícitas del PO según el documento.
- No se cambió código funcional, SQL, configuración, esquema, datos, Login/Auth, Firebase, sesión, roles o permisos. No hubo migraciones, commit, push, despliegue ni servidores iniciados. Sólo documentación; cambios previos preservados.
- Ticket 10 permanece CERRADO POR PRODUCT OWNER; PDF Producto y Servicio aprobados. PrecioPublico por UNA unidad base, base 1:1, adicionales independientes y atributos/variantes separados. No reabrir ni reinterpretar esas reglas.

## Estado oficial vigente — Product Owner, 2026-09-09

- **TICKET 10 CERRADO POR PRODUCT OWNER — PDF PRODUCTO Y SERVICIO APROBADOS.**
- El PO revisó y aprobó manualmente ambos PDF. Este cierre sustituye los estados históricos pendientes de QA de Ticket 10 conservados abajo como bitácora.
- No reabrir Ticket 10 ni modificar su diseño/código sin nueva instrucción explícita del Product Owner.
- Nueva etapa autorizada: auditoría de solo lectura del dominio Productos y Servicios, contrastando base real, API, frontend, DTO y scripts. No autoriza implementación, cambios de datos/esquema ni ejecución de scripts de escritura.
- Mantener PrecioPublico como precio de UNA unidad base; presentación base 1:1 y adicionales con precio independiente.
- Al terminar, detener únicamente procesos iniciados por Codex; respetar procesos preexistentes del PO.


## Auditoría Productos y Servicios — hallazgos consolidados, 2026-09-09

- Estado: auditoría estática documentada; auditoría SQL real pendiente por error de autenticación 18456 del destino configurado. No certificar conteos, esquema real, FK físicas, huérfanos ni drift hasta obtener SELECT reales.
- Código y scripts actuales contemplan imagen propia por variante (`ProductosServiciosVariantes.ImagenUrl/ImagenNombre`); la multimedia general es otra tabla. Este hallazgo de código sustituye el diagnóstico histórico de imagen ausente, sin afirmar comprobación física actual.
- Código vigente: PrecioPublico corresponde a UNA unidad base y sincroniza la base 1:1; adicionales independientes. PrecioUnitario* del maestro se conserva como legacy. Atributos descriptivos y opciones comerciales permanecen separados.
- Modelo versionado de inventario: empresa/producto, sin dimensión sucursal/variante. No se infiere ausencia de otras tablas reales sin consulta.
- Informe parcial: `/Users/denissemendiola/dev/Inspecciones/inspector/docs/productos-servicios/AUDITORIA_BASE_DATOS_PRODUCTOS_SERVICIOS_20260909.md`. Anexo con esquema declarado y SELECT pendientes; no confundirlo con esquema real certificado.
- No hubo cambios de datos, esquema, migraciones, SQL de escritura ni código funcional. No se iniciaron servidores. La auditoría no autoriza correcciones ni reabre Ticket 10.

## Entorno activo

- Frontend local: `/Users/denissemendiola/dev/CheckList_Original/checklist`
- Backend local relacionado: `/Users/denissemendiola/dev/checklistWs-Original/checklistWs`
- URL frontend local: `http://localhost:5200`
- URL API local activa: `http://localhost:5127`

## Configuracion de API

- La configuracion publicada debe preservarse comentada y claramente identificada para despliegue.
- El ambiente local activo debe apuntar a la API local real.
- No se deben dejar URLs productivas activas por accidente durante QA local.

## Responsabilidades por capa

- El frontend es responsable de presentacion, interaccion, validaciones basicas de experiencia, consumo de contratos y manejo visual de estados.
- La API es responsable en exclusiva de logica de negocio, validaciones de negocio, acceso a datos, persistencia, integridad y contratos funcionales.
- No trasladar logica de negocio ni reglas de datos al frontend.

## Politica de base de datos

- Esta prohibido modificar esquema, tablas, columnas, relaciones, indices, stored procedures, migraciones o datos estructurales sin autorizacion expresa del Product Owner.
- Antes de proponer cualquier cambio de esquema se debe analizar primero la reutilizacion del modelo actual.
- Si el modelo actual no es suficiente, se debe documentar el cambio minimo, impacto, riesgos, compatibilidad y regresiones antes de solicitar autorizacion.

## Reglas de trabajo

- Documentar cada cambio tecnico y sus regresiones verificadas.
- Proteger funcionalidades aprobadas y evitar cambios laterales no solicitados.
- Liberar unicamente procesos iniciados por Codex; no detener procesos previos del usuario sin instruccion.
- No dejar textos tecnicos, mensajes de auditoria ni comentarios visibles en la UI.
- Mantener autenticacion, sesion, permisos y contratos salvo instruccion explicita en contrario.
- En endpoints sensibles por empresa, `idEmpresa`, `cadena`, `empresa` y `correo` deben resolverse desde sesion HTTP o claims del servidor antes de consumir la API; no confiar en `sessionStorage` del navegador como fuente final de contexto tenant.
- La API define qué listas son ejecutables; el frontend solo las solicita y las presenta.
- Una pantalla de operación no debe consumir directamente el catálogo general de diseño cuando sus reglas de negocio sean distintas.
- Está prohibido mostrar mensajes técnicos al usuario final.
- No modificar esquema, tablas ni estados persistidos sin autorización expresa.
- Desde el 2026-07-20 quedan pausados R3 y cualquier cambio adicional de `Inspección en campo` hasta definir la arquitectura completa de `Operadores`.
- El bloqueo real de acceso del login actual depende de `Usuarios/{uid}.status` en Firebase Realtime Database; `Usuarios.Estatus` en SQL no basta por sí solo para negar login.
- El modelo interno vigente de usuario es de sucursal única por `Usuarios.IdSucursal`; no asumir multisucursal real sin una definición explícita de autorización y modelo.

## Patron CheckApp

- `Patron CheckApp` es el estandar oficial de UX/UI del proyecto y debe leerse antes de modificar pantallas con impacto visual o flujos operativos.
- Para homologaciones nuevas, `/ProductosServicios/Index` es el Golden Master literal y debe auditarse mediante `inspector/docs/pattern/PATRON_CHECKAPP_GOLDEN_MASTER_COMPONENT_MATRIX_20260917.md` antes de implementar. Si el formulario es catalogo simple, usar el quick-add `Nueva categoria` como referencia especifica.
- El flujo obligatorio es:
  - auditar funcionalidad existente
  - auditar responsive
  - auditar consistencia CheckApp
  - implementar de forma quirurgica
  - validar build y regresion del flujo principal
  - documentar evidencia y riesgos
- La auditoria minima debe cubrir:
  - contratos y comportamiento actual
  - estados loading, empty y error
  - desktop, tablet y movil
  - accesibilidad basica de foco, contraste y targets tactiles
- Toda implementacion nueva debe usar los tokens CSS definidos por el Patron CheckApp en `docs/ui/PATRON_CHECKAPP.md`.
- Estan prohibidos colores hardcodeados en vistas, scripts de render y hojas de estilo nuevas cuando exista token equivalente.
- Los grids nuevos o intervenidos deben converger a `CheckAppDynamicGrid` y no crear inicializaciones aisladas de DataTables con look-and-feel local.
- Los paneles de filtros plegables deben usar `CheckAppFilterAccordion` o mantener su misma filosofia de resumen visible, apertura segura y persistencia de contexto.
- Regla visual global obligatoria para el Patron CheckApp:
  - todo icono contenido en un boton primario con fondo rojo debe renderizarse en `#FAFAFA`
  - nunca debe heredar gris, muted, secondary ni otro color que reduzca su contraste
  - esta regla aplica a cualquier pantalla nueva o modificada que utilice el Patron CheckApp
- Responsive no es opcional:
  - sin overflow horizontal accidental
  - filtros y acciones principales visibles
  - grids convertibles a lectura movil
- No romper funcionalidad aprobada:
  - no mover logica de negocio al frontend
  - no cambiar contratos ni persistencia sin instruccion expresa
  - no degradar permisos, sesion o contexto tenant
- Documentacion fuente del patron:
  - `docs/ui/PATRON_CHECKAPP.md`
  - `docs/ui/PATRON_CHECKAPP_PRO.md`
  - `docs/ui/PATRON_CHECKAPP_SECUNDARIO.md`
  - `docs/ui/USO_PATRON_CHECKAPP.md`

## Ultima certificacion local

- Certificacion frontend -> API local validada el 2026-07-17 con frontend en `http://localhost:5200` y API en `http://localhost:5127`.

## Ruta paralela BL26 activa

- Se habilito la ruta aislada `http://localhost:5200/ContestarLista/RecoleccionesBL26` para la fase R0 + R1 de Recolecciones BL26.
- Esta ruta convive con `http://localhost:5200/ContestarLista/Index` y no debe reutilizar ni modificar el JS legacy salvo aprobacion expresa.
- La implementacion BL26 debe privilegiar archivos propios y cambios minimos en el controlador para reducir regresion.
- El menu real se construye en `HomeController.BuildMenu`; cualquier alta visual de BL26 en navegacion debe hacerse ahi y no en `_Layout.cshtml`.
- `Recolecciones BL26` reutiliza el permiso legacy `02001000` de `Nueva`; no se deben crear permisos o roles nuevos solo para exponer la ruta.
- Estado local certificado el `2026-07-17`:
  - submenu `Recolecciones` conserva `Nueva`, `Listado` y `Detalle`
  - se agrego `Recolecciones BL26` como cuarta opcion visible
  - el grupo queda expandido y BL26 activo al entrar a `/ContestarLista/RecoleccionesBL26`
  - con la sesion autenticada de QA las sucursales retornaron vacias desde frontend y API, por lo que la certificacion funcional completa queda bloqueada sin tocar datos
- Auditoria de trazabilidad del `idEmpresa` el `2026-07-17`:
  - el `idEmpresa` de la sesion auditada proviene de Firebase Realtime Database `Conexiones/{empresa}` y no del token de Firebase Authentication
  - BL26 ya rehace contexto tenant desde sesion HTTP
  - Legacy mantiene endpoints que todavia reciben `idEmpresa` y `cadena` desde `sessionStorage`, lo cual se considera una deuda de seguridad a corregir de forma controlada
- Diagnostico y correccion de catalogos globales el `2026-07-17`:
  - `CategoriasABC`, `SubcategoriasABC` y `CreadorListaBL26` dependian de los WS globales `ObtenerCategorias` y `ObtenerSubcategorias`
  - la causa real era `notas = NULL` en filas activas de catalogo
  - el backend local fue endurecido para tolerar `NULL` en `Notas` sin cambiar datos ni esquema
  - resultado validado:
    - `Categorias/GetData` regreso `28` registros
    - `Subcategorias/GetData` regreso `26` registros
    - `Listas/GetCategoriasComboBox` regreso `28` opciones
    - `Listas/GetSubcategoriasComboBox` regreso `26` opciones
- Reinicio operativo mas reciente del frontend local:
  - proceso sustituido: PID `24858`
  - proceso final activo: PID `26568`
  - comando activo: `/Users/denissemendiola/dev/CheckList_Original/checklist/bin/Debug/net8.0/checklist --urls=http://localhost:5200`
- Auditoria operativa previa a R2 del `2026-07-17`:
  - se retiraron textos visibles tecnicos en la ruta de inspeccion y en las opciones nuevas de menu
  - reemplazos visibles aplicados:
    - `Nueva (BL26)` -> `Nueva (editor)`
    - `Recolecciones BL26` -> `Inspeccion en campo`
    - mensajes con `API local`, `sprint`, `primer render funcional` y `ruta paralela` -> mensajes operativos orientados al usuario
  - reglas reales confirmadas desde frontend + backend:
    - categorias visibles en catalogo: `28`
    - subcategorias visibles en catalogo: `26`
    - ambas se cargan por empresa y `borrado = 0`
    - `CreadorListaBL26` consume categorias y subcategorias como catalogos globales independientes; no existe filtro por categoria en el contrato actual
    - `RecoleccionesBL26` no expone selectores de categoria/subcategoria; solo las muestra dentro de preguntas activas de la lista
  - riesgo documentado para R2:
    - el combo de listas de recolecciones sigue heredando listas cerradas no ejecutables desde un endpoint legacy compartido
    - no se corrigio en esta pasada para evitar impacto lateral en flujos legacy sin autorizacion expresa
  - cierre controlado de R1:
    - `Inspección en campo` ya no consume el endpoint compartido de listas
    - la ruta nueva debe usar exclusivamente un proxy aislado hacia la operación local de listas ejecutables
- Auditoria de persistencia R3 del `2026-07-18`:
  - el modelo legacy de respuestas persiste detalle por fila en `ListasRespuestas` y agrupa por `evento`
  - `evento` se genera hoy del lado cliente en el flujo legacy
  - no existe una cabecera persistente de ejecucion para distinguir `abierta`, `en proceso` o `terminada`
  - no existe garantia nativa para:
    - recuperar una inspeccion abierta desde otra sesion o dispositivo
    - evitar ejecuciones duplicadas
    - actualizar una respuesta ya guardada sin insertar otra fila
  - mientras no exista autorizacion expresa del Product Owner para ampliar el modelo o agregar identidad persistente de ejecucion, `RecoleccionesBL26` no debe implementar persistencia real usando heuristicas ni almacenamiento del navegador
- Propuesta tecnica R3 pendiente de autorizacion del `2026-07-18`:
  - si el Product Owner autoriza persistencia real, la identidad de ejecucion debe ser generada y controlada por la API
  - `evento` debe conservarse solo como compatibilidad de resultados legacy y no como identidad principal de la nueva inspeccion en campo
- Certificacion previa del cambio de esquema R3 del `2026-07-18`:
  - la arquitectura de persistencia fue aprobada en principio por el Product Owner
  - la autorizacion final de esquema sigue pendiente
  - se prepararon scripts exactos de avance y rollback solo como propuesta documental
  - no se ejecutaron scripts ni cambios sobre la base
- Auditoria de Operadores del `2026-07-20`:
  - existe autorregistro público por empresa mediante token en `LoginController.Registraru`
  - `Inspección en campo` sigue reutilizando el permiso legacy `02001000` y no tiene todavía un permiso exclusivo
  - las listas ejecutables de BL26 siguen siendo por empresa y ejecutabilidad; no hay restricción actual por operador programado
  - antes de crear `Ajustes -> Operadores` debe definirse:
    - permiso exclusivo o política server-side para el módulo
    - sucursal única vs multisucursal
    - fuente real de listas asignadas
- Paquete C de Operadores ejecutado el `2026-07-20`:
  - el modelo legacy real no usa tablas separadas de permisos ni menú; `Inspección en campo` queda representado en `dbo.Roles.Permisos`
  - se creó el permiso exclusivo `02005000` para `/ContestarLista/RecoleccionesBL26`
  - se creó `Operador Base` solo para empresas activas detectadas en `dbo.Empresa`
  - la transición quedó compatible con `02001000 OR 02005000`, sin retirar acceso legacy
  - evidencia actual en base:
    - respaldo `dbo.Roles_BKP_OPERADORES_C_20260720_130454`
    - `1` rol base insertado
  - Paquete D sigue pendiente
- Fase O1 de Operadores implementada el `2026-07-20`:
  - se creó la ruta administrativa `/Operadores/Index` reutilizando el permiso existente `04001001`
  - el CRUD opera solo sobre `dbo.OperadoresPerfil`; no crea cuentas Firebase, no modifica `dbo.Usuarios` y no cambia esquema
  - el acceso nuevo a `RecoleccionesBL26` usa `02005000` desde `idRolOperador` + perfil activo, manteniendo compatibilidad con `02001000`
  - el menú puede mostrar `Inspección en campo` por perfil operador aunque `Usuarios.idRol` no tenga `02005000`
  - QA local:
    - `UMBRELLA CORP` tiene candidato elegible pero sin rol `02005000`
    - la empresa con `Operador Base` no tiene usuarios candidatos
    - `OperadoresPerfil` cerró con `0` filas
- Certificación positiva O1 de Operadores cerrada el `2026-07-20`:
  - respaldo creado: `dbo.Roles_BKP_OPERADORES_O1QA_20260720_151016`
  - `UMBRELLA CORP` recibió `Operador Base` con permiso operativo exclusivo `02005000`
  - la candidata `Excella Gionne Gionne` fue dada de alta temporalmente, validada en API para alta, duplicado, filtros, edición, suspensión y reactivación
  - el perfil temporal fue eliminado al cierre; `OperadoresPerfil` y `ListasOperadoresAsignaciones` volvieron a `0`
  - ajuste puntual de frontend:
    - `/Operadores/Index` ahora hidrata `idEmpresa`, `cadena`, `empresa` y `correo` desde sesión HTTP/claims para evitar falla por pestaña nueva
  - limitación real:
    - el modal `Se inició sesión en otro dispositivo con su usuario` expulsó la sesión visual antes de cerrar todo el CRUD desde navegador
    - la certificación funcional final quedó completada por API local controlada sin tocar `Usuarios` ni `Firebase`

## Patron CheckApp

- Desde el `2026-07-24` existe implementación técnica oficial inicial del Patrón CheckApp para `ASP.NET Core MVC`, `Razor`, `jQuery`, `Bootstrap` y `DataTables`.
- Los artefactos base oficiales son:
  - `checklist/wwwroot/css/checkapp-theme.css`
  - `checklist/wwwroot/js/checkapp-ui.js`
  - `docs/ui/CHECKAPP_COMPONENTES.md`
- La primera implementación real del patrón es el módulo `Activos`.
- Cuando una nueva pantalla adopte el patrón, debe reutilizar `CheckAppDynamicGrid` y `CheckAppFilterAccordion`; no crear variantes locales paralelas salvo autorización expresa.

## Regla documental permanente

- Todo trabajo, decisión de Product Owner, regla de negocio, restricción, arquitectura, estado de QA, funcionalidad aprobada, brecha pendiente y cierre de etapa del proyecto debe registrarse en `AGENTS.md` y `CLAUDE.md` dentro de la misma iteración.
- `AGENTS.md` y `CLAUDE.md` deben mantenerse sincronizados y no pueden contradecirse.
- Si una corrida solo confirma el estado real de una funcionalidad, ese resultado también debe quedar asentado en ambos documentos.

## Productos y Servicios

- TICKET 09 — `Presentaciones de venta` FASE 2 implementada el `2026-09-03`:
  - pre-check SQL: `UX_ProductosServicios_Empresa_Id` único en `(idEmpresa, id)`; tabla y FK compuesta creadas
  - inicialización: `5` candidatos y `5` presentaciones iniciales creadas, sin duplicados ni cambios a precios, inventario o históricos
  - API transaccional para CRUD/baja lógica, predeterminada única y sincronización `PrecioPublico` ↔ predeterminada; productos únicamente y tenant resuelto en servidor
  - bloqueo de cambio de unidad con presentaciones adicionales; motor exacto con escala decimal real y límite de `100000` unidades normalizadas
  - motor QA local PASS: `1, 6, 7, 10, 12, 16, 20`, imposible y tela `150 cm = $95`; build API/frontend y sintaxis JS PASS
  - UI compacta y modal en `Precios y Costos`; servicios y precio unitario quedan fuera de este flujo
  - pendiente: QA visual autenticada CRUD/multitenant/responsive; los procesos locales preexistentes se preservaron
  - POS, ventas, inventario E2E y Ticket 08: sin cambios.
- TICKET 09 — certificación real previa a QA PO, `2026-09-03`:
  - auditoría SQL de solo lectura: productos activos `5`, con unidad `5`, con precio público válido `5`; presentaciones iniciales `5`, correctas `5`, predeterminadas inválidas `0`, duplicados `0`
  - el histórico previo de candidatos corresponde a esos mismos `5` productos; después de inicializar, candidatos pendientes `0`
  - evidencia de procesos: `POST /api/ProductosServicios/CalcularPresentacionesVentaProductoServicio` en `5127` devuelve `404` y la ruta MVC nueva en `5200` devuelve `404`
  - dictamen operativo: `LOS PROCESOS PREEXISTENTES NO TIENEN CARGADA FASE 2 — SE REQUIERE AUTORIZACIÓN PARA REINICIAR`
  - no se reiniciaron ni terminaron procesos, no se ejecutó SQL estructural adicional y no se alteraron datos QA.
- TICKET 09 — reinicio autorizado para certificación, `2026-09-03`:
  - PIDs anteriores registrados en la auditoría previa: frontend `37965/37966`, API `37967/37968`; ya no existían al aplicar la autorización
  - servicios nuevos iniciados desde el workspace actual: frontend PID `39900` en `5200`, API PID `39891` en `5127`
  - verificación inequívoca: el contrato nuevo `CalcularPresentacionesVentaProductoServicio` en `5127` responde `401` sin contexto, no `404`; Fase 2 quedó cargada
  - la sesión autenticada no sobrevivió al reinicio: `ProductosServicios/Index` redirige a `Login/Index`
  - ambos servicios permanecen funcionando; QA visual queda detenida hasta que el Product Owner haga login manualmente, sin usar credenciales ni usuarios alternos.
- TICKET 09 — `Presentaciones de venta` auditado en `FASE 1` el `2026-09-03`.
- Dictamen oficial vigente:
  - `PROPUESTA PRESENTACIONES DE VENTA — PENDIENTE APROBACIÓN PO`
- Hallazgos reales de auditoría:
  - la unidad base actual `ProductosServicios.idUnidadMedida` sí se reutiliza como base de inventario
  - `ProductosServiciosUnidadesMedida.PermiteDecimales` ya existe y debe seguir siendo la fuente de verdad para cantidades decimales
  - no existe hoy tabla, DTO, endpoint ni UI persistente para `Presentaciones de venta`
  - `PrecioPublico` sigue siendo un precio base único consumido por listado, detalle, ficha, PDF y consumidores comerciales del producto base
  - `Precio unitario` existe y se conserva como concepto separado; no debe mezclarse con presentaciones de venta
  - `Variantes` ya es un modelo independiente y no debe reutilizarse para presentaciones sin nueva decisión del Product Owner
- Decisión técnica propuesta para `FASE 2`, aún sin implementar:
  - crear tabla hija `dbo.ProductosServiciosPresentacionesVenta`
  - sincronizar transaccionalmente `ProductosServicios.PrecioPublico` con la presentación predeterminada
  - resolver el motor automático en backend con cobertura exacta y optimización por menor total
  - bloquear cambio directo de unidad base cuando ya existan presentaciones activas hasta contar con flujo explícito de migración
- Restricción operativa del ticket:
  - esta iteración es solo auditoría y propuesta
  - no se modificó código funcional
  - no se ejecutó SQL
  - no se modificó `POS`
  - no se modificó `Ticket 08`
- Documento base de esta auditoría:
  - `docs/productos-servicios/TICKET_09_PRESENTACIONES_VENTA_AUDITORIA_FASE1_2026-09-03.md`
- TICKET 07.1 — Cierre por QA del Product Owner registrado el `2026-08-25`.
- Dictamen oficial vigente:
  - `TICKET 07.1 CERRADO POR QA DEL PRODUCT OWNER — DOCUMENTACIÓN ACTUALIZADA`
- Alcance funcional aprobado por QA manual del Product Owner:
  - `Producto > Editar` abre correctamente
  - datos existentes cargan correctamente
  - `Peso del producto` carga y persiste
  - `Paquete` carga y persiste
  - `Peso físico total` correcto
  - `Peso volumétrico` correcto
  - `Peso facturable` correcto
  - `Guardar` funciona
  - `F5 + Editar` conserva información
  - la `Ficha técnica` muestra correctamente los valores logísticos
  - el `PDF` funciona
  - `Servicio` sigue respetando `Ticket 04` y no muestra logística no aplicable
  - `Ticket 06` permanece intacto
  - `Tags` intactos
  - `Variantes` intactas
- Regla logística aprobada y congelada desde el `2026-08-25`:
  - factor volumétrico aprobado: `5000`
  - `Peso físico total = PesoKg + PesoEmpaqueVacioKg`
  - `Peso volumétrico = (LargoCm × AnchoCm × AltoCm) / 5000`
  - `Peso facturable = MAX(PesoFisicoTotalKg, PesoVolumetricoKg)`
  - los valores derivados `NO` se persisten
  - la fuente de verdad oficial es `backend`
  - la UI solo puede previsualizar, sin reemplazar la regla server-side
- Fuente logística vigente del módulo:
  - peso de producto: `ProductosServicios.PesoKg`
  - peso vacío del empaque: `ProductosServiciosPaquetes.PesoEmpaqueVacioKg`
  - dimensiones logísticas: `ProductosServiciosPaquetes.LargoCm`, `AnchoCm`, `AltoCm`
- Restricción documental obligatoria:
  - no reabrir `Ticket 03`, `Ticket 04`, `Ticket 05`, `Ticket 06` ni `Ticket 07` Ficha Técnica por este cierre
  - no modificar código ni SQL de `Ticket 07.1` sin nueva instrucción del Product Owner
- TICKET 05 — Cierre definitivo por Product Owner registrado el `2026-08-25`.
- Dictamen oficial vigente:
  - `TICKET 05 CERRADO POR PRODUCT OWNER — 100% APROBADO Y CONGELADO`
- Alcance final certificado por QA manual del Product Owner:
  - `CRUD` de catálogos de `Activos` aprobado
  - `readonly` y conservación de código aprobados
  - consecutivos server-side y cancelación sin consumo de código aprobados
  - integridad multitenant aprobada
  - validaciones de catálogos aprobadas
  - combos consumidores y altas rápidas aprobados
  - homologación visual de catálogos de `Productos y Servicios` aprobada
  - modales `quick-add` homologados aprobados
  - microajuste final de `Unidad de medida` aprobado
  - microajuste final de `Colección` aprobado
- Estado aprobado por Product Owner el `2026-08-25`:
  - `Unidad CRUD` distribución visual: aprobada
  - `Unidad quick-add` distribución visual: aprobada
  - `Unidad CRUD` y `quick-add` homologados: aprobado
  - guardado de `Unidad`: aprobado
  - `Colección quick-add` distribución visual: aprobada
  - guardado de `Colección`: aprobado
  - la nueva `Colección` queda seleccionada: aprobado
- Congelamiento obligatorio desde el `2026-08-25`:
  - no modificar el diseño CRUD de los catálogos de `Activos`
  - no modificar el diseño homologado de catálogos de `Productos y Servicios`
  - no modificar modales `quick-add` homologados
  - no modificar generación automática de códigos
  - no modificar códigos `readonly`
  - no modificar consecutivos server-side
  - no modificar cancelación sin consumo de código
  - no modificar integridad multitenant
  - no modificar validaciones de catálogos
  - no modificar combos ni altas rápidas certificadas
  - no reabrir ajustes finales de `Unidad de medida`
  - no reabrir ajuste final de `Colección`
  - no modificar código, SQL ni ejecutar nuevas pruebas funcionales de `Ticket 05` sin autorización expresa
- TICKET 03 — Última corrección definitiva auditada el `2026-08-21`.
- Resultado real de la iteración:
  - `Atributos` quedó corregido en UI estilo SKNC:
    - encabezado sin botones funcionales
    - fila compacta con `Atributo [+]` y `Elemento [+]`
    - `Elemento` y su `[+]` permanecen deshabilitados hasta seleccionar atributo
    - el modal de `Nuevo elemento` quedó contextual con atributo solo lectura
    - en UI real se validó que `Sabor` solo muestra `Fresa/Chocolate` y `Material` solo muestra `Acero`
    - en UI real se guardó y reabrió la persistencia final `Sabor -> Fresa` y `Material -> Acero`
  - `Variantes` quedó corregido en UI estilo Shopify:
    - encabezado sin botones funcionales
    - se eliminó la UX de `Generar variantes`
    - el editor inline mantiene foco al agregar valores
    - la matriz se recalcula en tiempo real sin depender de un botón manual
    - en UI real se validó:
      - `Talla = CH/M/G` -> `3` variantes
      - `Talla = CH/M` + `Color = Negro/Blanco` -> `4` variantes en orden `CH/Negro`, `CH/Blanco`, `M/Negro`, `M/Blanco`
      - al eliminar `Blanco` sobreviven `CH/Negro` y `M/Negro`
      - la persistencia final reabierta conserva `CH/Negro = 411` y `M/Negro = 421`
  - `Multimedia` no presentó regresión visible en UI real:
    - `0` fotos
    - `1` video (`default.mp4`)
    - `1` documento (`qa-doc-t03.pdf`)
  - Defecto real pendiente que impide certificación:
    - la tabla de `Variantes` sigue sin columna/flujo de `Imagen`
    - la UI real no permite `Agregar/Cambiar imagen` por fila de variante
    - el contrato activo y el modelo local de `ProductosServiciosVariantes` no exponen `ImagenUrl/ImagenNombre` por variante
- Dictamen real del `2026-08-21`:
  - `TICKET 03 SIGUE FALLANDO — falta imagen propia por variante obligatoria en la matriz; hoy la variante no tiene columna ni persistencia de imagen independiente de la multimedia general del ProductoServicio.`
- TICKET 03 — Reimplementación controlada cerrada técnicamente el `2026-08-21`.
- Regla obligatoria del ticket:
  - `Inventario` ya estaba aprobado y no se volvió a rediseñar ni a remezclar con atributos o variantes.
  - `Atributos` y `Variantes` deben ser dos capacidades distintas en UI, flujo, semántica, persistencia y generación.
  - `Multimedia` debía auditarse y certificarse sobre su dueño real antes de proponer cambios.
- Auditoría funcional obligatoria completada:
  - Legacy auditado en `/Users/denissemendiola/dev/skncCreator/skncCreator`.
  - Vista legacy `Views/Productos/Index.cshtml` confirma modal de `Atributos` con dependencia `Atributo -> Elemento`.
  - JS legacy `Scripts/Productos/productos.js` confirma carga dependiente de elementos por atributo y asociación descriptiva al producto.
  - Controller legacy `Controllers/ProductosController.cs` confirma persistencia descriptiva vía `FCCatalogosProd`, no matriz de variantes.
  - Regla heredada de SKNC:
    - primero existe el atributo
    - después existen sus elementos dependientes
    - el producto se asocia a `Atributo -> Elemento`
    - esa asociación no genera precio, inventario ni combinaciones
- Causa raíz real del Ticket 03:
  - CheckApp mezclaba el editor descriptivo de atributos con la generación comercial de variantes.
  - `Variantes` quedó acoplado a `ProductosServiciosAtributos` cuando debía operar como configuración propia del producto al estilo Shopify.
- Reimplementación final aplicada:
  - `Configuración de atributos` quedó homologada a SKNC:
    - selección de atributo existente
    - carga dependiente solo de sus elementos
    - selección múltiple de elementos por asociación
    - alta rápida de `Atributo`
    - alta rápida de `Elemento` vinculada obligatoriamente al atributo seleccionado
    - persistencia real `ProductoServicio -> Atributo -> Elemento`
  - `Configuración de variantes` quedó separada de atributos:
    - inicia vacía con `Agregar opción`
    - cada opción tiene `Nombre` y `Valores`
    - la matriz se genera desde opciones de variante propias del producto
    - ya no depende de `ProductosServiciosAtributos`
  - Persistencia nueva de variantes:
    - `ProductosServiciosOpcionesVariante`
    - `ProductosServiciosOpcionesVarianteValores`
    - `ProductosServiciosVariantes`
    - `ProductosServiciosVarianteValores` ahora soporta referencias a opción/valor de variante sin romper compatibilidad con columnas legacy
  - MVC + API nuevos o ajustados:
    - `GuardarValorAtributoProductoServicio`
    - `ObtenerValoresAtributoProductoServicio`
    - detalle de producto ahora carga también `opcionesVariante`
  - Multimedia auditada y certificada como módulo propio de `ProductosServicios`:
    - tabla real `ProductosServiciosMultimedia`
    - FK funcional `idProductoServicio`
    - paths reales:
      - temporal `${empresa}/ProductosServicios/Temporal/{operacion}/{tipo}`
      - final `${empresa}/ProductosServicios/{productoId}/Fotos|Video|Documentos`
    - no depende de `Activos`, `idActivo` ni `ActivosController`
- Validación técnica del `2026-08-21`:
  - `node --check inspector/checklist/wwwroot/js/ProductosServicios/ProductosServicios.js` sin error
  - `dotnet build inspector/checklist/checklist.csproj` con `0` errores y warnings preexistentes
  - `dotnet build inspectorapi/checklistWs/checklistWs.csproj` con `0` errores y warnings preexistentes
- Estado real de QA:
  - la corrida automática previa quedó bloqueada por sesión autenticada redirigida a `Login/Index`
  - el bloqueo fue de sesión QA y no de compilación ni de arquitectura del módulo
  - el ticket queda listo para QA manual de Denisse con atributos y variantes ya separados conceptualmente y en persistencia
- Microcorrección de alta rápida auditada el `2026-08-20` para `Colección`, con revisión acotada del mismo patrón en `Paquete` y `Atributo`.
- Causa raíz confirmada:
  - el frontend trataba cualquier `200 OK` como éxito aunque la respuesta llegara vacía o sin entidad válida
  - el modal se cerraba y mostraba éxito antes de confirmar persistencia real y presencia del item en el combo
- Corrección aplicada:
  - la API de altas rápidas devuelve la entidad creada con identificador válido para `Colección`, `Paquete` y `Atributo`
  - el frontend solo cierra el modal y muestra éxito cuando recibe entidad válida y el combo confirma el item creado/seleccionable
  - si la respuesta es vacía, ambigua o inválida, el modal permanece abierto, conserva la captura y muestra error funcional
- Regla global obligatoria para altas rápidas:
  - `No mostrar éxito ni cerrar modal hasta confirmar persistencia real y obtener entidad válida.`
- QA final acotado de `Productos y Servicios` ejecutado el `2026-08-20`:
  - variantes simples certificadas con `3` resultados `CH`, `M` y `G`, sin duplicados y con persistencia SQL validada
  - variantes combinadas certificadas con `4` combinaciones `CH / Negro`, `M / Negro`, `CH / Blanco` y `M / Blanco`, con precios por variante persistidos sin pisar el precio base
  - `QA-SERVICIO-AMPLIADO-20260819` reabrió correctamente con estatus, colección, precios, SAT y `Producto físico = No`
  - registros históricos previos a la ampliación cargan y siguen siendo editables con `null/default` seguros
  - regresión transversal breve validada en navegador real autenticado para `Home`, `Roles y Permisos`, `Cotizaciones`, `Órdenes de compra`, `ContestarLista` y `Activos`, sin `404` ni `500` visibles
  - multimedia validó persistencia real en Firebase para `1 foto`, `1 video` y `1 documento`, con metadatos y contadores reflejados en API y listado
- Cierre documental definitivo del `TICKET 02` registrado el `2026-08-21` por QA manual final del Product Owner:
  - `Ticket 01` quedó previamente aprobado
  - `Configuración comercial 2+1+1+1+1` quedó aprobada
  - `placeholders` monetarios quedaron aprobados
  - `Precio unitario` quedó aprobado
  - `SAT` quedó aprobado
  - `Configuración física` quedó aprobada
  - `Logística/Paquete` quedó aprobada
  - las altas rápidas de `Categoría`, `Marca`, `Colección` y `Unidad` quedaron corregidas
  - las validaciones distinguen exactamente `código/número` vs `nombre`
  - el backend impide nuevos duplicados lógicos
  - causa raíz real de `Select2` confirmada:
    - `dropdownParent` incorrecto provocaba superposición y autoselección
    - `clear` dejaba el dropdown abierto
  - corrección definitiva aplicada y aprobada en QA:
    - `dropdownParent` normalizado a `.modal-body`
    - `clear` limpia y cierra
    - `seleccionar -> X -> reseleccionar` quedó estable
  - `Tipo` ya no se fuerza automáticamente a `Producto` al abrir `Nuevo`
  - no modificar los backlogs congelados
  - no avanzar a `Ticket 03` hasta nueva instrucción del Product Owner
- TICKET 02 — Diseño y Validaciones ejecutado el `2026-08-21` con alcance acotado a `Categoría`, `Marca`, `Colección`, `Unidad`, `Configuración comercial`, `SAT` y `Paquete`.
- Política UX obligatoria para altas rápidas y modales catalogo desde `2026-08-21`:
  - validar obligatorios conocidos antes de POST con mensaje específico por catálogo
  - si backend responde error funcional, el modal permanece abierto, conserva captura, no refresca combos y no muestra éxito
  - no mostrar `Bad Request`, `500`, SQL ni mensajes técnicos al usuario final
  - no cerrar modal ni anunciar éxito hasta confirmar persistencia real y selección del item creado
- Hallazgos reales documentados del ticket:
  - `Categoría`, `Marca` y `Unidad` validan duplicado real por `Código` en API; no se encontró regla backend activa de duplicado por `Nombre`
  - `Colección` valida duplicado real por `Número`
  - `Paquete` ahora expone y usa `EsPredeterminado`, dimensiones y `PesoEmpaqueVacioKg` en el combo para identificación funcional
- Modelo final de `Precio unitario` vigente desde `2026-08-21`:
  - SQL existente reutilizado sin cambio de esquema: `PrecioUnitarioMonto`, `PrecioUnitarioBaseCantidad`, `PrecioUnitarioUnidad`
  - la UI ya no muestra tres inputs sueltos en desktop; usa editor compacto en español con `Importe total`, `Medida base`, `Unidad base`, `Limpiar`, `Cancelar` y `Aceptar`
  - si se captura cualquier parte del precio unitario, deben existir las tres piezas; backend y frontend validan completitud
- Fuente real SAT auditada en solo lectura el `2026-08-21`:
  - `Raramuri.blzr/Components/Pages/ProductosClavesSat.razor` consume `_opcionesProd` y `_opcionesUnidad`
  - `sazapi/Endpoints/Program.Endpoints.Productos.cs` usa endpoint `GET /productos/claves-sat/catalogos`
  - la fuente final es API externa de catálogos SAT con rutas `GetClaveProdServ4` y `GetTodoClaveUnidad`
  - CheckApp no llama `sazapi` desde navegador; el flujo final es `Frontend -> MVC -> API CheckApp -> catálogo SAT externo`
  - `Clave unidad SAT` debe conservar `H87` como opción segura por defecto cuando no exista otra selección
- Distinción logística obligatoria desde `2026-08-21`:
  - `PesoKg` en producto significa peso real del producto
  - `PesoEmpaqueVacioKg` pertenece al paquete
  - las dimensiones visibles del paquete viven en el catálogo `ProductosServiciosPaquetes`
  - las dimensiones del producto se conservan por compatibilidad backend, pero se ocultan en esta fase de UI por resultar redundantes frente al modelo auditado
- Comportamiento funcional de paquete predeterminado confirmado el `2026-08-21`:
  - el backend ya persistía `EsPredeterminado` con ámbito empresa
  - al marcar otro paquete predeterminado, la API limpia el predeterminado previo en la misma empresa
  - el frontend debe preferir el paquete predeterminado al alta de producto físico nuevo cuando exista y el selector siga vacío

- TICKET 01 — Diseño ProductosServicios ejecutado el `2026-08-20` con alcance estrictamente visual sobre `Views/ProductosServicios/Index.cshtml`, `wwwroot/css/ProductosServicios/ProductosServicios.css` y `wwwroot/js/ProductosServicios/ProductosServicios.js`.
- Reglas obligatorias del ticket:
  - no tocar backend, API, SQL, Firebase, contratos, catálogos ni persistencia
  - conservar intacta la lógica funcional existente, incluyendo `¿Es producto físico?`, inventario, atributos, variantes y multimedia
  - reutilizar el patrón real de colapsables de `Cotizaciones/Nueva`, sin introducir dependencias nuevas
- Cambios UX/UI aplicados:
  - el bloque superior del modal ahora usa retícula desktop de `6` columnas
  - `Imagen principal` ocupa `2` columnas y termina visualmente al cierre de `Descripción`
  - fila 01: `Tipo | Nombre`
  - fila 02: `Estatus | Código | Tag`
  - fila 03: `Descripción`
  - fila 04: `Categoría | Marca | Colección`
  - `Configuración comercial`, `Datos fiscales y de facturación`, `Configuración física y de control`, `Peso, dimensiones y paquete`, `Configuración de inventario`, `Configuración de atributos`, `Matriz de variantes` y `Evidencia del producto o servicio` quedaron en secciones colapsables compactas
- Validación técnica del ticket:
  - `node --check checklist/wwwroot/js/ProductosServicios/ProductosServicios.js` cerró sin error
  - `dotnet build checklist/checklist.csproj` cerró con `0` errores y warnings preexistentes del proyecto
- Estado operativo local al cierre:
  - MVC `localhost:5200` activo en PID `56251`
  - API `localhost:5127` activa en PID `56250`
- Bloqueo real de QA visual automática en esta corrida:
  - la ruta `http://localhost:5200/ProductosServicios/Index` redirigió a login en la sesión de navegador automatizada disponible
  - no se reutilizó una sesión autenticada existente ni se solicitaron credenciales al Product Owner
  - por lo tanto, la validación visual final del modal autenticado queda pendiente de QA manual de Denisse
- TICKET 01 — Microcorrección QA Manual ejecutada el `2026-08-21` con alcance solo UX/UI sobre:
  - `checklist/Views/ProductosServicios/Index.cshtml`
  - `checklist/wwwroot/css/ProductosServicios/ProductosServicios.css`
  - `checklist/wwwroot/js/ProductosServicios/ProductosServicios.js`
  - `AGENTS.md`
  - `CLAUDE.md`
- Reglas de la microcorrección:
  - `Información general` debe existir como card colapsable
  - `Información general` inicia abierta
  - `Configuración comercial` inicia abierta
  - `Datos fiscales`, `Configuración física y de control`, `Peso, dimensiones y paquete`, `Inventario`, `Atributos`, `Variantes` y `Evidencia` inician cerradas
  - el encabezado completo de cada sección del modal es zona clicable
  - colapsar o expandir no modifica estado funcional ni dispara requests
- Cambios aplicados:
  - el bloque `Imagen principal -> Colección` quedó encapsulado dentro de la card `Información general`
  - se conservó intacta la retícula aprobada de `6` columnas
  - el patrón de colapsables del modal ahora admite clic y teclado sobre el encabezado completo, manteniendo el indicador derecho `Expandir / Contraer`
- Validación técnica de la microcorrección:
  - `node --check checklist/wwwroot/js/ProductosServicios/ProductosServicios.js` OK
  - `dotnet build checklist/checklist.csproj` OK con `0` errores y warnings preexistentes
  - defectos reales reproducidos y corregidos dentro de la misma corrida:
    - el API aceptaba `idAtributoValor` ajeno/cruzado en variantes; ahora rechaza referencias que no pertenezcan al atributo y empresa activos
    - al eliminar toda la multimedia el guardado fallaba por `STRING_SPLIT` vacío; ahora desactiva correctamente todas las evidencias cuando la lista final queda vacía
  - cobertura pendiente no clasificada como defecto real:
    - validación visual manual de responsive real `768` y `390` en la sesión autenticada
    - validación visual manual de preview/mensajes UI de multimedia en navegador, limitada en esta corrida por la superficie de automatización disponible

## Ajustes > Configuración > Correo saliente

- Desde el `2026-08-13`, `Ajustes > Configuración > Correo saliente` se define como un subsistema exclusivo para correo saliente de documentos de negocio.
- Su alcance funcional autorizado incluye únicamente:
  - cotizaciones
  - órdenes de compra
  - documentos comerciales u operativos destinados al cliente autorizados explícitamente por Product Owner
- No pertenece a la infraestructura base de autenticación ni al correo técnico interno.
- Debe permanecer aislado de:
  - `LoginController`
  - registro
  - recuperación de contraseña
  - Firebase Authentication
  - `MailRegistro`
  - `EmailServices` cuando opere como servicio compartido legacy de autenticación o correo base
  - `mail.supervisores.mx`
- La auditoría previa confirmó que el modelo actual basado en `MailRegistro` es global y compartido; ese hallazgo debe tratarse como evidencia de riesgo y no como invitación a reutilizar esa arquitectura para el nuevo módulo.
- Regla arquitectónica vigente:
  - el nuevo correo saliente documental debe tener persistencia, prueba y configuración aisladas por empresa

## Productos y Servicios

- Microcorrección bloqueante aplicada el `2026-08-19` exclusivamente sobre `http://localhost:5200/ProductosServicios/Index`, sin ampliar alcance a otros módulos ni backlog congelado.
- Defecto 1 auditado:
  - primera request real del bootstrap: `GET /ProductosServicios/ObtenerCombosProductosServicios`
  - causa raíz confirmada: el proxy MVC estaba reenviando `idEmpresa = 163` en query y firma, pero la API `ProductosServicios` exige `Guid`; la respuesta reproducible directa del host API fue `400 Bad Request` con `errors.idEmpresa[0] = "The value '163' is not valid."`
  - corrección aplicada:
    - el proxy MVC normaliza `idEmpresa` numérico legacy a `Guid` canónico `00000000-0000-0000-0000-000000000163`
    - el proxy JSON reescribe `idEmpresa` server-side antes de llamar a la API
    - el frontend ya no depende de `sessionStorage.idEmpresa` para construir payloads sensibles
- Defecto 2 corregido:
  - altas y guardados de `ProductoServicio`, catálogos rápidos, colección, paquete y atributo dejan de tomar `idEmpresa` desde navegador
  - la autoridad tenant queda en el backend MVC/API mediante sesión/claims y proxy firmado
- Defecto 3 corregido:
  - la matriz de variantes elimina `min-width: 980px`
  - en `390px` pasa a lectura apilada tipo card sin overflow horizontal accidental
- Endurecimiento adicional de error:
  - `fetchJson` ahora interpreta también `problem+json` y expone el primer mensaje útil de validación en lugar de caer en genérico
- Validación técnica ejecutada el `2026-08-19`:
  - `node --check checklist/wwwroot/js/ProductosServicios/ProductosServicios.js`: correcto
  - `dotnet build checklist/checklist.csproj`: correcto con warnings legacy preexistentes
  - `dotnet build inspectorapi/checklistWs/checklistWs.csproj`: correcto con warnings legacy preexistentes
- Riesgo/pendiente real:
  - queda pendiente una rerregresión manual autenticada en navegador contra procesos locales ya recargados para reconfirmar con sesión real los pasos `F5`, pestaña nueva y limpieza de `sessionStorage` sin cerrar sesión
- Rerregresión post-microcorrección ejecutada el `2026-08-20` en Chrome con sesión real autenticada de `denisse@checkapp.com.mx`:
  - `GET http://localhost:5200/ProductosServicios/Index` respondió `200`, pero la UI siguió mostrando `No fue posible cargar la información`
  - en DOM real:
    - `sessionStorage.idEmpresa = null`
    - grid `0 registros`
    - combos `Tipo`, `Categoría`, `Marca`, `Unidad`, `Estatus`, `Colección` y SAT sin opciones
  - `F5` y recarga en la misma pestaña mantuvieron el mismo estado bloqueado
  - la vista sí recibió contexto server-side en `#productos-servicios-context`:
    - `data-id-empresa = b17aaece-2b78-4e35-b554-9e694eeb15a7`
    - `data-empresa = 163`
    - `data-correo = denisse@checkapp.com.mx`
  - la primera request bloqueante del bootstrap se aisló contra API con firma equivalente al proxy MVC:
    - `GET /api/ProductosServicios/ObtenerCombosProductosServicios?idEmpresa=b17aaece-2b78-4e35-b554-9e694eeb15a7`
    - resultado `500 Internal Server Error`
    - payload saneado: `{"mensaje":"No fue posible cargar los catálogos del módulo."}`
  - evidencia adicional por catálogo:
    - `ObtenerCategoriasProductosServicios`, `ObtenerMarcasProductosServicios` y `ObtenerUnidadesMedidaProductosServicios` respondieron `200`
    - el fallo queda acotado al agregado de combos del bootstrap
  - auditoría de solo lectura a esquema activo `db_a883c3_checklist` confirmó causa raíz:
    - existen `ProductosServicios`, `ProductosServiciosCategorias`, `ProductosServiciosMarcas`, `ProductosServiciosUnidadesMedida`
    - faltan `ProductosServiciosColecciones`, `ProductosServiciosPaquetes`, `ProductosServiciosAtributos`, `ProductosServiciosAtributosValores`, `ProductosServiciosVariantes`, `ProductosServiciosMultimedia`
  - conclusión operativa:
    - el tenant server-side sí quedó endurecido
    - la pantalla sigue bloqueada porque `ObtenerCombosProductosServicios` no tolera ausencia de tablas nuevas opcionales en el esquema activo
    - no se modificó código durante esta corrida de QA
- Corrección SQL bloqueante ejecutada el `2026-08-20` para `ProductosServicios`:
  - se localizó y auditó el `UP` real en `inspectorapi/checklistWs/Scripts/productos-servicios-up.sql`
  - el `DOWN` correspondiente quedó identificado en `inspectorapi/checklistWs/Scripts/productos-servicios-down.sql` y no se ejecutó
  - la causa raíz quedó confirmada como desalineación entre la implementación ampliada y el esquema activo `db_a883c3_checklist`
  - durante la validación del `UP` apareció un defecto propio del script:
    - varias FK compuestas `(idEmpresa, id)` apuntaban a tablas nuevas sin llave candidata equivalente
    - se corrigió de forma mínima el mismo `UP` agregando índices únicos `UX_*_Empresa_Id` para `Colecciones`, `Paquetes`, `Atributos`, `AtributosValores`, `ProductoAtributos` y `Variantes`
  - el `UP` quedó aplicado con éxito contra la base activa y creó/alineó:
    - columnas nuevas en `ProductosServicios` para `PrecioComparacion`, precio unitario, SAT, control físico, dimensiones, serialización, `idColeccion` e `idPaquete`
    - tablas `ProductosServiciosColecciones`, `ProductosServiciosPaquetes`, `ProductosServiciosAtributos`, `ProductosServiciosAtributosValores`, `ProductosServiciosProductoAtributos`, `ProductosServiciosProductoAtributoValores`, `ProductosServiciosVariantes`, `ProductosServiciosVarianteValores` y `ProductosServiciosMultimedia`
    - PK, FK e índices compuestos por `idEmpresa` compatibles con el código actual
  - resultado post-`UP` en navegador real:
    - `GET /ProductosServicios/ObtenerCombosProductosServicios` quedó funcional con `200 OK` y payload JSON sano
    - tras recarga estable de la pestaña autenticada, `ProductosServicios/Index` mostró KPIs `17 / 5 / 12`, combos cargados y grid con `17 registros`
    - desapareció el mensaje `No fue posible cargar la información`
    - `F5`, pestaña nueva y operación sin `sessionStorage.idEmpresa` quedaron operativos durante esta validación rápida

## Auditoría SKNC Órdenes de compra 2026-08-18

- Se ejecutó auditoría integral de solo lectura sobre `/Users/denissemendiola/dev/skncCreator/skncCreator`.
- El backlog comercial congelado se respetó y no se implementó nada en CheckApp durante esta corrida.
- Estado local observado:
  - `http://localhost:8080` respondió `200 OK`
  - proceso en escucha observado: `mono-sgen`
  - PID observado: `31350`
- Arquitectura legacy confirmada:
  - `ASP.NET MVC 5`
  - `.NET Framework 4.6.1`
  - `Razor + jQuery + DataTables + Select2`
  - SQL directo como capa dominante mediante `bdBase`
- Hallazgos principales de negocio:
  - `/OrdenesCompra/Index` es captura de OC, no listado
  - la OC nace `0` pendiente de aprobación o `6` aprobada según `OrdendeCompraSupervisores.aprobarOrdenesCompra`
  - la aprobación depende de hasta `5` supervisores por departamento y no de montos
  - la tabla central es `OrdendeCompraPT`; no se confirmó cabecera separada
  - la aprobación no afecta inventario físico
  - la recepción posterior sí existe en `RecepcionGController`
  - la creación incrementa `fcexistenprod.Pedido`
  - la recepción actualiza `Surtidos`, `Compras*`, `fcComprasPT*` y `fcexistenprod`
  - el flujo soporta recepción parcial y sobrerecepción
  - no se confirmó un flujo formal de rechazo de OC equivalente al de aprobación positiva
- Documentos generados:
  - `docs/compras/legacy-sknc/01_ARQUITECTURA_SKNC_OC.md`
  - `docs/compras/legacy-sknc/02_ORDENES_COMPRA_INDEX.md`
  - `docs/compras/legacy-sknc/03_REPORTE_OC.md`
  - `docs/compras/legacy-sknc/04_APROBACIONES_OC.md`
  - `docs/compras/legacy-sknc/05_CICLO_ESTADOS_OC.md`
  - `docs/compras/legacy-sknc/06_MODELO_DATOS_OC.md`
  - `docs/compras/legacy-sknc/07_APROBACIONES_REGLAS.md`
  - `docs/compras/legacy-sknc/08_RECEPCION_OC.md`
  - `docs/compras/legacy-sknc/09_INVENTARIO_DESDE_OC.md`
  - `docs/compras/legacy-sknc/10_USUARIOS_PERMISOS_OC.md`
  - `docs/compras/legacy-sknc/11_REGLAS_NEGOCIO_OC.md`
  - `docs/compras/legacy-sknc/12_MAPA_ENDPOINTS_TABLAS.md`
  - `docs/compras/legacy-sknc/13_PROCESO_E2E_OC.md`
  - `docs/compras/legacy-sknc/14_GAP_LEGACY_OC_VS_CHECKAPP.md`
  - `docs/compras/AUDITORIA_INTEGRAL_OC_SKNC_LEGACY_2026-08-18.md`
- Pendientes reales:
  - si se requiere auditoría network autenticada completa de las tres pantallas, debe hacerse en sesión real sin ejecutar acciones destructivas
  - la etapa siguiente, si se autoriza, ya puede usar esta evidencia para decidir qué reglas conceptuales sí migrar y cuáles no

## Cotizaciones > WhatsApp y correo

- Auditoría técnica cerrada el `2026-08-15` para `Cotizaciones > WhatsApp` y `Cotizaciones > Correo` con fuentes primarias oficiales.
- Conclusiones obligatorias de producto e integración:
  - `Web Share API` comparte hacia un selector arbitrario del sistema y no permite forzar WhatsApp como destino único.
  - `https://wa.me/<numero>` sí permite abrir un chat oficial de WhatsApp con destinatario específico y texto precargado.
  - no quedó evidencia oficial aprobada para preadjuntar automáticamente un PDF local a WhatsApp Web, WhatsApp Desktop o el esquema `whatsapp://` desde una app web estándar.
  - el envío oficial de documentos PDF por WhatsApp sí existe en `WhatsApp Business Platform / Cloud API`, pero requiere número empresarial, cuenta empresarial, credenciales, token e infraestructura adicional autorizada.
- Decisión vigente del proyecto:
  - el flujo actual no debe volver a presentarse como selector genérico del sistema bajo la etiqueta `WhatsApp`
  - la UX aprobada abre el chat oficial de WhatsApp con `wa.me`, descarga/prepara el PDF real y comunica con honestidad que el adjunto del archivo sigue siendo manual
  - el envío directo de PDF dentro del chat queda reservado para una futura integración formal con `WhatsApp Business Platform / Cloud API`
- UX aprobada desde el `2026-08-15`:
  - el modal de WhatsApp solo muestra la tarea esencial: teléfono + acción de enviar
  - el icono de WhatsApp debe ser inequívoco y visible en grid, acciones rápidas y botones primarios
  - el modal de correo debe permanecer abierto mientras envía
  - al éxito de correo no debe autocerrarse; debe mostrar confirmación explícita y cerrar solo por acción del usuario
- Certificación final post-QA manual del `2026-08-15` para `Cotizaciones > Distribución`:
  - `Correo` queda aprobado end-to-end por Product Owner con recepción real en Gmail, remitente documental correcto, folio `COT-000018`, PDF adjunto correcto y apertura correcta del PDF
  - la única microcorrección UX pendiente era dejar exactamente un solo botón `Cerrar` después del éxito
  - `WhatsApp` queda estable únicamente para apertura de chat y precarga de texto
  - el no-adjunto automático del PDF se clasifica como limitación de arquitectura del mecanismo web actual y no debe seguir parchándose con `wa.me`, `api.whatsapp.com`, `Web Share` ni deep links
  - la siguiente etapa funcional autorizable queda documentada como `Integración WhatsApp Business Platform para distribución documental`
- Auditoría preimplementación cerrada el `2026-08-15` para `WhatsApp Business Platform`:
  - la API oficial recomendada para la siguiente etapa es `WhatsApp Business Platform / Cloud API`
  - Meta sí soporta envío de documentos PDF y documentos con caption
  - la integración recomendada para CheckApp es `backend -> Media Upload API -> media_id -> document message`
  - el PDF actual de cotizaciones debe reutilizarse desde `ObtenerDocumentoCotizacionAsync` + `BuildPdfDocument`; está prohibido duplicarlo
  - fuera de la ventana de servicio de `24` horas, solo se puede iniciar contacto con template aprobado
  - si el cliente nunca escribió antes, además del template, se requiere opt-in válido del usuario
  - la configuración futura debe ser por empresa y separada de `Correo saliente`
  - ningún secreto de WhatsApp puede salir al frontend; `access token`, `phone number ID`, `WABA ID`, `app secret` y `verify token` deben vivir protegidos en backend
  - la siguiente etapa requiere webhooks y trazabilidad de estados (`enviado`, `entregado`, `leído`, `error`)
  - complejidad estimada: `ALTA`
- Cierre definitivo de producto para `Cotizaciones > Distribución > WhatsApp` desde el `2026-08-15`:
  - `Correo` es distribución automática con PDF adjunto
  - `WhatsApp` es distribución asistida y no debe prometer adjunto automático en desktop
  - en `desktop`, CheckApp prepara/descarga el PDF existente y abre directamente el chat del cliente con mensaje limpio; el usuario adjunta el PDF manualmente
  - en `mobile/tablet`, solo si el entorno realmente soporta compartir `File`, CheckApp usa el share nativo del PDF

## Menú principal > actualización controlada

- Implementación controlada cerrada el `2026-08-15` para la nueva estructura parcial de `Ventas`, `Facturación` y `Ajustes`, sin tocar roles ni permisos.
- Auditoría previa documentada en `docs/ui/MENU_CHECKAPP_ACTUALIZACION_CONTROLADA_20260815.md`.
- Hallazgos obligatorios previos:
  - `Ventas` existía solo como nodo visual estático en `HomeController.BuildMenu` y no tenía ruta funcional real
  - no se encontró reutilización MVC equivalente para `Devoluciones`, `Panel de facturación`, `Ajustes PV por tienda` ni `Formas de pago`
  - `Roles y Permisos` ya estaba como hija directa protegida de `Ajustes` y no debía moverse
  - `Configuración > Correo saliente` ya existía como rama aprobada y debía permanecer intacta
- Implementación aplicada:
  - `Ventas` quedó como padre desplegable con `Nueva Venta` y `Devoluciones`
  - `Facturación` quedó como nuevo padre desplegable con `Panel de facturación`
  - `Ajustes` conservó en el mismo orden relativo `Usuarios`, `Roles y Permisos`, `Sucursales`, `Razones Sociales`, `Regiones`, `Operadores`, `Configuración -> Correo saliente`
  - se agregaron `Ajustes PV por tienda` y `Formas de pago` después de `Configuración` y en ese orden
  - las opciones nuevas sin implementación existente quedaron como placeholders MVC mínimos:
    - `/Ventas/Nueva`
    - `/Ventas/Devoluciones`
    - `/Facturacion/Panel`
    - `/Ajustes/AjustesPvPorTienda`
    - `/Ajustes/FormasPago`
- Restricciones respetadas:
  - no se crearon permisos nuevos
  - no se modificó la ruta de `Roles y Permisos`
  - no se modificó la ruta `/Configuracion/CorreoSaliente`
  - no se alteró el comportamiento condicional de `Inspección en campo`
- Sincronización visual aplicada:
  - `wwwroot/js/Utilerias.js` ahora marca `active/here/show` para las rutas nuevas y para los nodos custom de `Cotizaciones`, `Clientes` y `Ajustes`
- Validación técnica prevista para este cierre:
  - `dotnet build inspector/checklist/checklist.csproj`
  - si `mobile/tablet` no soporta compartir `File`, cae automáticamente al mismo fallback asistido de desktop
  - la decisión de usar share nativo no debe depender solo del ancho de pantalla; debe basarse principalmente en capacidades reales del navegador y el tipo de dispositivo
  - queda prohibido seguir intentando resolver el adjunto automático desktop con parches frontend sobre `wa.me`, `api.whatsapp.com`, deep links o automatización del navegador
  - `WhatsApp Business Platform` permanece solo como evolución futura opcional y no forma parte del alcance actual
  - no debe sustituir ni refactorizar la infraestructura base protegida en la misma iteración
  - no debe modificar consumidores legacy fuera de alcance mientras el Product Owner no lo autorice
- La empresa QA autorizada para este subsistema es `163`.
- El alta visual aprobada en menú es aditiva:
  - `Ajustes`
  - `Configuración`
  - `Correo saliente`
  - `Configuración` debe insertarse después de `Operadores`
- QA Google Workspace del `2026-08-14`:
  - configuración visible en sesión reutilizada:
    - cuenta `denisse@checkapp.com.mx`
    - host `smtp.gmail.com`
    - puerto `465`
    - seguridad `SSL/TLS`
  - verificación de infraestructura desde terminal:
    - `smtp.gmail.com` resolvió por DNS
    - `smtp.gmail.com:465` negoció TLS válido con certificado para `smtp.gmail.com`
  - resultado funcional real desde la pantalla:
    - la UI permaneció mostrando `La respuesta del servidor no pudo interpretarse.`
    - no se observó evidencia de conexión saliente del backend hacia `smtp.gmail.com:465` durante la corrida
  - dictamen actual:
    - `Correo saliente documental` con Google Workspace no quedó certificado en esta iteración
    - la causa raíz probable queda aguas arriba de SMTP, entre disparo útil de UI y/o proxy MVC/API, y debe auditarse sin exponer secretos
  - corrección parcial aplicada en la misma fecha:
    - `checklist/Controllers/Configuracion/ConfiguracionController.cs` ahora fuerza contrato JSON en el proxy MVC para `Obtener/Probar/GuardarCorreoSaliente`
    - el proxy agrega `Accept: application/json`, envía `application/json` explícito y sanea respuestas vacías, no JSON o excepciones internas con payload JSON controlado
    - el texto `La respuesta del servidor no pudo interpretarse.` quedó identificado como error del cliente en `wwwroot/js/Configuracion/CorreoSaliente.js -> readJson(response)` cuando recibe algo no parseable como JSON
  - estado real posterior a la corrección parcial:
    - `localhost:5200` compiló y quedó relanzado con el proxy endurecido
    - la pestaña real de Chrome permitió ubicar el botón `Enviar correo de prueba`, pero la automatización disponible no reprodujo una corrida completa con las mismas capacidades de un navegador interactivo normal
    - no quedó evidencia concluyente de POST útil entrando a `ProbarCorreoSaliente` ni de SMTP certificado desde la UI en esta iteración
  - QA manual asistido concluido el `2026-08-14`:
    - Denisse ejecutó manualmente un único clic real en `Enviar correo de prueba`
    - evidencia técnica observada en `localhost:5200`:
      - `POST /Configuracion/ProbarCorreoSaliente` sí salió de UI a MVC
      - MVC llamó `POST http://localhost:5127/api/CorreoSaliente/ProbarConfiguracion?...`
      - MVC recibió `200 OK` con `Content-Type: application/json` y longitud `479`
    - evidencia funcional observada en la pantalla:
      - mensaje UI `Correo de prueba enviado correctamente.`
      - estado `Verificada`
      - `Guardar configuración` habilitado
    - guardado y persistencia:
      - se ejecutó un único guardado posterior con `POST /Configuracion/GuardarCorreoSaliente`
      - MVC recibió `200 OK` con `Content-Type: application/json` y longitud `480`
      - tras recarga, `ObtenerConfiguracion` respondió `200 OK` con `application/json` y longitud `331`
      - persistieron cuenta, host `smtp.gmail.com`, puerto `465`, seguridad `SSL/TLS` y estado `Verificada`
    - seguridad:
      - la contraseña no regresó visible al navegador
      - tras guardar/recargar, la UI mostró únicamente `Contraseña configurada. Déjala vacía para conservarla.`
    - certificación:
      - `Correo saliente documental` con Google Workspace quedó certificado a nivel UI/MVC/API y persistencia local del módulo
      - la recepción en buzón externo queda pendiente de validación manual de Denisse
  - microcorrección final de fecha/hora concluida el `2026-08-14`:
    - causa raíz exacta:
      - `ProbarConfiguracion` y `GuardarConfiguracion` generaban `FechaUltimaPrueba` con `DateTime.UtcNow`
      - SQL la persistía en `dbo.ConfiguracionCorreoSaliente.FechaUltimaPrueba` como `datetime2`, sin offset
      - al releer desde SQL, `SqlDataReader.GetDateTime()` devolvía `Kind=Unspecified`
      - `System.Text.Json` serializaba ese valor rerecuperado sin sufijo `Z`
      - `wwwroot/js/Configuracion/CorreoSaliente.js -> formatDate()` hacía `new Date(value)`, por lo que el valor rerecuperado se interpretaba como hora local y mostraba `8:59 p.m.` en lugar del mismo instante local `2:59 p.m.`
    - estrategia final:
      - el módulo conserva persistencia UTC
      - el API vuelve a marcar explícitamente como UTC las fechas rerecuperadas desde SQL antes de serializarlas
      - el frontend sigue convirtiendo el instante a zona local del navegador para presentación
    - archivo modificado:
      - `inspectorapi/checklistWs/Controllers/Configuracion/CorreoSalienteController.cs`
    - resultado QA:
      - tras recargar la pantalla con la configuración ya guardada, `Última prueba` volvió a mostrarse como `14 ago 2026, 2:59 p.m.`
      - desapareció el desplazamiento visual de `+6` horas
      - SMTP, `Verificada`, `Guardar`, persistencia y protección de contraseña permanecieron intactos
  - microcorrección UX/UI concluida el `2026-08-14`:
    - alcance exacto:
      - mejora de claridad UX del campo `Contraseña` cuando ya existe password guardado
      - corrección definitiva del color del icono en el botón primario `Guardar configuración`
    - ajuste UX de contraseña:
      - la UI ya no muestra un campo aparentemente vacío como si faltara capturar la clave
      - cuando existe password guardado, la vista renderiza una máscara ficticia `••••••••••••••••`
      - esa máscara no proviene del backend, no revela el secreto y no guarda relación con la longitud real
      - el helper final para usuario quedó como `Tu contraseña ya está guardada. Escribe una nueva solo si deseas cambiarla.`
      - si el usuario no escribe nada, o escribe y luego borra, el flujo conserva la contraseña existente
    - ajuste visual del patrón:
      - la regla del icono `#FAFAFA` para botones primarios rojos quedó reforzada en `wwwroot/css/checkapp-theme.css`
      - el módulo `Correo saliente` dejó de depender de un parche local aislado para ese icono
    - archivos modificados:
      - `checklist/Views/Configuracion/CorreoSaliente.cshtml`
      - `checklist/wwwroot/js/Configuracion/CorreoSaliente.js`
      - `checklist/wwwroot/css/Configuracion/CorreoSaliente.css`
      - `checklist/wwwroot/css/checkapp-theme.css`
    - resultado QA:
      - la pantalla mantuvo `smtp.gmail.com`, puerto `465`, `SSL/TLS`, estado `Verificada` y fecha `14 ago 2026, 3:16 p.m.`
      - el campo de contraseña ahora comunica correctamente que la clave ya existe sin exponerla
      - el boton `Guardar configuración` conserva icono y texto en `#FAFAFA`

## Vertical Cotizaciones

### Alcance y reglas globales

- El vertical oficial vive en `checklist` bajo MVC `http://localhost:5200` y API `http://localhost:5127`.
- La referencia visual obligatoria del proyecto es `Activos`; Cotizaciones debe usar el Patrón CheckApp sin modificar `Activos`.
- `Sazmobile26` es fuente legacy de solo lectura para auditoría funcional; no se modifica.
- Está prohibido introducir tallas o curvas comerciales en Cotizaciones; la regla es `NO TALLAS`.
- No crear roles ni permisos nuevos para Cotizaciones sin autorización expresa del Product Owner.
- No modificar `Login`, `Firebase`, `Sesión`, `SQL`, `otros verticales` ni contratos de API fuera de alcance explícito.
- QA manual del Product Owner prevalece sobre cualquier certificación automática.
- Las microiteraciones posteriores no deben romper funcionalidades ya aprobadas del vertical.
- Si Codex inicia procesos locales para QA, solo esos procesos deben detenerse al finalizar; listeners preexistentes no se tocan.
- Integración documental obligatoria desde el `2026-08-14`:
  - `Cotizaciones > Enviar por correo` debe consumir exclusivamente la configuración de `Ajustes > Configuración > Correo saliente`
  - el envío debe salir por `DocumentEmailService`
  - queda prohibido usar `EmailServices`, `MailRegistro`, Firebase o la configuración SMTP legacy de autenticación para este flujo

### Etapa 00

- Se preparó el vertical con entrada de menú `Cotizaciones` y operación `ABC Cotizaciones`.
- Ruta base documentada: `/Cotizaciones/Index`.
- No se autorizaron roles ni permisos nuevos para esta etapa base.

### Integración correo documental

- Integración concluida el `2026-08-14` para `Cotizaciones > Enviar por correo`.
- Auditoría corta del flujo anterior:
  - frontend: `wwwroot/js/Cotizaciones/Cotizaciones.js -> sendCotizacionCorreo()`
  - endpoint MVC: `checklist/Controllers/Cotizaciones/CotizacionesController.cs -> EnviarCotizacionCorreo`
  - servicio legacy anterior: `EmailServices`
  - configuración SMTP anterior: `MailRegistro` desde Firebase
  - PDF anterior y vigente: `api/Cotizaciones/ExportarCotizacionPdf`
- Arquitectura final aplicada:
  - el frontend conserva el modal aprobado de correo
  - MVC `CotizacionesController` ya no envía SMTP; solo hace proxy al API
  - API `CotizacionesController` resuelve la empresa activa server-side
  - API carga `ConfiguracionCorreoSaliente` de la empresa activa
  - API desbloquea la credencial protegida con `IDataProtector`
  - API reutiliza `DocumentEmailService`
  - API adjunta el PDF existente como `cotizacion_{FOLIO}.pdf` con `application/pdf`
- Reglas funcionales aplicadas:
  - si no existe configuración documental activa o la credencial protegida no es válida, el flujo responde `No hay una cuenta de correo configurada para enviar documentos.`
  - si la cuenta existe pero no está verificada, el flujo responde `La cuenta de correo debe verificarse antes de enviar documentos.`
  - no se acepta `idEmpresa` del navegador como autoridad para resolver la cuenta documental
  - no se duplicó SMTP ni se creó un servicio paralelo
- Ajuste UX aplicado en el modal:
  - asunto sugerido: `Cotización {FOLIO}`
  - mensaje sugerido:
    - `Hola,`
    - `Te compartimos la cotización {FOLIO} por un total de {TOTAL}.`
    - `Adjuntamos el documento en formato PDF.`
    - `Saludos.`
- Archivos intervenidos:
  - `checklist/Controllers/Cotizaciones/CotizacionesController.cs`
  - `checklist/wwwroot/js/Cotizaciones/Cotizaciones.js`
  - `checklistWs/Controllers/Cotizaciones/CotizacionesController.cs`
  - `checklistWs/Models/Cotizaciones/CotizacionesModels.cs`
  - `checklistWs/Services/DocumentEmailService.cs`
- Validación técnica:
  - `node --check checklist/wwwroot/js/Cotizaciones/Cotizaciones.js`
  - `dotnet build inspector/checklist/checklist.csproj`
  - `dotnet build inspectorapi/checklistWs/checklistWs.csproj`
  - ambas compilaciones cerraron con `0` errores y warnings preexistentes del proyecto
- Certificación E2E auditada el `2026-08-14` en sesión real autenticada:
  - usuario observado: `Denisse Martinez Mendiola`
  - empresa observada: `UMBRELLA`
  - modo observado: `Administración`
  - `Ajustes > Configuración > Correo saliente` quedó `Verificada` con `smtp.gmail.com`, puerto `465`, seguridad `SSL/TLS` y password enmascarado
  - cotización auditada: `COT-000018`, cliente `Sadie Sink`, correo precargado `alltoowell@song.com`, total `$1,302.00`
  - el modal precarga asunto `Cotización COT-000018` y mensaje documental aprobado
  - durante la corrida automatizada no se obtuvo evidencia suficiente de aceptación SMTP ni de cierre exitoso del modal; el dictamen funcional queda pendiente de QA manual del Product Owner
  - sí se confirmó comunicación local `MVC 5200 -> API 5127` durante la prueba y la arquitectura vigente por código sigue resolviendo empresa server-side, `IDataProtector`, `DocumentEmailService` y adjunto `cotizacion_{FOLIO}.pdf`
  - hallazgo pendiente: `wwwroot/js/Cotizaciones/Cotizaciones.js -> sendCotizacionCorreo()` no deshabilita `#btCotConfirmarCorreo` durante el submit, por lo que la protección contra doble clic no está certificada
- Corrección post-QA manual aplicada el `2026-08-14` para `Cotizaciones > WhatsApp` y `Cotizaciones > Enviar por correo`:
  - causa raíz del PDF en WhatsApp: `wa.me` solo transporta texto; el flujo anterior descargaba el PDF y abría WhatsApp en un `.finally()`, por lo que nunca podía adjuntar el archivo automáticamente
  - capacidad soportada por diseño final:
    - si `navigator.share` + `navigator.canShare({ files })` + `File` + contexto seguro están disponibles, el flujo usa `Web Share` con `application/pdf`
    - si esa capacidad no existe, el flujo hace fallback honesto: descarga/prepara `cotizacion_{FOLIO}.pdf`, abre WhatsApp con texto limpio y avisa que el usuario debe adjuntar el archivo manualmente
  - queda prohibido insertar `localhost`, `GUID`, rutas internas o afirmar adjunto automático cuando el navegador no lo soporta
  - causa raíz del cruce WhatsApp -> Correo: ambos flujos reutilizaban `state.action` como estado mutable compartido; la corrección separó estado y busy flags por canal
  - regla operativa nueva:
    - WhatsApp usa estado independiente `distribution.whatsapp`
    - Correo usa estado independiente `distribution.email`
    - un clic en WhatsApp no puede disparar Correo
    - un clic en Correo no puede disparar WhatsApp
  - UX obligatoria:
    - WhatsApp muestra feedback inmediato `Preparando cotización...`
    - Correo muestra feedback inmediato `Enviando...`
    - ambos bloquean doble clic mientras la operación está en curso
    - Correo solo cierra después de mostrar `Correo enviado correctamente.`
  - iconografía aprobada:
    - se reemplazó el pseudo-icono anterior por SVG explícito de WhatsApp, sin introducir una librería nueva
    - tooltip aprobado: `Enviar por WhatsApp`
    - aria-label aprobado: `Enviar cotización por WhatsApp`

### Etapa 01

- Se migró la funcionalidad base desde `Sazmobile26` en modo solo lectura.
- Cobertura funcional migrada o adaptada:
  - listado
  - nueva cotización
  - cliente
  - sucursal
  - vigencia
  - observaciones
  - productos
  - servicios
  - partidas
  - cantidad
  - precio
  - descuento
  - subtotal
  - total
  - guardado
  - borrador
  - edición
  - clonación
  - cancelación
  - PDF
- La regla operativa explícita desde esta etapa es `NO TALLAS`.

### Etapa 02

- Se implementó la distribución y autorización de cotizaciones.
- Cobertura documentada:
  - autorización
  - PDF
  - WhatsApp
  - correo
  - compartir
  - estados `Borrador`, `Autorizada` y `Cancelada`
  - modo solo lectura cuando corresponde

### Etapa 03

- Se ejecutaron mejoras UX/UI de `Nueva cotización` siguiendo el Patrón CheckApp.
- Áreas intervenidas y aprobadas dentro del alcance:
  - resumen
  - colapsado inteligente
  - cliente
  - descuento
  - datos de cotización
  - observaciones
  - productos y servicios
  - imágenes
  - detalle operativo
  - responsive
  - popup PDF
  - regreso al Reporte

### Etapa 03.1

- Se auditó la diferencia entre `descuento cliente` y `descuento partida`.
- Regla heredada validada contra legacy Android:
  - descuento automático por partida = `max(descuentoProductoBase, descuentoCliente)`
  - tope automático de `10%`
  - salvo edición manual autorizada por el flujo operativo

### Etapa 03.2

- Se corrigió el payload de clientes para exponer `Descuento` en el flujo de cotización.
- Caso de control documentado:
  - cliente `Sadie Sink`: `5%`
  - producto `$680`
  - descuento automático `$34`
  - total de partida `$646`
- Cliente control alterno con `0%` validado como referencia.

### Etapa 03.3

- Se compactó exclusivamente el `Detalle Operativo` en desktop.
- Ajustes permitidos y aplicados:
  - `Unidad`
  - `Cantidad`
  - `Precio`
- Restricción documentada:
  - no romper `tablet`
  - no romper `mobile`

### Etapa 04

- Se auditó y corrigió el problema de `localhost` en la distribución por WhatsApp.
- Estado real certificado después de la corrección:
  - WhatsApp abre el chat correcto
  - usa el teléfono correcto
  - mensaje limpio
  - no contiene `localhost`
  - no contiene `GUID`
  - no contiene endpoints internos
  - el PDF se genera
  - el PDF se descarga o queda preparado
- Pendiente real de WhatsApp:
  - el PDF no queda adjunto automáticamente al chat
  - este punto queda `pendiente de definición técnica web`
- Estado real de correo:
  - frontend funcional
  - destinatario, asunto y mensaje funcionales
  - PDF generado y adjunto preparado correctamente
  - `EmailServices` invocado correctamente
  - bloqueo actual: `mail.supervisores.mx` no resuelve por DNS
  - correo queda `bloqueado por infraestructura/configuración SMTP`
  - no tocar SMTP hasta identificar la infraestructura oficial

### Etapa 04.2

- La auditoría final de distribución diferencia explícitamente dos flujos:
  - `Web Share API` con archivos
  - apertura de chat mediante `wa.me`
- El navegador real auditado en esta etapa no expone:
  - `navigator.share`
  - `navigator.canShare`
  - soporte `files` para compartir PDF como archivo
- Con el navegador actual, `wa.me` solo puede transportar texto; no existe evidencia real de adjunto automático de PDF al chat.
- La clasificación técnica vigente del flujo WhatsApp es:
  - PDF preparado o descargado
  - WhatsApp abierto con texto limpio
  - adjunto manual requerido por el usuario
- Recomendación UX pendiente de autorización posterior:
  - informar explícitamente que el PDF quedó preparado para adjuntarlo manualmente en WhatsApp

## Ajustes > Configuración > Correo saliente

- El `2026-08-13` se cerró la auditoría preimplementación del nuevo nodo transversal `Ajustes > Configuración > Correo saliente`.
- Alcance de esa corrida:
  - solo auditoría y planeación
  - sin implementación
  - sin SQL
  - sin cambios a `EmailServices`
  - sin cambios a `Firebase`
  - sin cambios a menú real
- Árbol aprobado por Product Owner para futura implementación:
  - `Ajustes`
  - `Configuración`
  - `Correo saliente`
- Regla confirmada:
  - `Configuración` debe insertarse después de `Operadores`
  - `Correo saliente` será el único hijo inicial
- Hallazgos reales de auditoría:
  - el servicio vigente es `checklist/Services/EmailServices.cs`
  - `EmailServices` no resuelve SMTP por sí mismo; consume un `MailRegistro` ya hidratado
  - la fuente actual real de SMTP es `MailRegistro` en Firebase Realtime Database
  - los consumidores reales auditados son `LoginController` y `CotizacionesController`
  - no se encontró configuración SMTP por empresa en SQL, API, `appsettings` ni variables de entorno operativas
  - el modelo actual es global y no multitenant
  - por eso Cotizaciones hereda el bloqueo documentado de `mail.supervisores.mx`
- Riesgo arquitectónico confirmado:
  - hoy un tenant puede quedar atado a la misma cuenta SMTP global que otros tenants
- Decisión técnica propuesta, pendiente de Product Owner:
  - reutilizar `EmailServices` como servicio único
  - reemplazar la fuente global `MailRegistro` por una fuente oficial tenant por empresa
  - no crear un segundo sistema de correo
  - no devolver la contraseña real al navegador después de guardarla
- Recomendación de comportamiento, pendiente de Product Owner:
  - permitir `Guardar` sin prueba y marcar estado `No verificada`
- Entregable documental oficial:
  - `docs/configuracion/CORREO_SALIENTE_AUDITORIA_PREIMPLEMENTACION.md`

## Auditoría preimplementación Legacy Ventas / Devoluciones / Ajustes PV / Formas de pago

- El `2026-08-17` se abrió la auditoría preimplementación de cuatro módulos Legacy fuente:
  - `/ventas/nueva`
  - `/ventas/devoluciones`
  - `/ajustes/pv/tiendas-ajustes`
  - `/ajustes-pv/formas-pago`
- Repos fuente auditados en solo lectura:
  - `/Users/denissemendiola/dev/Raramuri.blzr`
  - `/Users/denissemendiola/dev/sazapi`
- Entregable documental creado:
  - `docs/qa/AUDITORIA_PREIMPLEMENTACION_LEGACY_VENTAS_DEVOLUCIONES_AJUSTES_PV_FORMAS_PAGO_2026-08-17.md`
- Hallazgos arquitectónicos confirmados:
  - `Raramuri.blzr` usa perfiles locales oficiales `http-local-api` y `https-local-api` para forzar `SazApi__BaseUrl=http://localhost:5082`
  - `sazapi` expone perfiles locales oficiales en `http://localhost:5082`
  - `/ventas/nueva` depende operativamente de `configuracion/formas-pago` para validar facturación por forma fiscal
  - `/ventas/devoluciones` ya consume política real de `DiasParaDevolver` resuelta server-side
  - `/ajustes/pv/tiendas-ajustes` y `/ajustes-pv/formas-pago` no son pantallas aisladas; gobiernan reglas reales de operación
- Estado operativo real de la corrida:
  - `Raramuri.blzr` sí levantó localmente en `http://localhost:5022` con perfil `http-local-api`
  - `sazapi` no levantó en esta máquina porque faltan secretos Development autorizados, al menos `Jwt:Key`
  - no se inventaron secretos ni se modificó configuración sensible para forzar el arranque
- Bloqueo formal para la siguiente corrida:
  - solicitar y cargar solo por `user-secrets` los valores autorizados de `Jwt:Key` y, si aplica, `ConnectionStrings:Central`
  - después completar login QA real y captura de requests/responses auténticas

## Continuación auditoría runtime Legacy Ventas / PV

- El `2026-08-17` continuó la auditoría con alcance cerrado a runtime, network, trazabilidad, GAP y roadmap del mismo bloque Legacy.
- Restricción respetada en esta continuación:
  - no se usaron `user-secrets`
  - no se creó `Jwt:Key`
  - no se creó `ConnectionStrings:Central`
  - no se modificó autenticación, login ni seguridad
- Hallazgos runtime confirmados:
  - no había listeners previos en `5022`, `5082`, `7140` ni `7063`
  - `Raramuri.blzr` levantó en modo normal con perfil `http` y listener `http://localhost:5022`
  - evidencias HTTP locales:
    - `GET /login` -> `200`
    - `GET /ventas/nueva` -> `200`
  - `Raramuri.blzr` en modo normal registró:
    - `MODO SAZ API: NORMAL`
    - `LOGIN-BOOTSTRAP ORIGIN: http://174.138.180.181:5000`
    - `API EFECTIVA ESPERADA POST-LOGIN: TENANT.API`
  - `sazapi` local siguió bloqueado por su propio mecanismo normal:
    - `run-local.sh` llama `setup-local.sh --check-only`
    - `setup-local.sh --check-only` reportó faltantes `Jwt:Key` y `ConnectionStrings:Central`
- Trazabilidad nueva confirmada:
  - `Días para devolver` sí consume `dbo.TiendasAjustes.DiasParaDevolver` y cae a `Devoluciones:DiasVigencia` con default `30`
  - `Formas de pago` sí bloquea facturación en POS cuando falta `FormaFiscal` por clave usada
  - checkout de `/ventas/nueva` sí arma `VentaPosCobroRequestDto` y termina en `POST /ventas/cobrar`
  - `POST /ventas/cobrar` persiste en `detnotas + fma` y descuenta existencias con `act_exis25`
- Documento ampliado:
  - `docs/qa/AUDITORIA_PREIMPLEMENTACION_LEGACY_VENTAS_DEVOLUCIONES_AJUSTES_PV_FORMAS_PAGO_2026-08-17.md`

## Cierre definitivo auditoría Legacy Ventas / PV

- El `2026-08-17` se cerró definitivamente la auditoría usando la estrategia aprobada por Product Owner:
  - `Raramuri.blzr` ejecutado en modo normal contra WS publicado
  - `/Users/denissemendiola/dev/sazapi` usado solo como lectura de código
  - sin reabrir investigación de `Jwt:Key` ni `ConnectionStrings:Central`
- Runtime real certificado:
  - comando: `dotnet run --launch-profile http`
  - listener: `http://localhost:5022`
  - PID: `71810`
  - `GET /login` -> `200`
  - `GET /ventas/nueva` -> `200`
  - logs:
    - `MODO SAZ API: NORMAL`
    - `LOGIN-BOOTSTRAP ORIGIN: http://174.138.180.181:5000`
    - `API EFECTIVA ESPERADA POST-LOGIN: TENANT.API`
- Login real QA confirmado por HTTP:
  - `POST /app/login-bootstrap` en `http://174.138.180.181:5000` -> `200`
  - `Empresa=4993`
  - `EmpleadoTiendaAsignadaId=2`
  - `Tenant.Api=http://153.75.231.11:5082`
  - `Tenant.Database=db_aab1b5_babicora`
  - `Tenant.EmpresaNombre=BABICORA`
  - `MenuAcceso.Acceso=true`
- Network autenticada confirmada:
  - `GET /clientes/info/buscar?q=Daniel%20X&take=10` -> `200`, encontró `Daniel X`
  - `GET /ventas/formas-pago` -> `200`, devolvió `5` formas operativas
  - `GET /ventas/vendedores-elegibles?tiendaId=2&cajaId=1` -> `200`
  - `GET /ventas/devoluciones/motivos` -> `200`, devolvió `10` motivos
  - `GET /configuracion/tiendas-ajustes/tiendas` -> `200`, devolvió `4` sucursales
  - `GET /configuracion/tiendas-ajustes?tienda=2` -> `200`, campos `null` válidos como fallback/default
  - `GET /configuracion/formas-pago?tiendaId=2` -> `200`, devolvió `26` filas para `ALTACIA`
  - `GET /configuracion/formas-pago/catalogos/formas-fiscales` -> `200`, arreglo vacío en esta sesión QA
- Hallazgos finales relevantes para CheckApp:
  - bootstrap y operación usan URLs distintas: `174.138.180.181:5000` y luego `Tenant.Api`
  - `Formas de pago` administrativo (`26`) y catálogo operativo POS (`5`) no son equivalentes
  - `TiendasAjustes` permite `null` como estado válido de comportamiento actual
  - la dependencia fiscal de POS sigue siendo crítica aunque el catálogo QA de formas fiscales haya respondido vacío

## Planeación única de migración Ventas / PV

- El `2026-08-17` se convirtió la auditoría cerrada en un plan único de migración, sin reabrir análisis Legacy ni infraestructura.
- Entregable oficial:
  - `docs/ventas/VENTAS_DEVOLUCIONES_AJUSTES_PV_FORMAS_PAGO_PLAN_MIGRACION_2026-08-17.md`
- Orden de implementación validado:
  1. `Ajustes PV por tienda`
  2. `Formas de pago`
  3. `Devoluciones`
  4. `Nueva venta`
- Justificación cerrada:
  - `Devoluciones` depende de política por sucursal (`DiasParaDevolver`)
  - `Nueva venta` depende de catálogo operativo y relación fiscal de `Formas de pago`
  - `Nueva venta` es la etapa de mayor acoplamiento transaccional
- Decisiones de producto propuestas para aprobación PO:
  - en `Ajustes PV` migrar primero solo:
    - `DiasParaDevolver`
    - `DiasValidezNotaCredito`
    - `DiasValidezValeCambio`
    - `MostrarPrevioCobro`
  - diferir o descartar en primera entrega:
    - `TicketVentaApertura`
    - `UsarCurvasMayoreo`
    - `ModoEtiquetaPdf`
    - `LeyendaTicketApartado`
  - separar `Formas de pago` en:
    - catálogo maestro
    - configuración por sucursal
    - catálogo operativo POS
  - `FormaFiscal` queda como dependencia obligatoria para venta facturable
  - `Nueva venta` no inicia implementación antes de cerrar etapas 01-03

## Blueprint técnico final Ventas / PV

- El `2026-08-17` se cerró la microiteración documental final previa a implementación.
- Entregables oficiales creados en `docs/ventas/`:
  - `10_BLUEPRINT_TECNICO_AJUSTES_PV.md`
  - `11_BLUEPRINT_TECNICO_FORMAS_PAGO.md`
  - `12_BLUEPRINT_TECNICO_DEVOLUCIONES.md`
  - `13_BLUEPRINT_TECNICO_NUEVA_VENTA.md`
  - `14_MATRIZ_LEGACY_CHECKAPP_TABLAS.md`
  - `15_MATRIZ_ENDPOINTS_DTO_REGLAS.md`
  - `16_DEPENDENCIAS_TRANSVERSALES_POS.md`
- Confirmaciones nuevas relevantes:
  - `dbo.TiendasAjustes` sí tiene DDL y validaciones confirmadas desde código
  - `dbo.formaspago` sí es la base administrativa real de Formas de pago
  - `POST /ventas/devoluciones/crear` sí inserta en `dbo.notascre` y `dbo.detdev`, actualiza `dbo.detnotas` y reintegra inventario
  - `POST /ventas/cobrar` sí persiste en `dbo.detnotas` + `dbo.fma` y toca crédito, monedero, vales, documentos y pedidos referenciados
  - en CheckApp sí existe reutilización real para:
    - `Clientes`
    - `ProductosServicios`
    - `Sucursales`
    - `RazonesSociales`
  - no existe aún equivalente confirmado para:
    - caja POS
    - venta POS
    - devoluciones POS
    - catálogo de formas de pago
    - catálogo SAT de formas de pago

## Auditoría integral ciclo comercial

- El `2026-08-17` quedó cerrada la auditoría integral del ciclo comercial `Cotización -> Pedido -> Venta -> Postventa` sin implementación.
- Documentos creados en `docs/comercial/`:
  - `01_CICLO_COMERCIAL_INTEGRAL_LEGACY.md`
  - `02_USUARIOS_PERFILES_POS.md`
  - `03_ASISTENCIA_OPERACION_POS.md`
  - `04_CAJA_APERTURA_CIERRE.md`
  - `05_COTIZACION_A_PEDIDO.md`
  - `06_PEDIDOS.md`
  - `07_VENTA_DESDE_PEDIDO.md`
  - `08_VENTAS_COBRAR_TRANSACCION.md`
  - `09_INVENTARIO_EXISTEN_NEGATIVOS.md`
  - `10_PRODUCTOS_SERVICIOS_ACTIVOS_FLETES.md`
  - `11_FORMAS_PAGO_CREDITO.md`
  - `12_NOTAS_CREDITO_VALES.md`
  - `13_FACTURACION_EN_VENTA.md`
  - `14_MATRIZ_PROCESOS_TABLAS.md`
  - `15_MATRIZ_PERFILES_RESPONSABILIDADES.md`
  - `16_MAPA_CICLO_COMERCIAL.md`
  - `17_GAP_CHECKAPP_COMERCIAL.md`
  - `18_RECOMENDACION_ARQUITECTURA_CHECKAPP.md`
- Confirmaciones integrales nuevas:
  - `Pedido` sí es entidad real auditada en Legacy y no una hipótesis futura
  - `POST /cotizaciones/{id}/convertir-pedido` sí existe en `sazapi` y exige estado `AUTORIZADA`
  - la conversión sí escribe `dbo.pedidos_clientes` + `dbo.pedidos_clientes_det` y sincroniza `dbo.orders` + `dbo.detorder`
  - `POST /ventas/cobrar` sí consume `PedidoRefs` y marca `detorder.ticket`, `detorder.status = 5` y `pedidos_clientes.estado = 'SURTIDO'`
  - `dbo.logdia` sí gobierna asistencia operativa y elegibilidad de vendedor por sucursal
  - `CajaId` sí participa en cotización, pedido, venta, devolución y corte, pero no quedó confirmado un flujo completo de apertura/cierre como expediente aislado
  - `dbo.existen` sí soporta lectura y descuento/reintegro de inventario, mientras que `pedidos_clientes` no afecta inventario al crearse
  - `dbo.notascre` y `dbo.vales` sí regresan al flujo comercial como documentos de pago
  - CheckApp sí aporta reutilización real para:
    - `Cotizaciones`
    - `Clientes`
    - `ProductosServicios`
    - `Sucursales`
    - `RazonesSociales`
    - `Operadores`
    - `Correo saliente`
  - CheckApp no tiene todavía equivalentes confirmados para:
    - `Pedido` comercial
    - `Venta POS`
    - `Caja POS`
    - `Asistencia POS`
    - `NC / Vale` comerciales
    - checkout transaccional
    - catálogos fiscales de pago/producto dentro de comercial

## Cierre final de gaps comerciales

- El `2026-08-17` quedó cerrado el bloque final de gaps previo al plan de trabajo definitivo, sin implementación.
- Documentos nuevos creados en `docs/comercial/`:
  - `19_DECISIONES_PO_CICLO_COMERCIAL.md`
  - `20_CIERRE_GAPS_PRE_PLAN.md`
- Gaps finales resueltos con evidencia:
  - pedido parcial Legacy: `NO CONFIRMADO`
  - múltiples ventas sobre mismo pedido: `NO CONFIRMADO`
  - regla observable actual: pedido referenciado termina como `SURTIDO`
  - caja formal de apertura/cierre obligatoria para vender: `NO CONFIRMADA`
  - vendedor y cajero son identidades separadas en runtime actual
  - asistencia sí bloquea elegibilidad del vendedor
  - flete se comporta como cargo financiero, no como partida inventariable confirmada
  - activos no quedaron confirmados como partida POS Legacy
- Decisiones PO abiertas para Denisse:
  - venta libre vs venta obligatoria desde pedido
  - surtido total vs pedido parcial real
  - caja contextual vs caja con sesión formal
  - separación vendedor/cajero
  - modelo de perfil POS por capacidades
  - alcance de bloqueos por asistencia
  - semántica comercial de flete
  - papel comercial de activos
  - modelo unificado o separado de `NC/VALE`
- Restricción vigente:
  - queda prohibido implementar comercial en CheckApp hasta cerrar decisiones PO y construir después el plan definitivo.

## Auditoría destino CheckApp ciclo comercial

- El `2026-08-18` quedó cerrada la auditoría profunda del sistema destino CheckApp para ciclo comercial, sin implementación.
- Documento nuevo creado:
  - `docs/comercial/21_AUDITORIA_CHECKAPP_DESTINO_CICLO_COMERCIAL.md`
- Confirmaciones nuevas del estado real actual:
  - `ProductosServicios` sí existe con backend, modelo y UI reales en CheckApp
  - `ProductosServiciosExistencias` y `ProductosServiciosMovimientosInventario` sí existen como inventario propio CheckApp
  - `Cotizaciones` ya no es placeholder: sí existe con MVC + API + tablas `Cotizaciones` y `CotizacionesPartidas`
  - `Cotizaciones` sí soporta listado, detalle, guardado, cancelación, autorización, PDF y correo
  - `Cotizaciones` sí permite producto y servicio en la misma cotización
  - `Cotización` no afecta inventario y solo guarda snapshot de `ExistenciaActual`
  - el inventario actual de CheckApp sí soporta negativos controlados por `PermiteVentaSinExistencia`
- Gaps reales confirmados del destino:
  - no existe todavía `Pedido` en CheckApp
  - no existe compromiso de inventario por pedido
  - no existe cálculo de `Disponible = ExistenciaFisica - ComprometidoPedido`
  - no existe `Fecha Instalación`, `Observaciones para instalador` ni `Flete` en cotización actual
  - no existe concepto ad hoc no catalogado en cotización
  - no existe asignación de `Operador instalador` en servicios
  - `Ventas/Nueva` y `Ventas/Devoluciones` siguen siendo placeholders MVC sin backend transaccional
  - no existe `Caja POS` ni `Asistencia POS` operativas en CheckApp actual
- Restricción documental vigente:
  - la siguiente etapa correcta no es implementar todavía, sino usar esta auditoría como base para separar reutilización, adaptación y faltantes reales del sistema destino

## Corrección y cierre de auditoría destino CheckApp

- El `2026-08-18` quedó cerrada la corrección documental de la auditoría del sistema destino CheckApp para ciclo comercial, por instrucción directa de Denisse y sin implementación.
- Alcance explícito:
  - completar solo los bloques omitidos de la auditoría destino;
  - no reauditar `ProductosServicios`, `ProductosServiciosExistencias`, `ProductosServiciosMovimientosInventario`, estructura básica de `Cotizaciones`, existencia física ni gaps generales de `Pedido` / `Venta`.
- Documentos nuevos creados en `docs/comercial/checkapp/`:
  - `01_AUDITORIA_CHECKAPP_DOMINIOS_ACTUALES.md`
  - `02_PRODUCTOSSERVICIOS_INVENTARIO.md`
  - `03_OC_RECEPCION_EXISTENCIAS.md`
  - `04_COTIZACIONES_ESTADO_ACTUAL.md`
  - `05_PRODUCTO_NO_CATALOGADO.md`
  - `06_FECHA_INSTALACION_SERVICIOS.md`
  - `07_SERVICIOS_OPERADORES.md`
  - `08_USUARIOS_CAPACIDADES_ASISTENCIA.md`
  - `09_FORMAS_PAGO_DOCUMENTOS.md`
  - `10_PEDIDO_MODELO_OBJETIVO.md`
  - `11_COMPROMISO_INVENTARIO.md`
  - `12_VENTA_DESDE_PEDIDO.md`
  - `13_SURTIMIENTO_PARCIAL.md`
  - `14_FLETE_ACTIVOS_FISCAL.md`
  - `15_MAPA_DATOS_COMERCIAL_CHECKAPP.md`
  - `16_GAP_FINAL_CHECKAPP_COMERCIAL.md`
  - `17_PROPUESTA_FUNCIONAL_COMERCIAL.md`
- Cierres documentales nuevos confirmados:
  - `OrdenesCompra` sí existe, pero no se localizó recepción integrada con `ProductosServiciosExistencias` ni con `ProductosServiciosMovimientosInventario`
  - la cadena `OC -> Recepción -> Movimiento -> Existencia` queda marcada como `GAP REAL`
  - recomendación arquitectónica sustentada: mantener inventario físico por empresa y construir compromiso comercial por sucursal
  - `CotizacionesPartidas` hoy exige `idProductoServicio` obligatorio; el concepto pendiente de catálogo requiere adaptación deliberada
  - `FechaInstalacion` y `ObservacionesInstalador` deben vivir por servicio, con opción global de referencia
  - `Operadores` es reutilizable como maestro operativo, pero no existe asignación actual `Servicio -> Operador`
  - `Formas de pago`, `Facturación`, `NC` y `Vale` continúan como gaps reales del destino
  - `Clientes` y `RazonesSociales` sí aportan fiscal básico reusable, pero faltan `UsoCFDI`, `FormaFiscal`, `ClaveProdServ` y `ClaveUnidad`
  - `Activos` debe usarse como contexto operativo / evidencia, no como partida comercial por defecto
- Restricción vigente:
  - queda prohibido generar plan de implementación o modificar módulos funcionales a partir de este cierre hasta revisión final del Product Owner.

## Auditoría CheckApp actual de Órdenes de Compra

- El `2026-08-19` quedó cerrada la auditoría integral solo documental del módulo actual de `OrdenesCompra` y su `Reporte` en CheckApp, usando la auditoría legacy SKNC del `2026-08-18` solo como fuente comparativa.
- Documentos nuevos creados en `docs/compras/`:
  - `AUDITORIA_INTEGRAL_OC_CHECKAPP_ACTUAL_2026-08-19.md`
  - `checkapp-actual/01_ARQUITECTURA_CHECKAPP_OC.md`
  - `checkapp-actual/02_PANTALLA_ACTUAL_OC.md`
  - `checkapp-actual/03_REPORTE_OC_ACTUAL.md`
  - `checkapp-actual/04_MODELO_DATOS_OC_ACTUAL.md`
  - `checkapp-actual/05_COMPARATIVO_CHECKAPP_VS_SKNC.md`
- Hallazgos obligatorios nuevos:
  - CheckApp actual sí tiene módulo real de OC con wizard, reporte, persistencia normalizada, folio seguro por empresa, exportación PDF/Excel y validación backend
  - los estados confirmados actuales son `Borrador`, `Generada` y `Cancelada`
  - `GenerarOrdenCompra` solo formaliza documentalmente la OC; no ejecuta recepción ni inventario
  - no se localizaron aprobación formal, recepción, recepción parcial, pendientes por recibir, seriales ni movimiento automático a `ProductosServiciosExistencias` o `ProductosServiciosMovimientosInventario`
  - la cadena `OC -> Recepción -> Movimiento -> Existencia` sigue siendo un `GAP REAL` del destino actual
  - `Fecha minima` y `Fecha maxima` aparecen en la UI de captura, pero no se localizaron en request, tabla ni persistencia del backend auditado
  - CheckApp actual supera a SKNC en arquitectura técnica y modelo de datos de captura, pero SKNC sigue cubriendo mejor la vida posterior `Generada -> Recepción -> Inventario`
- Restricción vigente:
  - queda prohibido interpretar esta auditoría como autorización de implementación; el backlog comercial continúa congelado y la evolución posterior debe respetar la arquitectura actual de CheckApp.

## Actualización Productos y Servicios 2026-08-19

- El `2026-08-19` se ejecutó implementación real en `ProductosServicios`, con alcance limitado a frontend, MVC proxy, API y SQL estrictamente necesarios para la ampliación del alta / edición.
- Módulos funcionales ampliados:
  - `ProductosServicios`
  - catálogos tenant-aware de `Colecciones`, `Paquetes` y `Atributos`
  - variantes normalizadas por atributo / valor
  - multimedia del producto / servicio reutilizando el patrón operativo de `Activos`
- Capacidades nuevas confirmadas:
  - `Estatus` editable en ficha usando persistencia sobre `Activo`
  - `Colección` seleccionable y alta rápida
  - `Precio de comparación`
  - `Precio unitario` con monto, base y unidad
  - bloque SAT con `ObjetoImpuesto`, `ClaveProductoSat` y `ClaveUnidadSat`
  - switch `EsProductoFisico` con logística condicionada sin borrado silencioso en edición
  - `Paquete` seleccionable y alta rápida
  - `UsaNumeroSerie`
  - `Atributos` con valores y base para generar `Variantes`
  - `Multimedia` con hasta 3 fotos, 1 video y 3 documentos por registro
- Estructuras nuevas esperadas en SQL:
  - `ProductosServiciosColecciones`
  - `ProductosServiciosPaquetes`
  - `ProductosServiciosAtributos`
  - `ProductosServiciosAtributosValores`
  - `ProductosServiciosProductoAtributos`
  - `ProductosServiciosProductoAtributoValores`
  - `ProductosServiciosVariantes`
  - `ProductosServiciosVarianteValores`
  - `ProductosServiciosMultimedia`
- Restricción respetada:
  - no se tocaron funcionalmente `Login`, `Registro`, `Cotizaciones`, `Pedidos`, `Ventas`, `OC`, `Recepción`, `Checklists`, `Activos`, `Roles/Permisos` ni menú, salvo reutilización del patrón multimedia de `Activos` como referencia.

## QA Productos y Servicios 2026-08-20

- El `2026-08-20` se ejecutó rerregresión / QA funcional ampliada en navegador real autenticado sobre `http://localhost:5200/ProductosServicios/Index` usando la sesión de `denisse@checkapp.com.mx` con empresa visible `UMBRELLA`.
- Precheck confirmado:
  - `localhost:5200` y `localhost:5127` seguían activos en los PID `41621` y `41626`
  - el grid cargó `17 registros`
  - el bootstrap visual del módulo fue correcto
  - la tabla SQL nueva seguía aplicada
- Defecto bloqueante reproducido en flujo web:
  - alta rápida de `Colección` desde el modal de `ProductosServicios`
  - captura usada en UI: `QA-COL-20260820-WEB2 / Colección QA Web 2`
  - la UI cerró modal y mostró éxito falso: `La colección fue registrada y quedó seleccionada.`
  - la colección no quedó seleccionada
  - la colección no se insertó en `dbo.ProductosServiciosColecciones`
  - evidencia cruzada: el mismo alta directo al API firmado sí insertó `QA-COL-20260820-DIRECT2`, y tras recargar la página esa colección sí apareció en el selector web
- Conclusión operativa:
  - el bloqueo ya no es SQL base
  - el bloqueo actual queda localizado en el flujo web/proxy del alta rápida de catálogos de `ProductosServicios`, con foco inicial en `wwwroot/js/ProductosServicios/ProductosServicios.js` (`saveCollection`) y su interacción con el proxy MVC `/ProductosServicios/GuardarColeccionProductoServicio`
  - no se modificó código en esta corrida porque la persistencia falsa requería aislar mejor la causa antes de un parche seguro
- Continuación QA del `2026-08-20`:
  - regla permanente del proyecto confirmada: el mensaje `Se inició sesión en otro dispositivo con su usuario` es comportamiento conocido; se debe reingresar y continuar QA, y no debe volver a reportarse como bloqueo ni usarse para solicitar credenciales al Product Owner
  - procesos reciclados de forma controlada solo cuando ya fue necesario cargar correcciones propias:
    - MVC `5200`: `45146 -> 46115`
    - API `5127`: `45145 -> 46113`
  - altas rápidas certificadas en navegador real, logs y SQL con tenant `b17aaece-2b78-4e35-b554-9e694eeb15a7` (`UMBRELLA`):
    - colección `QA-COL-RUNTIME-20260819 / Colección QA Runtime`
    - paquete `Paquete QA Runtime 20260819`
    - atributos `Talla QA Runtime`, `Color QA Runtime` y validación adicional `Material QA Runtime 20260820`
  - microcorrección aplicada en `wwwroot/js/ProductosServicios/ProductosServicios.js`:
    - `saveCollection`, `savePackage` y `saveAttributeCatalog` ahora capturan y restauran selecciones del modal antes/después de `loadCombos()`
    - resultado revalidado: colección y paquete permanecen seleccionados después de crear otro atributo rápido
  - bloqueo real adicional encontrado y corregido durante la misma certificación:
    - `POST /GuardarProductoServicio` devolvía `500`
    - causa raíz: `ObtenerMultimediaProductoAsync` ejecutaba `ExecuteReaderAsync()` sin asociar la transacción activa, desde `SynchronizeProductoMultimediaAsync`
    - microcorrección aplicada en API: `ObtenerMultimediaProductoAsync(..., SqlTransaction? transaction = null)` y reutilización explícita de la transacción activa
  - resultado posterior a la corrección:
    - `POST /GuardarProductoServicio` volvió a responder `200`
    - producto QA persistido: `QA-PRODUCTO-AMPLIADO-20260819`
    - servicio QA persistido: `QA-SERVICIO-AMPLIADO-20260819`
    - reapertura post-F5 del producto confirmada con colección, paquete, `PesoKg=1.23456`, `PrecioComparacion=150.25` y `PrecioUnitarioMonto=12.1`
  - alcance todavía pendiente en esta vuelta:
    - variantes simples/combinadas completas
    - multimedia real con archivos finales
    - regresión transversal de `Login`, `Roles`, `Menú`, `Cotizaciones`, `OC`, `Checklists` y `Activos`
- Continuación QA del `2026-08-21` sobre catálogos y combos:
  - sesión real del PO reutilizada en Chrome sobre `http://localhost:5200/ProductosServicios/Index`
  - defecto visual `Gramo / Gramo` reproducido en primera y segunda apertura del modal `Nuevo`
  - causa raíz demostrada en SQL real: existen dos filas activas distintas en `dbo.ProductosServiciosUnidadesMedida` para la empresa `b17aaece-2b78-4e35-b554-9e694eeb15a7`:
    - `09a15524-a9c4-400b-9fa0-db0d9e979364` -> `Codigo=001`, `Nombre=Gramo`, `Abreviatura=g`, sin referencias
    - `842ccb42-db3d-4556-8f52-33ee975a4c26` -> `Codigo=002`, `Nombre=Gramo`, `Abreviatura=g`, sin referencias
  - diagnóstico cerrado:
    - no hubo mezcla de empresa
    - no hubo duplicación adicional por Select2 ni por reopen del modal
    - el combo reflejaba 1:1 los datos activos de SQL y por eso mostraba dos etiquetas idénticas
  - brecha funcional identificada:
    - SQL ya tenía unicidad por `idEmpresa + Codigo/Numero`
    - API todavía no impedía duplicados lógicos por `Nombre`
  - microcorrecciones aplicadas:
    - API `ProductosServiciosController` ahora bloquea nuevos duplicados por nombre en:
      - categoría por `Nombre + AplicaA`
      - marca por `Nombre`
      - colección por `Nombre`
      - unidad por `Nombre`
    - mensajes funcionales devueltos:
      - `Ya existe una categoría con este código.`
      - `Ya existe una categoría con este nombre.`
      - `Ya existe una marca con este código.`
      - `Ya existe una marca con este nombre.`
      - `Ya existe una colección con este número.`
      - `Ya existe una colección con este nombre.`
      - `Ya existe una unidad de medida con este código.`
      - `Ya existe una unidad de medida con este nombre.`
    - frontend `ProductosServicios.js` ahora desambigüa duplicados históricos en combos sin borrar datos:
      - ejemplo validado: `Gramo · 001` y `Gramo · 002`
  - QA real posterior a la corrección:
    - categoría, marca, colección y unidad:
      - duplicado por nombre bloqueado con mensaje correcto
      - duplicado por código/número bloqueado con mensaje correcto
      - alta válida controlada funcionando y quedando seleccionada
    - combos nativos certificados en flujo `select -> clear -> reselect`:
      - tipo
      - categoría
      - marca
      - colección
      - unidad
      - objeto de impuesto
      - paquete
  - restricciones respetadas:
    - no se ejecutó `DELETE`
    - no se ejecutó `UPDATE` de limpieza de datos
    - no se modificó schema SQL
  - cobertura pendiente explícita:
    - SAT producto / SAT unidad no quedaron certificados en esta vuelta de automatización; no marcar como cerrados sin QA manual adicional
- TICKET 05 — Cierre funcional final ejecutado el `2026-08-24` sin reabrir alcance ni reimplementar flujos completos.
  - frontend `ProductosServicios`:
    - `Categoría`, `Marca` y `Unidad` quedaron unificados sobre el mismo parcial Razor `_ProductosServiciosCatalogModal.cshtml`
    - `ProductosServicios.js` y `ProductosServiciosCatalogos.js` ahora consumen el helper compartido `wwwroot/js/ProductosServicios/ProductosServiciosCatalogModalShared.js`
    - `node --check` cerró sin error para:
      - `ProductosServiciosCatalogModalShared.js`
      - `ProductosServiciosCatalogos.js`
      - `ProductosServicios.js`
  - SQL real ejecutado con autorización del PO:
    - se reconfirmó ausencia de duplicados por `(idEmpresa, Codigo)` en `dbo.ActivosMarcas` y `dbo.ActivosProveedores`
    - se eliminaron únicamente históricos autorizados sin referencias:
      - `ORD-QA-27`
      - `VIS-QA-27`
    - se creó y dejó versionado `inspectorapi/checklistWs/Scripts/activos-catalogos-unique-codigos-up.sql`
    - índices reales creados:
      - `UX_ActivosMarcas_IdEmpresa_Codigo`
      - `UX_ActivosProveedores_IdEmpresa_Codigo`
  - seguridad multiempresa previamente aplicada en Activos se mantiene vigente:
    - el proxy MVC firma contexto empresa
    - el API rechaza discrepancias entre sesión activa y empresa solicitada
  - builds finales:
    - `dotnet build inspectorapi/checklistWs/checklistWs.csproj` correcto con warnings legacy
    - `dotnet build inspector/checklist/checklist.csproj` correcto con warnings legacy
  - bloqueo real que impide certificar QA web final en esta vuelta:
    - la automatización disponible en navegador cayó a login en `http://localhost:5200/`
    - no se localizaron credenciales reutilizables seguras en el repo
    - por lo tanto la validación UI real de readonly/cancel/combos/regresión de Ticket 05 no puede marcarse cerrada sin sesión autenticada activa
- Ticket 06 — actualización alta Productos y Servicios ejecutado el `2026-08-25` (`Tuesday, August 25, 2026`):
  - alcance implementado sin salir de Ticket 06:
    - redistribución de `Información general` en `ProductosServicios/Index`
    - `Estatus` cambió de combo a switch visual `Activo/Inactivo`
    - `Tags` migró a catálogo relacional + relación `ProductoServicio ↔ Tag`, con multiselección, chips y alta inline
    - `Variantes` agregó `Costo` inmediatamente antes de `Precio`
  - backend / SQL ajustados:
    - nuevos DTO/request para `Tags` y `Costo` por variante
    - nuevo endpoint `GuardarTagProductoServicio`
    - persistencia relacional en `dbo.ProductosServiciosTags` y `dbo.ProductosServiciosProductoTags`
    - `productos-servicios-up.sql` quedó idempotente con tablas, índices y columna `ProductosServiciosVariantes.Costo`
  - defecto adicional real encontrado durante la validación del `2026-08-25`:
    - `ObtenerProductosServicios` disparó `SqlException 8649`
    - mensaje: `The query has been canceled because the estimated cost of this query (4645) exceeds the configured threshold of 3000`
    - causa raíz: el listado seguía usando `OUTER APPLY` correlacionados para multimedia, variantes y tags tras la ampliación de Ticket 06
    - corrección mínima aplicada:
      - el listado pasó a `LEFT JOIN` sobre agregados por `idEmpresa + idProductoServicio`
      - después del relanzamiento del API en `http://localhost:5127`, la recarga real de `ProductosServicios/Index` volvió a mostrar encabezados y acciones del grid sin repetir el error en logs del API
  - estado real de QA al `2026-08-25`:
    - `BUILD`:
      - `dotnet build inspectorapi/checklistWs/checklistWs.csproj` correcto con warnings legacy preexistentes
      - `dotnet build inspector/checklist/checklist.csproj` correcto con warnings legacy preexistentes
    - `REAL UI`:
      - sesión real reutilizada en Chrome con empresa visible `UMBRELLA`
      - la pantalla `ProductosServicios/Index` cargó shell, contadores y grid
      - persistió el overlay heredado `Se inició sesión en otro dispositivo con su usuario`
      - el wrapper de automatización no permitió abrir el modal `Nuevo` ni editar detrás del overlay, por lo que la cobertura UI completa de altas/edición/tags/variantes quedó pendiente
    - `REAL HTTP`:
      - el módulo real volvió a consumir el listado después de corregir el costo del query
      - no quedó certificada una corrida completa de guardado autenticado vía navegador automatizado en esta vuelta
    - `REAL SQL`:
      - el esquema de Ticket 06 quedó aplicado previamente en la base compartida
      - en esta vuelta del `2026-08-25` no fue posible reabrir la conexión SQL directa desde shell con `db_a883c3_checklist_admin` porque el servidor devolvió `Login failed`, así que no se infló evidencia SQL adicional
  - dictamen honesto al cierre de esta corrida:
    - Ticket 06 quedó implementado y endurecido técnicamente
    - Ticket 06 todavía no puede marcarse `CERTIFICADO` mientras la QA UI autenticada completa siga bloqueada por la limitación real del overlay/sesión en la automatización disponible
- Ticket 07 — ficha técnica de producto / servicio ejecutado el `2026-08-25` (`Tuesday, August 25, 2026`):
  - alcance implementado sin crear tabla nueva ni duplicar motor PDF:
    - nueva acción `Ficha técnica` en el listado `ProductosServicios/Index`
    - modal real dentro de CheckApp con vista previa de ficha técnica
    - descarga PDF reutilizando el patrón documental vigente de MVC proxy + API + `QuestPDF`
    - soporte real para `Producto` y `Servicio` con ocultamiento de secciones no aplicables
  - datos reutilizados desde el modelo actual:
    - `ProductosServicios`
    - `ProductosServiciosVariantes`
    - `ProductosServiciosMultimedia`
    - atributos, tags, existencias, SAT, colección, unidad y marca según corresponda
    - no se creó tabla `FichaTecnica`
  - archivos principales tocados:
    - `checklist/Controllers/ProductosServicios/ProductosServiciosController.cs`
    - `checklist/Views/ProductosServicios/Index.cshtml`
    - `checklist/wwwroot/js/ProductosServicios/ProductosServicios.js`
    - `checklist/wwwroot/css/ProductosServicios/ProductosServicios.css`
    - `checklistWs/Controllers/ProductosServicios/ProductosServiciosController.cs`
    - `checklistWs/Models/ProductosServicios/ProductosServiciosModels.cs`
  - defectos reales encontrados y corregidos en la misma corrida:
    - el click en `Ficha técnica` no abría modal por referencia nula al modal API; se corrigió resolviendo el modal de forma perezosa al momento del click
    - el PDF fallaba en `QuestPDF` por escribir múltiples hijos sobre el mismo contenedor en:
      - imagen principal de `ComposeFichaGeneralSection`
      - imagen por fila en `ComposeFichaVariantsSection`
    - ambas correcciones se limitaron a composición PDF; no se alteró login, sesión, Firebase ni tickets congelados
  - validación real cerrada:
    - modal producto real abierto en Chrome: `Aceite Motor Sintetico`
    - modal servicio real abierto en Chrome: `Cambio de Aceite`
    - descarga real iniciada desde la UI en ambos casos
    - PDFs generados en `Downloads`:
      - `FichaTecnica_001_Aceite Motor Sintetico.pdf`
      - `FichaTecnica_002_Cambio de Aceite.pdf`
    - render visual verificado:
      - producto conserva secciones de fiscal, físico, inventario, atributos y variantes
      - servicio solo muestra contenido aplicable y oculta secciones no correspondientes
  - compilación final:
    - `dotnet build inspectorapi/checklistWs/checklistWs.csproj` correcto con warnings legacy
    - `dotnet build inspector/checklist/checklist.csproj` correcto con warnings legacy
  - restricciones respetadas:
    - sin refactor transversal
    - sin nueva librería PDF
    - sin tabla nueva para ficha técnica
    - sin cambios a autenticación o sesión

## Ticket 09 - Certificación visual autenticada (2026-09-03)

- Sesión manual autenticada en `UMBRELLA`; sin reinicios, cambios de código ni SQL durante la corrida.
- PASS real en `QA-T03-CERT-20260821`: grid, altas Sixpack/Paquete 10, edición, bajas lógicas, predeterminada única y sincronización de `PrecioPublico`.
- Limpieza final confirmada: `Pieza | 1 PZA | $99.00 | predeterminada`; `Precio unitario` permaneció `$0.00`.
- PASS: el servicio activo `Cambio de Aceite` no muestra Presentaciones de venta y conserva precios.
- Procesos vigentes: frontend PID `39900` en `5200`; API PID `39891` en `5127`.
- No certificados: motor autenticado y sus casos, multitenant cruzado, decimales, bloqueo de unidad, F5, tablet y móvil. No declararlos PASS.
- POS, ventas, inventario E2E y Ticket 08 no se modificaron.


- TICKET 10 — corrección UX por QA del Product Owner, `2026-09-07`:
  - Precios: ayudas por click/tap y ancho de Unidad base igual a la columna real de Categoría en desktop/tablet/móvil.
  - Presentaciones: sin Nombre manual ni columna redundante; cantidad + unidad, equivalencia compacta con sufijo, ayudas y modal compacto. API deriva Nombre legacy del catálogo en alta inicial/individual y edición; sin migraciones.
  - Fórmulas, factores, 53 Sistema, CRUD Unidades, Login/Auth, IVA, Ticket 08, POS e inventario operativo intactos.
  - QA acotada PASS: Sixpack 6 pz/$50, Metro 100 cm readonly, Kilogramo 2.2046 lb readonly; alta/edición sin Nombre, precio predeterminado, responsive 1890/820/390 sin overflow; builds sin errores y sintaxis JS PASS.
  - Limpieza final: 2 productos de trabajo y 55 unidades activas; 0 productos/presentaciones QA adicionales activos. Sixpack temporal dado de baja.
  - Evidencia: `inspector/docs/qa/ux-precios-presentaciones-ticket10-20260907/INFORME_MOKA.md` (67 puntos).
  - Aviso preexistente al reabrir productos con presentaciones («No puedes cambiar la unidad base») documentado fuera de alcance; no se alteró la protección.
  - Estado: listo para segundo QA visual del Product Owner; no declarar Ticket 10 cerrado.


## Instrucción permanente del Product Owner — puertos locales

- Al terminar cualquier trabajo o QA local, liberar siempre los puertos 5200 y 5127 deteniendo los servidores del proyecto y comprobar que no queden listeners. No dejarlos funcionando al entregar, salvo instrucción posterior explícita del Product Owner.


- TICKET 10 — segundo QA del Product Owner, `2026-09-07`:
  - Cinco ayudas coordinadas: una visible; cierre fuera/otra ayuda/Escape/modal/card. Labels explícitos evitan activar ayuda al pulsar selector.
  - Unidad base y venta agrupadas Peso/Volumen/Longitud/Área/Por artículo/Tiempo/Otra, nombre+abreviatura y búsqueda Select2.
  - Causa Paquete: alta rápida perdía TipoUnidad y demás metadata local. Se consulta registro completo y conserva metadata; refresco sin F5 comprobado.
  - OTHER activa admite equivalencia manual con cualquier base según instrucción PO. Ajustados sólo predicados de admisión manual en API; fórmulas/factores/precisión y motor intactos.
  - Labels Cantidad de venta / Cantidad en inventario y ayudas actualizadas. QA PASS: Paquete 6 pz/$50, Metro 100 cm readonly, Kilogramo 2.2046 lb readonly, búsqueda y responsive; builds sin errores.
  - Limpieza: 2 productos activos, 56 unidades activas (incluye Paquete del PO); unidad/producto/presentación temporales dados de baja. 53 Sistema idénticas.
  - Puertos 5200 y 5127 liberados al entregar, por instrucción permanente.
  - Informe completo: `inspector/docs/qa/segundo-qa-po-ticket10-20260907/INFORME_MOKA.md`. Listo para siguiente QA visual; no declarar cerrado.


- TICKET 10 — nueva regla aprobada Precio público / presentación base, `2026-09-07`:
  - Esta instrucción posterior del PO REEMPLAZA la regla anterior de sincronización desde una presentación predeterminada elegida: PrecioPublico es el precio de UNA unidad base.
  - Base automática única 1 unidad de venta base → 1 unidad inventario; PrecioPublico la actualiza. Adicionales con precios independientes nunca sobrescriben PrecioPublico.
  - Sin elección Predeterminada en UI. Campo legacy conservado/derivado sólo para base; no hay consumidores POS actuales. No inventar una función futura ni reactivar sincronización desde paquetes.
  - Caso del PO era borrador Nuevo sin id/nombre/código/categoría, no persistido. Se documentó antes y se guardó con identidad de prueba comunicada: QA-T10-PRECIO-BASE, Producto QA T10 Precio base, Alimentos, id 4ffbb00e-d4b3-4199-981d-5714a707b516. Conservar para continuar QA.
  - Final: Pieza1/1 $100, Paquete6 $250, Paquete12 $480; costo80, comparación120, ganancia20, margen20%. Guardar/F5/reapertura PASS; cambio público110 sólo cambia base; paquetes260/500 no cambian público; importes restaurados.
  - API bloquea alta duplicada/edición directa/baja de base. Edición de borrador conserva id. Sin migraciones/SQL estructural ni cambios en unidad base, conversiones, IVA, Ticket08, POS, inventario o Auth.
  - Builds sin errores; sintaxis/diff PASS. Puertos5200/5127 libres al entregar.
  - Informe45: inspector/docs/qa/precio-base-ticket10-20260907/INFORME_MOKA.md. Aviso preexistente de unidad base al cargar producto documentado fuera de alcance. No declarar ticket cerrado.


- TICKET 10 — validaciones y ficha técnica, 2026-09-08:
  - Orden general Por artículo/Peso/Volumen/Longitud/Área/Tiempo/Otra; unidad base excluida de venta adicional. API rechaza repetición y duplicados activos por cantidad/unidad/equivalencia a 4 decimales, también alta inicial/edición, sin precio en llave.
  - Ficha/PDF añaden ganancia/margen y presentaciones activas para Producto; Servicio conserva sólo valores aplicables. Motor, factores, catálogo, IVA y Ticket08 sin cambios.
  - API y PDF real verificados; QA visual/F5/responsive pendientes porque Chrome no tiene sesión. No declarar cerrado/aprobado.
  - Instrucción posterior explícita de esta entrega: dejar 5200/5127 activos para QA manual.
  - Nueva limpieza autorizada sustituye conservar fixture anterior: QA-T10-PRECIO-BASE y sus presentaciones archivados. Final 2 registros de trabajo, 53 Sistema + 3 personalizadas; Paquete activo. Datos de trabajo idénticos.
  - Informe: inspector/docs/qa/validaciones-ficha-ticket10-20260908/INFORME_MOKA.md.
- TICKET 11 implementado el 2026-09-10 dentro de alcance: ProductosServicios MVC obtiene tenant solo de sesion/claims, elimina fallback de `idEmpresa`/`empresa` desde query y filtra campos tenant manipulables en multipart. El proxy HMAC se conserva como integridad MVC/API; la API valida despues contra Firebase `Conexiones/{EmpresaKey}` antes de abrir SQL.
- QA T11 frontend/MVC: `dotnet build inspector/checklist/checklist.csproj` PASS con warnings legacy. No se modifico UI, Ticket 10, Auth general, Login, permisos, roles, datos, schema, Hosting ni Firebase.
- Documento de entrega: `docs/database/TICKET11_RESOLUCION_TENANT_BASE_FIREBASE_20260910.md`. Estado: listo para QA manual del Product Owner, sin cierre administrativo.

- TICKET 12 implementado el 2026-09-10 sin cambios funcionales en frontend/MVC: DatabaseIdentity y agrupación viven en API. ProductosServicios UI, CRUD, precios, inventario, atributos, variantes, presentaciones, ficha técnica, PDF, Login/Auth, sesión, roles, permisos, Firebase y Hosting quedan intactos.
- Regla arquitectónica vigente: una base física puede contener N tenants; schema futuro por DatabaseIdentity+Scope; datos aislados por idEmpresa; DDL futuro una vez por base/scope, no por tenant. T13+ pendiente y no implementado.
- QA T12 frontend: build MVC requerido para regresión de compilación; no se levantó entorno visual salvo necesidad. Mantener instrucción permanente de liberar 5200/5127 al entregar.

- TICKET 13 implementado el 2026-09-10 sin cambios funcionales en frontend/MVC: el clasificador por `DatabaseIdentity + Scope` vive en API. ProductosServicios UI, CRUD, precios, inventario, atributos, variantes, presentaciones, multimedia, ficha técnica, PDF, Login/Auth, sesión, roles, permisos, Firebase y Hosting quedan intactos.
- Estado real QA read-only empresa 163 para scope `ProductosServicios`: `Unknown` por `VERSION_EVIDENCE_MISSING` con 20/20 tablas; no se inventa `Current` hasta T14/T15. Build MVC PASS con warnings legacy.
- Regresión consola: GET sin sesión a `/ProductosServicios/Index` redirige a Login con HTTP 200; listado/ficha autenticados quedan para QA manual del Product Owner. Mantener instrucción de no detener procesos 5200/5127 preexistentes del PO.

- TICKET 14 implementado el 2026-09-10 sin cambios funcionales en frontend/MVC: control de versión/trazabilidad vive en API y base física. ProductosServicios UI, CRUD, precios, inventario, atributos, variantes, presentaciones, multimedia, ficha técnica, PDF, Login/Auth, sesión, roles, permisos, Firebase y Hosting quedan intactos.
- QA real 163 creó/verificó sólo `CheckAppSchemaState`, `CheckAppSchemaHistory` y `CheckAppSchemaAttempts`; no se insertó versión ficticia ni datos de negocio. T13 posterior sigue `Unknown/VERSION_EVIDENCE_MISSING` con 20/20 tablas hasta adopción futura T15/T18.
- Build MVC PASS con warnings legacy; GET sin sesión a `/ProductosServicios/Index` redirige a Login con HTTP 200. Listado/ficha autenticados quedan para QA manual del Product Owner. Respetar procesos preexistentes 5200/5127.
# MOKA Sucursales/Razones/Regiones - 2026-09-17

- Jerarquia vigente: `04000000` Ajustes y `04003000` Sucursales son agrupadores solo Acceso; `04003100` ABC Sucursales, `04004000` Razones Sociales y `04005000` Regiones son pantallas funcionales con Acceso + Escritura.
- No usar `04003000` como permiso funcional de ABC Sucursales salvo compatibilidad legacy: si un rol viejo trae `04003000` sin hijos, se interpreta temporalmente como ABC Sucursales hasta que RolesPermisos lo guarde en la estructura nueva.
- Scope tecnico aprobado para estos tres catalogos: `Sucursales`. T25 permanece FROZEN; no tocar Hosting, Firebase, Conexiones, bases T25, Denisse/SuperAdmin, DDL destructivo ni ProductosServicios por este patron.
- Certificacion SQL real `CheckAppErp` del scope `Sucursales` V1: PASS para bootstrap, idempotencia, drift reversible, locking, CRUD multitenant, limpieza de fixtures y gate `COMPATIBLE`. Documento: `inspector/docs/database/TICKET_SCOPE_SUCURSALES_V1_CERTIFICACION_CHECKAPPERP_20260917.md`.
- Cierre final posterior: AuthZ real PASS contra `db_a883c3_checklist`; `CheckAppErp` no requiere `dbo.Usuarios`/`dbo.Roles`. ProductosServicios en `CheckAppErp` migrado a V2 por T17, `SchemaOk`, `DriftCount=0`, gate `COMPATIBLE`. T25 sigue `FROZEN`.

# MOKA UI/UX runtime - 2026-09-17

- Para declarar UI/UX CheckApp PASS se requiere comparacion visual autenticada en navegador contra ProductosServicios; build, CSS y markup no sustituyen runtime real.
- Si Codex levanta un puerto temporal, debe detenerlo y verificarlo libre antes de entregar.
- Si `5200`/`5127` ya estaban activos manualmente por el Product Owner antes del trabajo, no detenerlos; dejarlos intactos y reportarlo.

# MOKA BL-03 FASE A OC-02 - 2026-09-21

- OC-02 no implemento UI final ni Recepcion. MVC debe tratar Ordenes de Compra como schema/API preparado, no como flujo funcional nuevo certificado.
- Scope API `OrdenesCompra` V1 certificado tecnicamente: hash `dcccb6270d0642625823ac410a273431368f26d035d21cc28e47fb8301d8af55`, drift `SchemaOk`, 43 OC y 88 detalles preservados.
- PresentacionCompra es concepto de compra separado de PresentacionVenta; no asumir precios de venta ni sincronizacion de PrecioPublico desde OC.
- Limpieza inventario historico queda BLOQUEADA: 1 registro en `ProductosServiciosExistencias`, 0 deletes. No usar `UNKNOWN` ni borrar inventario sin ticket de inventario aprobado.
- REC-01 no ejecutado, Legacy intacto, T25 y reporte lider FROZEN. Siguiente recomendado: `INV-01 Scope Inventario V1 por Sucursal y Variante; NO EJECUTAR`.

# MOKA BL-03 FASE A INV-01 - 2026-09-21

- API creo/certifico scope `Inventario` V1 tecnico: `InventarioSaldos`, `InventarioMovimientos`, `InventarioSeries`, hash `146bd87ec94a7f69f9c84d61c867ee7e99ccf931138d843b0356573fe0e293b2`, drift `SchemaOk`, gate `COMPATIBLE`.
- MVC no tiene UI nueva de Inventario ni Recepcion. No redirigir pantallas actuales a `InventarioSaldos` hasta ticket funcional aprobado.
- `ProductosServiciosExistencias` sigue vivo por seguridad: `Aceite Motor Sintetico` mantiene existencia legacy 10/minimo 5/costo 605 y la UI/runtime de ProductosServicios lo lee. INV-01 queda BLOQUEADO, no PASS, porque no hay DELETE seguro ni autorizacion PO de perdida/asignacion real.
- No usar `UNKNOWN`, no sucursal ficticia, no borrar stock historico, no conectar REC-01. Siguiente recomendado: `INV-02 Resolucion PO de stock historico incompatible; NO EJECUTAR`.
- 2026-09-21 #MOKA BL-03 SEC-01R cerrado / PASS TECNICO: documento `inspector/docs/compras/BL03_REAPERTURA_SEC01R_ROLES_PERMISOS_OC_RECEPCION_20260921.md`. RolesPermisos Proveeduria certifica `05003000/05003001/05003002` y `05004000/05004001/05004002`: agrupadores solo Acceso, hijos Acceso+Escritura independientes, padre no concede hijos, SuperAdmin protegido. Menu lateral OC muestra solo hijos autorizados; Recepcion tiene permisos definidos pero NO links `/Activos/Recepcion/*` hasta UI funcional. Conciliacion OC detalle: 88 fisicos, 79 activos, 9 inactivos/baja; no se perdieron partidas. OC-03 queda LISTO QA PO, no aprobado PO.
- 2026-09-21 #MOKA incidente QA real SuperAdmin/OC-03 corregido: documento `inspector/docs/compras/BL03_INCIDENTE_QA_REAL_SUPERADMIN_USUARIO_ACTIVO_OC03_20260921.md`. Regla permanente: SuperAdmin es protegido/no editable; nuevas opciones registradas oficialmente deben resolverse automaticamente por mecanismo oficial, sin exigir al PO activar switches, sin modificar JSON y sin quitar proteccion. RolesPermisos debe mostrar permisos efectivos ON + disabled para SuperAdmin. Nueva OC debe transmitir identidad oficial string/Firebase UID para AuthZ y GUID solo cuando exista para auditoria. Recepcion puede resolver ALLOW sin links navegables hasta UI funcional.

# MOKA PS-ACT-01S catalogos visual aprobado - 2026-09-25

- Estado documental: `PATRON CHECKAPP OFICIAL - CATALOGOS V1 — APROBADO PO`; Golden Master SIMPLE/COMPACTO `PS-ACT-01S-R5`. Ver `inspector/docs/pattern/PATRON_CHECKAPP_CATALOGOS_V1_20260925.md`.
- Los cinco catalogos de Productos y Servicios (`Categorias`, `Marcas`, `Unidades de medida`, `Colecciones`, `Etiquetas`) deben compartir `_ProductosServiciosCatalogModal` tanto en quick-create desde `/ProductosServicios/Index` como en Alta/Edicion de sus CRUD independientes.
- Etiquetas expone solo `Nombre`: sin Descripcion visible, sin editor HTML y sin DDL destructivo por este refinamiento.
- Mantener BL-03, Ordenes de compra, Recepcion, Curvas, T25, Legacy y Parte 2 FROZEN en este alcance.

# MOKA LP-07R5 ListaPrecios UMBRELLA - 2026-09-30

- UMBRELLA empresa `163` fue migrado/certificado en SQL real por mecanismo tenant normal: V1 `d4f0bbdc05f56c96026d6364f9c333799ccb0ddc9acdf8993fe040b92b48ce7e` -> V2 `e7a388ec985a19fb2b3beb73e8c2cf28d5dda17d3f3bb2f0363683c166092882`.
- Final SQL: `Current`, drift `SchemaOk/0`, gate `COMPATIBLE`, 4 tablas/71 columnas/19 indices/4 PK/9 FK/19 CHECK, segunda corrida `NO_PENDING_MIGRATIONS`, datos de listas/detalles preservados y cleanup fixtures `0`.
- QA funcional API sobre V2 PASS: producto, servicio, variante, PresentacionVenta, precio especifico, precio `0.00`, lista default/fallback, baja logica, cross-tenant fail-closed, consulta/filtros/export source data.
- MVC no cambio vistas/CSS/JS en LP-07R5. Build MVC PASS. Runtime visual autenticado queda pendiente: `/ListaPrecios/Index` redirigio a Login en navegador sin sesion reutilizable; no introducir credenciales ni forzar login. Puertos 5200/5127 liberados.

# MOKA LP-07C regla PO global - 2026-09-30

- `checklist/wwwroot/js/Utilerias.js` y `checklist/Views/Shared/_Layout.cshtml` quedan FROZEN para LP-07 y derivados. No modificarlos sin autorizacion PO explicita y ticket dedicado.
- LP-07C retiro cambios R8 de ambos archivos y los dejo sin diff local. Menu/global queda fuera de alcance de ListaPrecios salvo ticket separado.
- ListaPrecios debe resolver filtros desde backend/API/SQL como fuente de verdad. No filtrar artificialmente en JS filas recibidas para ocultar defectos del API.
- No ejecutar LP-08 desde contexto LP-07/LP-07C.
- 2026-09-30 #MOKA LP-08 API + Motor V2 comercial ListaPrecios: documento `inspector/docs/lista-precios/LP_08_API_MOTOR_V2_ADMINISTRACION_COMERCIAL_20260930.md`. API extiende el motor LP-03 sobre V2 LP-07 con snapshot comercial, descuento, redondeo, vigencias, preview sin persistencia e historico minimo `INDIVIDUAL`. Lista valida `1..10`; fuera de rango `LISTA_INVALIDA`; duplicidad `DUPLICADO`; promociones/monedero no se aplican por contrato. QA local API PASS: `ListaPreciosServiceTests 37/37`, suite API `598/598`. SQL real CheckAppErp/UMBRELLA pendiente por falta de credencial runtime; no se imprimieron ni persistieron secretos. Sin MVC visual, sin schema/migraciones/runner, sin tenant resolver, sin Auth/Login/Firebase/Session/Cookies/Claims/Program.cs, sin ProductosServicios funcional, sin consumidores, sin Legacy.

# MOKA LP-10 Filtros Avanzados ListaPrecios - 2026-09-30

- LP-10 CERRADO: filtros avanzados CheckApp certificados en `/ListaPrecios/Index`. Documento: `inspector/docs/lista-precios/LP_10_FILTROS_AVANZADOS_CHECKAPP_20260930.md`.
- MVC agrega filtros visuales compactos para coleccion, etiqueta, atributo, variante, presentacion venta, precio minimo/maximo y descuento, preservando busqueda/lista/tipo/categoria/marca/estatus/limpiar y DynamicGrid/Excel.
- Los filtros son server-side via API/MVC proxy; no filtrar artificialmente en JS filas ya recibidas. Tipo Servicio debe deshabilitar Variante y PresentacionVenta.
- QA autenticada UMBRELLA 163 PASS: base 10 registros (9 productos, 1 servicio), Categoria Mantenimiento 1 servicio, Tipo Servicio 1 y combos incompatibles disabled, busqueda sin resultados 0, rango invalido feedback, Limpiar+F5 vuelve a 10.
- Existencia/Ventas quedan PENDIENTES por LP-13/Inventario y LP-19/Ventas; no inventar reglas.
- FROZEN preservado: `checklist/wwwroot/js/Utilerias.js`, `checklist/Views/Shared/_Layout.cshtml`, `checklist/wwwroot/js/checkapp-ui.js`, Auth/Login/Firebase/Session/Cookies/Claims, Schema V2, migraciones/runner, ProductosServicios funcional, Legacy.
- Siguiente ticket: LP-11. NO EJECUTAR sin handoff PO.

# MOKA LP-11 Fotografias ListaPrecios - 2026-09-30

- LP-11 implementado con bloqueo de cierre: fotografias reales integradas en `/ListaPrecios/Index` reutilizando el patron CheckApp de ProductosServicios. Documento: `inspector/docs/lista-precios/LP_11_FOTOGRAFIAS_LISTA_PRECIOS_20260930.md`.
- MVC agrega columna visual `Foto` en DynamicGrid y contexto de foto en edicion LP-09. No agrega carga, baja ni edicion de imagenes desde ListaPrecios.
- Producto/Servicio usan imagen oficial de `ProductosServicios`; Variante usa imagen propia y fallback al producto; PresentacionVenta usa fallback al producto porque no tiene imagen propia en el modelo actual.
- QA UMBRELLA 163 parcial PASS: 10 registros reales con URLs Firebase oficiales, variante propia, fallback variante/producto, fallback presentacion/producto, servicio con imagen, filtros LP-10 preservados, Excel sin exportar imagenes. Cierre bloqueado por falta de certificacion responsive 820/390 en navegador con viewport controlable.
- Regresion PASS: `ListaPreciosServiceTests 50/50`, full suite API `612/612`, build API PASS, build MVC PASS, `node --check` PASS, `git diff --check` PASS.
- FROZEN preservado: `checklist/wwwroot/js/Utilerias.js`, `checklist/Views/Shared/_Layout.cshtml`, `checklist/wwwroot/js/checkapp-ui.js`, Auth/Login/Firebase/Session/Cookies/Claims, Schema V2, migraciones/runner, ProductosServicios funcional, Legacy.
- Siguiente ticket: LP-12. NO EJECUTAR sin revision PO y cierre responsive LP-11.

# MOKA LP-11R3 cierre ListaPrecios - 2026-09-30

- LP-11 CERRADO: fotografias certificadas, responsive autenticado PASS y LP-09 mobile PASS. Documento: `docs/lista-precios/LP_11_FOTOGRAFIAS_LISTA_PRECIOS_20260930.md`.
- LP-11R2 contiene Mobile 390 con CSS local: `390/390`, `bodyScrollWidth=390`; Desktop 1440, Tablet 820 y resize sin F5 PASS. CSS certificado hash `e255b24f0492d4d9c6b5f3e6806c5f40b81199fb7bfb240c3b06e3a2fd638958`.
- LP-11R3 mueve la delegacion Editar de `#grListaPrecios` a `#gridListaPreciosHost`; tabla y cards reutilizan exactamente el mismo flujo LP-09, sin handlers duplicados. Producto, Servicio, Variante y PresentacionVenta mobile PASS; Preview/Historial PASS sin escritura.
- Regresion PASS: focales `61/61`, ListaPreciosServiceTests `50/50`, suite `612/612`, builds API/MVC, node, diff y secret scan PASS. Sin SQL/DDL/fixtures ni cambios de datos, usuarios o roles.
- `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Auth, Schema, ProductosServicios y Legacy permanecen FROZEN/sin cambios.
- LP-12 es el siguiente ticket y NO fue ejecutado. Esperar revision PO.

# MOKA LP-14 ajuste masivo - 2026-09-30

- LP-14 implementa seleccion explicita, preview sin persistencia, confirmacion y lote transaccional sobre el motor LP-08. Precio/Descuento admiten valor exacto, monto +/- y porcentaje +/-; historial usa origen `MASIVO` y correlacion comun.
- Permisos preservados: preview `05001008`, ejecucion `05001009`; filtro nunca equivale a autorizacion de escritura. LP-15 no ejecutado.
- Regresion tecnica PASS: `ListaPreciosServiceTests 69/69`, full suite `634/634`, builds API/MVC, node, diff y secret scan. Cierre BLOQUEADO porque los perfiles de navegador redirigieron a Login sin sesion reutilizable; UMBRELLA 163 y responsive autenticado no se certificaron.
- `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Schema, Auth/Login/Firebase, Inventario, ProductosServicios funcional y Legacy permanecen FROZEN/sin cambios. Documento: `docs/lista-precios/LP_14_AJUSTE_MASIVO_PRECIOS_20260930.md`.

# MOKA LP-16 descuento por marca - 2026-09-30

- LP-16 CERRADO: descuento por marca certificado en UMBRELLA 163. Documento: `docs/lista-precios/LP_16_DESCUENTO_POR_MARCA_20260930.md`.
- Universo server-side por marca; reemplazo exacto de `DescuentoPct`; crea configuracion inexistente, reactiva inactiva y omite no-op. Ejecucion Serializable con rollback total, historial `DESCUENTO_MARCA` y CorrelationId comun.
- QA autenticada Mobil 1 Lista 10: 9 evaluados/afectados, 6 creaciones, 3 reactivaciones y precio `0.00` preservado; segundo preview 0 afectados/9 omitidos. Cleanup UI oficial 9->0, fallback restaurado, residuos 0 y datos legitimos modificados 0.
- Regresion PASS: `ListaPreciosServiceTests 115/115`, suite `682/682`, builds API/MVC, node, diff y secret scan. Responsive 1440/820/390 PASS.
- `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Schema, Auth, Inventario, ProductosServicios funcional y Legacy siguen FROZEN. LP-17 no ejecutado; esperar revision PO.

# MOKA LP-17 Excel operativo ampliado - 2026-09-30

- LP-17 CERRADO: XLSX del DynamicGrid exporta el universo filtrado completo, no solo la pagina 25/50/100. Documento: `docs/lista-precios/LP_17_EXCEL_OPERATIVO_AMPLIADO_20260930.md`.
- Columnas certificadas: Identidad, Codigo, Tipo, Categoria, Marca, Identidad vendible, Lista, Precio Base, Precio Lista, Descuento, Precio final, Existencia, Origen y Estatus. Foto/URL/Acciones/HTML/tenant/IDs tecnicos/CorrelationId quedan fuera. Servicio usa Existencia `N/A`.
- QA autenticada UMBRELLA 163: XLSX fisicos OpenXML PASS; A sin filtros 10, B Servicio 1, C Marca 9, D combinados 4, E sin existencia 9 y dataset vacio 0 con encabezados. Cleanup Excel final 0; datos/fixtures/usuarios/roles modificados 0.
- Responsive PASS: 1440, 820 y 390 exactos; mobile `bodyScrollWidth=390`. Regresion PASS: focales 132/132, `ListaPreciosServiceTests` 115/115, suite 683/683, builds API/MVC, node, diff y secret scan.
- `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Schema, Auth, Inventario, ProductosServicios y Legacy siguen FROZEN/sin cambios. LP-18 no ejecutado.

# MOKA LP-18 Historico y auditoria ampliada - 2026-09-30

- LP-18 CERRADO: consola historica read-only integrada en ListaPrecios. Documento: `docs/lista-precios/LP_18_HISTORICO_AUDITORIA_AMPLIADA_20260930.md`.
- UMBRELLA 163: 144 eventos reales; INDIVIDUAL 44, MASIVO 41, COPIA_LISTA 26 y DESCUENTO_MARCA 33. Detalle, CorrelationId, lote, filtros, pagina server-side y estado vacio PASS.
- Seguridad: READ `05001008`, tenant server-side, cross-tenant fail-closed, sin escritura ni exportacion historica. Actor opcional muestra `No registrado` cuando la fuente no lo contiene.
- Regresion PASS: servicio 129/129, focales 154/154, suite 698/698, builds API/MVC, node, diff y secret scan. Responsive 1440/820/390 PASS.
- `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Schema, Auth, Inventario, ProductosServicios y Legacy siguen FROZEN/sin cambios. LP-19 no ejecutado.

# MOKA LP-20D integracion Cotizaciones LP-08 - 2026-10-01

- LP-20D queda BLOQUEADO / NO CERRADO. Documento: `docs/lista-precios/LP_20D_INTEGRACION_RUNTIME_COTIZACIONES_LP08_20261001.md`.
- Implementacion Cotizaciones usa tenant normal, gates Cotizaciones+ListaPrecios, cuatro identidades LP-08, snapshots server-side, partidas estables, baja logica, override auditado, clon re-resuelto y proteccion PRE_LP08.
- QA UMBRELLA detecto cabecera Lista 1 archivada/inactiva: fallback sin `idListaPrecio`; GuardarPrecio oficial intenta INSERT y colisiona con el indice unico empresa+nivel. ListaPrecios esta FROZEN y no se corrigio.
- Rollback/cleanup: cotizaciones QA 0, configuraciones QA activas 0, persistencia parcial 0, hard delete 0, SQL manual no, datos legitimos modificados 0.
- Regresion tecnica PASS: Cotizaciones LP08 10/10, schema 29/29, migration engine 36/36, ListaPrecios 129/129, suite 750/750, builds API/MVC, node y diff.
- `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Schema, Auth, ListaPrecios y Legacy permanecen FROZEN. No ejecutar LP-21 ni LP-22. Siguiente paso: revision PO del defecto de reactivacion de cabecera ListaPrecios.

# MOKA LP-20D1 hotfix cabecera ListaPrecios - 2026-10-01

- Hotfix API certificado: cabecera activa se reutiliza, archivada unica se reactiva conservando GUID, inexistente se crea y estado ambiguo falla cerrado. Preview no escribe.
- UMBRELLA 163 PASS ListaPrecios real: GuardarPrecio, descuento, redondeo, vigencia y precio `0.00`; cleanup oficial de 2 configuraciones dejo `Configurados = 0`, fallback restaurado, historial `BAJA`, hard delete 0, SQL manual no y Lista 1 activa.
- LP-20D sigue BLOQUEADO: `/Cotizaciones/Nueva` recibe HTTP 500 del catalogo oficial de sucursales al leer un valor nulo antes de cargar clientes/productos. No corregir fuera de ticket PO.
- Regresion: cabecera 14/14, ListaPrecios 129/129, Cotizaciones 39/39, suite 764/764, builds/node/diff PASS.
- `Utilerias.js`, `_Layout.cshtml` y `checkapp-ui.js` permanecen FROZEN. No ejecutar LP-21 ni LP-22; esperar revision PO del defecto runtime de Sucursal.

# MOKA LP-20D2 hotfix Sucursales - 2026-10-01

- Hotfix API certificado: `Sucursales.Notas` admite el `NULL` valido del contrato V2 y el mapper lo representa sin HTTP 500. No hubo cambio de schema ni datos.
- UMBRELLA 163: `/Cotizaciones/Nueva` cargo 8 sucursales reales. Focales 187/187, suite 765/765, builds API/MVC, node, diff y secret scan PASS.
- Retoma LP-20D persistio `COT-000020` con Producto, Servicio `0.00`, Variante y PresentacionVenta; cantidad y descuento adicional PASS. Cambio a Lista 2 previsualizo fallback, pero Guardar fallo con `FALLBACK_PRECIO_PUBLICO`: LP-08 devuelve `IdListaPrecio = null` cuando el nivel no tiene cabecera materializada y Cotizaciones exige ese id.
- Cleanup oficial 3/3: cotizacion cancelada; Producto y Servicio `Activo 1 -> 0`, historial append-only, fallback `680.00/1500.00`, `Configurados = 0`, residuos activos 0, datos legitimos modificados 0 y Lista 1 activa.
- LP-20D sigue BLOQUEADO / NO CERRADO. `Utilerias.js`, `_Layout.cshtml` y `checkapp-ui.js` siguen FROZEN. No ejecutar LP-21 ni LP-22; esperar revision PO del defecto Lista destino/fallback.

# MOKA LP-20D3 cierre Cotizaciones LP-08 - 2026-10-01

- LP-20D CERRADO: Guardar Cotizacion materializa/reutiliza la cabecera canonica Lista destino mediante `EnsureListaAsync`, re-resuelve LP-08 y persiste snapshot con `idListaPrecio`; Preview sigue read-only y no crea detalles.
- UMBRELLA 163 PASS: Lista 1 -> 2, cuatro identidades, precio especifico, precio 0, fallback, descuentos, redondeo, vigencia, cantidad, override, baja logica, historial y clon. PRE_LP08 preservado: 19 cotizaciones/70 partidas y PDF PASS.
- Cleanup oficial: 2/2 configuraciones Lista 2 con `Activo 1 -> 0`, historial append-only, fallback restaurado, activos/residuos 0; Listas 1 y 2 activas y operativas, duplicados 0, datos legitimos modificados 0.
- Regresion: hotfix 7/7, focales 226/226, suite 772/772, builds API/MVC, node, diff y secret scan PASS. Responsive 1440/820/390 PASS.
- `checklist/wwwroot/js/Utilerias.js`, `checklist/Views/Shared/_Layout.cshtml` y `checklist/wwwroot/js/checkapp-ui.js` permanecen FROZEN/sin cambios. No ejecutar LP-21 ni LP-22; esperar revision PO.

# MOKA LP-20E consolidacion final LP-20 - 2026-10-01

- LP-20 CERRADO: Cotizaciones es el unico consumidor real certificado del motor ListaPrecios LP-08; tenant server-side, gates Cotizaciones+ListaPrecios, cuatro identidades, Lista 1..10, snapshot, precio 0, fallback, descuentos, redondeo, vigencia, override y clon re-resuelto PASS.
- PRE_LP08 preservado: 19 cotizaciones/70 partidas. QA autenticada UMBRELLA 163, responsive 1440/820/390 y regresion 772/772 PASS. Referencias: `docs/lista-precios/LP_20A_CONTRATO_COTIZACIONES_CONSUMIDOR_LP08_20260930.md`, `LP_20B_SCHEMA_VERSIONADO_COTIZACIONES_LP08_20260930.md` y `LP_20D_INTEGRACION_RUNTIME_COTIZACIONES_LP08_20261001.md`.
- Ventas y Facturacion siguen PLACEHOLDER; Pedidos NO EXISTE. LP-19 permanece BLOQUEADO EXTERNO, LP-21 BLOQUEADO/NO EJECUTABLE y LP-22 PENDIENTE REVISION PO.
- LP-20E es solo documental: codigo productivo 0, SQL/DDL/fixtures 0. `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Auth, Schema, ListaPrecios, Cotizaciones, Inventario, ProductosServicios, Ventas, Facturacion y Legacy permanecen FROZEN. No ejecutar LP-21 ni LP-22.

# MOKA LP-22 certificacion final Lista de Precios - 2026-10-01

- LP-22 CERRADO: ListaPrecios consola operativa y Cotizaciones consumidor LP-08 certificados en UMBRELLA 163; listas 1..10, cuatro identidades, precio 0, fallback, descuentos, redondeo, vigencia, edicion, filtros, fotos, grid, inventario, masivos, copia, marca, Excel e historico PASS.
- QA integral autenticada y responsive 1440/820/390 PASS; PRE_LP08 19 cotizaciones/70 partidas preservado; scopes ListaPrecios/Cotizaciones V2, SchemaOk/0 y gates COMPATIBLE. Regresion focal 134/134 + 53/53 + 48/48, suite 772/772, builds/node/diff/secret scan PASS.
- Cleanup: configuraciones y cotizaciones QA activas 0, archivos/procesos/puertos temporales 0, datos legitimos modificados 0. Expediente: `docs/lista-precios/LP_22_CERTIFICACION_FINAL_LISTA_PRECIOS_20261001.md`.
- LP-19 permanece BLOQUEADO EXTERNO; LP-21 BLOQUEADO/NO EJECUTADO. Promociones quedan fuera del alcance funcional cerrado actual. `Utilerias.js`, `_Layout.cshtml`, `checkapp-ui.js`, Auth, Schema, dominios preservados y Legacy permanecen FROZEN/intactos. Siguiente paso: REVISION PO FINAL.

# MOKA LP-CLOSE cierre PO definitivo Lista de Precios - 2026-10-01

- Decision PO: LP-22 APROBADO. `LISTA DE PRECIOS CHECKAPP = CERRADA / CERTIFICADA / APROBADA PO / FROZEN`. Alcance certificado: LP-01..LP-18, LP-20 y LP-22 cerrados; consola operativa y Cotizaciones consumidor LP-08 PASS; regresion 772/772; cleanup y datos legitimos modificados 0.
- Queda FROZEN el alcance certificado: schema V2, motor LP-08, edicion, filtros, fotografias, DynamicGrid, inventario/movimientos, ajuste masivo, copiar lista, descuento por marca, Excel, historico, Cotizaciones LP-08, PRE_LP08, tenant/gates y permisos. Todo cambio futuro requiere nuevo alcance/ticket y analisis de regresion previo.
- LP-19 permanece BLOQUEADO por dominio Ventas inexistente; LP-21 permanece BLOQUEADO por dependencias comerciales/Ventas. 2x1, 3x2, descuento de segundo articulo, monedero, Ventas, Pedidos, Facturacion y sugerencias LP-21 son exclusiones documentadas, no defectos, y no impiden el cierre.
- `Utilerias.js`, `_Layout.cshtml` y `checkapp-ui.js` permanecen NUNCA TOCAR; Auth y Legacy preservados. LP-CLOSE es exclusivamente documental: codigo productivo, SQL, DDL y QA adicional 0.

# MOKA LP-QA03 paridad Legacy real - 2026-10-02

- ListaPrecios adopta paridad comprobada: atributo→valores tenant-scoped, presentaciones homonimas con contexto, sucursales con checks, fotos compactas, matriz P1/D1..P10/D10 y editor de diez listas dirty-only.
- QA autenticada UMBRELLA 163 y responsive 1440/820/390 PASS; focales 180/180, suite 778/778, builds y Node PASS. Dictamen: IMPLEMENTADO / QA TECNICA PASS / PENDIENTE QA MANUAL DENISSE.
- Datos adicionales Legacy NO APLICA y Promociones FUERA DE ALCANCE. Archivos globales protegidos, Auth, Schema, Inventario, ProductosServicios y Legacy intactos.

# MOKA LP-QA04R modal Editar Precios - 2026-10-02

- ListaPrecios corrige localmente el clipping de sucursales y adopta un editor compacto tipo Legacy: foto cuadrada, chips reales, matriz Lista 1..10, footer y Preview/Historial secundarios.
- `ProductosServicios.Descripcion` es read-only y se normaliza a texto; Web, Observaciones, Corrida manual, Liverpool, Mercado Libre y Promociones no se muestran. Promociones requieren ticket funcional propio.
- Dirty-only y no-op preservan LP-08 y la distinción interna null/0. QA UMBRELLA 163: 1440/820/390 PASS, focales 183/183 y suite 781/781 PASS. Pendiente QA manual Denisse; no aprobado PO ni FROZEN.
- Expediente: `docs/lista-precios/LP_QA04_MODAL_EDITAR_PRECIOS_20261002.md`. Archivos UI protegidos, Schema, Auth y Legacy intactos.
- 2026-10-07 #MOKA OC-QA06: reconstrucción final de Nueva OC PASS. Legacy read-only ↔ CheckApp autenticado validado en pasos 1–5; tarjetas Producto/Servicio, captura multisucursal por variante/presentación, modos Manual/Pedido inicial/Rellenar curva/No pedir con preview oficial read-only, servicio sin curvas/inventario y tabla final sin resumen técnico, cronómetro ni `OperationId`. Corrida real mixta guardada/F5/generada, PDF/Excel y cleanup oficial cancelado PASS. Responsive `1440/820/390` sin overflow; builds 0 errores, node PASS, focal `84/84`, diff check PASS. Sin schema/Legacy/Auth ni módulos ajenos; listo para QA manual Denisse, no aprobado PO/FROZEN. Expediente `docs/compras/OC_QA06_RECONSTRUCCION_FINAL_NUEVA_OC_20261007.md`.
- 2026-10-07 #MOKA OC-QA07: corrección QA PO de Nueva OC PASS. Labels Hint compactos, estados verdes, resumen Legacy-equivalente, filtro proveedor ON/OFF, cards completas sin botones/costo y apertura directa de captura certificados. Producto/Servicio, multisucursal, variante, OC mixta, guardar/F5/generar y cleanup oficial cancelado PASS; responsive exacto `1440/820/390` sin overflow. Builds 0 errores, node y focal OC `45/45` PASS; suite global `889/890` conserva una falla de datos ListaPrecios fuera de alcance. ProductosServicios, Legacy, Auth, schema y módulos ajenos intactos. Expediente `docs/compras/OC_QA07_CORRECCION_QA_PO_NUEVA_OC_20261007.md`. Pendiente QA manual Denisse; no aprobado PO/FROZEN.
- 2026-10-07 #MOKA OC-QA07R: el dictamen visual verde de OC-QA07 quedó invalidado porque los selectores completados usaban `--ca-secondary` gris. Hotfix estrictamente CSS cambia stepper/badges completados a `--ca-success`; estados A–F recertificados físicamente con color computado `rgb(22, 163, 74)`. Legacy↔CheckApp, corrida multisucursal, guardado/generado, PDF/Excel y cleanup oficial de OC QA `4a0aab72-4fed-4026-83c1-44f06459b7d1` cancelada PASS. Responsive exacto `1440/820/390` sin overflow, builds 0 errores, node, focal OC `45/45` y diff PASS. API/schema/Legacy/módulos ajenos intactos. Expediente `docs/compras/OC_QA07R_RECERTIFICACION_VISUAL_REAL_20261007.md`; pendiente QA manual Denisse, no aprobado PO/FROZEN.
- 2026-10-08 #MOKA OC-QA13: flujo final Nueva OC corregido y certificado físicamente. Tras agregar una partida se limpia el concepto, Paso 3 queda Listo y Paso 4 Bloqueado; A→B→A, Producto 001, Servicio 002, dos sucursales, OC mixta, F5, generación, Reporte, PDF/Excel y filtro proveedor ON/OFF/ON PASS. Paso 5 quedó compacto, sin bloque redundante ni edición, con `Guardar orden de compra`; el proxy MVC ahora conserva contrato JSON 502 ante API inaccesible en vez de HTML 500. Legacy de curvas auditado read-only; responsive exacto `1440/820/390`, focal OC `48/48`, builds/node/diff PASS. La suite global queda `896/897` por la falla de datos preexistente de ListaPrecios. OC QA `726f897d-4571-4f5e-ae14-dfba72c796e5` cancelada oficialmente; Pasos 1/2, schema, Auth, ProductosServicios, Proveedores y Legacy intactos. Pendiente QA manual Denisse, no aprobado PO/FROZEN.

# MOKA OC-QA15 cierre final Nueva OC - 2026-10-09

- Guardar prepara y ejecuta el cierre directo; el flujo visible no muestra borrador, detalle intermedio ni un segundo botón para generar.
- Sin conflictos confirma y crea. Con conflictos permite mantener separados o consolidar/reemplazar, con vista previa actualizado/conservado/agregado.
- El resultado final sustituye el formulario y muestra folio, estado, renglones, piezas, total, PDF, Excel y crear otra orden; no vuelve a mostrar Guardar.
- `sessionStorage` conserva propuesta e idempotency key durante recarga; doble clic/reintento recupera el mismo resultado.
- `Rellenar curva` recalcula inmediatamente aun después de cantidades cero, sin exigir `Restablecer sugerencia`.
- Pasos 1/2, cards/buscador del paso 3, layout aprobado del modal salvo el ajuste funcional de curva, y layout/métricas/filtro/edición inline del paso 5 permanecen sin cambio.

# MOKA OC-PDF02 PDF de Orden de Compra - 2026-10-11

- El PDF MVC de OC se compone desde `OrdenCompraPdfComposer`: A4 horizontal, encabezado compacto, QR, resumen, matriz dinámica por sucursal, subtotales por concepto y total general.
- La matriz agrupa por ProductoServicio + Variante + PresentacionCompra + Sucursal. Producto, servicio, unidad y observaciones sólo muestran datos reales; servicio sin variante/presentación usa `-` y observaciones vacías usan `Sin observaciones`.
- En documentos multipágina debe repetirse el encabezado de la matriz y conservar renglones completos. `Elaboró` sólo se identifica cuando el usuario creador coincide verificablemente con la sesión; `Autorizó` queda vacío mientras no exista una fuente real.
- Este alcance no autoriza cambios a API, schema, persistencia, cierre de OC, Excel, pantallas ni módulos ajenos. No declarar la OC aprobada PO ni FROZEN por este ticket.

# MOKA OC-PDF05 fuente oficial PDF y detalle web - 2026-10-11

- `OrdenCompraPdfComposer` / formato certificado OC-PDF04 constituye la única fuente oficial para generar el PDF de Orden de Compra. Ninguna pantalla, reporte o flujo puede mantener un generador alternativo.
- El detalle web puede adaptar el documento a UX administrativa responsive, pero debe conservar la misma semántica, agrupación y totales.
- Reporte, detalle y resultado posterior a generación descargan desde `/Activos/OrdenesCompra/ExportarOrdenCompraPdf`; el API conserva datos/Excel pero no genera un segundo PDF.

# MOKA OC-FREEZE01 congelamiento funcional OC + Reporte - 2026-10-11

- Decisión PO Denisse: `OC_FUNCIONAL = FROZEN`, incluyendo Nueva OC completa, pasos 1–5, Productos/Servicios dentro de OC, proveedor, variantes, presentaciones, curvas, multisucursal, OC mixta, guardado, pendientes, mantener separados, consolidar/reemplazar, generación, estados y trazabilidad.
- `OC_PDF = FROZEN` y `OC_EXCEL = FROZEN`. `OrdenCompraPdfComposer`, formato oficial, endpoints y contratos relacionados no pueden modificarse sin un nuevo alcance autorizado por PO.
- `REPORTE_FUNCIONAL = FROZEN`: filtros funcionales, consultas, endpoints, contratos, API, schema, PDF, Excel, modal funcional, datos y reglas de negocio quedan congelados.
- `REPORTE_UI_UX = PENDIENTE_APROBACION_PO` y `REPORTE_PATRON_CHECKAPP = NO_APROBADO`. No declarar Reporte aprobado, Reporte FROZEN visual ni Patrón CheckApp PASS.
- La futura homologación visual del Reporte será exclusivamente UI/UX, después de revisar el Patrón CheckApp oficial y pantallas aprobadas. En particular, los colores actuales de botones no están aprobados.
- 2026-10-12 #MOKA KITS-03: `KITS_SCHEMA_V1 = CERTIFICADO`, `KITS_BACKEND_V1 = CERTIFICADO`, `KITS_PERMISOS = IMPLEMENTADO/CERTIFICADO`, `KITS_UI = NO IMPLEMENTADA`, `KITS_PO = NO APROBADO`, `KITS_FROZEN = NO`. Jerarquía oficial: `05000000 Proveeduría > 05001000 Productos y Servicios > 05001010 Kits (READ/acceso/visibilidad) > 05001011 Administrar Kits (WRITE)`. Roles existentes conservan ambos OFF; SuperAdmin los recibe ON mediante `ProveeduriaMenuBuilder.AddOfficialSuperAdminPermissions` y sus switches permanecen locked por la protección oficial. El nodo `/Kits/Index` está registrado pero oculto con `KitsUiDisponible = false`; KITS-04 sólo podrá cambiarlo a `true` después de crear la ruta MVC protegida con READ `05001010` y WRITE `05001011`. No existe todavía controlador/vista/UI MVC de Kits y no se debe avanzar sin ticket KITS-04.
