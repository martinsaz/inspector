# COM-V2-02R — recuperación histórica y preflight físico CHECKAPPERP

Fecha: 2026-10-20  
Autorización vigente: `PO_AUTH_COM_V2_02 = AUTORIZADO`  
Estado: `STOP / MECANISMO_RECUPERADO / IDENTIDAD_VERIFICADA / SCOPE_COMERCIAL_EMPTY / V2_AUSENTE / UMBRELLA_PROHIBIDA_NO_CONTACTADA`

## Procedencia del mecanismo histórico

`MECANISMO_HISTORICO`: adjunto PO preexistente con una asignación
`export MOKA_CHECKAPPERP_QA_CONNECTION='…'`, cargada únicamente en el ambiente
del proceso hijo que ejecuta la prueba SQL. El valor nunca se imprime ni se
copia al repositorio.

`ORIGEN_CONEXION`: archivo local preexistente
`/Users/denissemendiola/Desktop/OC y Curvas/MOKA_OC_CUR_02R_CIERRE_DEFINITIVO_CHECKAPPERP_20260923.txt`.
Metadata comprobada sin mostrar el valor: modo `0600`, tamaño `8945`, creado
`2026-09-23T07:01:27-0600`, modificado `2026-09-23T07:01:29-0600`, SHA-256
`bd9a9a14df39622f191ee8ff26717d7646c1767272abaeddff624b8d8dbc57b4`.
Contiene una sola asignación de la variable, en la línea 38. Su nombre, tamaño y
fecha corresponden al adjunto PO localizado previamente en Library; no fue
necesario leer ni materializar otra copia desde Library.

`COMO_SE_INYECTABA_AL_PROCESO`: el runner histórico consume
`Environment.GetEnvironmentVariable("MOKA_CHECKAPPERP_QA_CONNECTION")`. En este
corte se reprodujo el límite de confianza sin ejecutar el TXT como script: un
parser temporal aceptó literalmente una sola línea `export ...=`, retiró las
comillas como datos, exportó el valor sólo al proceso hijo y ejecutó xUnit con
filtro exacto al test CHECKAPPERP-only.

`COMO_SE_EVITABA_PERSISTIR_SECRETOS`: el adjunto ya existente permanece `0600`;
el valor sólo vivió en variables de shell/proceso, no apareció en argumentos,
salida, archivos temporales, código, resultados ni documentación. El proceso
hijo terminó y el runner temporal, que nunca contuvo el valor, fue eliminado.

`ARCHIVO_TEST_UTILIDAD_QUE_LO_CONSUMIA`:

- `checklistWs.Tests/Services/Tenant/KitsV1SqlIntegrationTests.cs:13-32`
  define la variable, la lee del ambiente y valida la identidad antes de
  escribir;
- Git API commit `07f59cbf71eccaf318d3ef00174f3e1ff0c52304`, fecha
  `2026-10-15T15:12:10-0600`, asunto `KITS 01`, introdujo ese consumidor;
- `docs/compras/OC_QA03S2R_RECUPERACION_CHECKAPPERP_CIERRE_PREFLIGHT_20261007.md:10-12`
  documenta el adjunto PO preexistente, fingerprint coincidente e inyección
  exclusiva en memoria;
- `docs/compras/BL03_FASE_C_OC_CUR_03_MOTOR_HUECOS_COPETES_SUGERENCIAS_20260923.md:91-95`
  documenta el TXT autorizado, la variable temporal, uso sólo en memoria y
  cleanup/unset;
- el consumidor actual es
  `checklistWs.Tests/Services/Comercial/ComercialV3SqlIntegrationTests.cs:13-46`,
  mediante `ExecuteCheckAppErpOnlyAsync`, que no lee UMBRELLA.

`POR_QUE_FUNCIONO_EN_KITS_01R`: la credencial del adjunto estaba disponible y
se inyectó al proceso que ejecutó `KitsV1SqlIntegrationTests`; el test revalidó
la identidad exacta antes de mutar. Los cuatro rectores registran después el
resultado físico KITS-01R: Kits V1, hash `0fdd4824...fd64`, 3 tablas, 6 FKs,
9 checks, 12 índices, `SchemaOk/0`, gate compatible, negativos, rollback,
concurrencia y cleanup PASS.

`QUE_CAMBIO_DESDE_ENTONCES`: la variable ya no estaba exportada en el proceso,
zsh login ni `launchctl`, pero el adjunto local autorizado seguía presente. El
bloqueo anterior confundió “variable no exportada” con “mecanismo no
recuperable”. Al recuperar el archivo fuente se comprobó además un cambio
material de estado respecto de la premisa COM-V2-02: CHECKAPPERP no contiene
un baseline Comercial V2; su scope Comercial está vacío.

## Ejecución física y límite fail-closed

El runner xUnit oficial verificó primero la identidad saneada exacta
`VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`.

El preflight clasificó Comercial como `Empty / NO_SCOPE_TABLES_FOUND`, con
`0/18` tablas del inventario V3, `CurrentVersion=NULL` y sin estado Comercial.
Esto incumple la condición autorizada “migrar V2→V3 sólo si el estado es exacto
y limpio”; por tanto no se ejecutó la migración V2→V3 ni segunda corrida.

El harness de laboratorio aún contenía una rama de bootstrap para estado
`Empty`. Esa rama intentó aprovisionar, devolvió `Failed / PROVISION_FAILED` y
la transacción revirtió el esquema. No se reintentó. La postvalidación read-only
confirmó `0/18` tablas, estado/version `NULL` y un único intento de auditoría
fallido generado por esta corrida. El cleanup eliminó exclusivamente ese
`AttemptId`, después de afirmar identidad, scope, operación, resultado y razón.
La segunda postvalidación confirmó `0/18`, estado `NULL`, intentos `0`.

UMBRELLA tuvo cero consultas y cero contacto. No se ejecutó COM-V2-03.

## Entrega requerida

`CHECKAPPERP_MECANISMO_HISTORICO`: `ADJUNTO_PO_LOCAL_0600 -> EXPORT_TEMPORAL_EN_PROCESO_HIJO -> TEST_XUNIT -> VALIDACION_IDENTIDAD -> UNSET_POR_FIN_DE_PROCESO`  
`MECANISMO_RECUPERADO`: `SI`  
`DATABASE_IDENTITY_VERIFICADA`: `SI / VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`  
`PREFLIGHT`: `STOP / EMPTY / NO_SCOPE_TABLES_FOUND / 0_DE_18 / VERSION_NULL / ESTADO_NULL`  
`MIGRACION`: `NO_EJECUTADA; V2_AUSENTE`. `BOOTSTRAP_EMPTY_INTENTADO_POR_HARNESS=FAILED/ROLLBACK`  
`POSTVALIDACION`: `EMPTY / 0_DE_18 / VERSION_NULL / ESTADO_NULL / ATTEMPTS_0`  
`SEGUNDA_EJECUCION`: `NO_EJECUTADA; NO_EXISTE_BASELINE_V2`  
`CLEANUP`: `1 ATTEMPT FALLIDO PROPIO ELIMINADO / TABLAS_COMERCIAL_0 / ESTADO_COMERCIAL_0 / ATTEMPTS_COMERCIAL_0 / FIXTURES_0 / TEMP_RUNNER_ELIMINADO`  
`LOGIN_MODIFICADO`: `NO`  
`FIREBASE_MODIFICADO`: `NO`  
`USUARIOS_MODIFICADOS`: `0`  
`ROLES_MODIFICADOS`: `0`  
`SECRETOS_PERSISTIDOS`: `0 NUEVOS`  
`UMBRELLA_CONTACTADA`: `NO`  
`¿CHECKAPPERP_CERTIFICADO?`: `NO`

Dictamen: el mecanismo histórico quedó recuperado y la identidad física quedó
certificada, pero Comercial V3 no puede certificarse como migración V2→V3
porque el baseline autorizado no existe en CHECKAPPERP. La acción bloqueada ya
no es `RECUPERAR_CONEXION`; es resolver mediante ticket/autorización distinta
si un scope `Empty` puede aprovisionarse directamente. Este corte no presume ni
ejecuta esa autorización.
