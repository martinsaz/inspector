# COM-V2-02 — implementación Comercial V3 y bloqueo de certificación SQL

Fecha: 2026-10-20  
Autorización: `PO_AUTH_COM_V2_02 = AUTORIZADO`  
Estado: `IMPLEMENTADO_EN_CODIGO / PRUEBAS_NO_SQL_PASS / MECANISMO_CHECKAPPERP_RECUPERADO / PREFLIGHT_EMPTY / MIGRACION_NO_EJECUTADA / NO CERRADO`

Reanudación COM-V2-02R: la ruta CHECKAPPERP-only quedó aislada, se recuperó el
mecanismo histórico desde el adjunto PO local preexistente y se verificó la
identidad SQL sin exponer el secreto. El preflight físico encontró Comercial
`Empty`, `0/18`, versión/estado `NULL`, no V2; la migración V2→V3 quedó detenida
por precondición. UMBRELLA no fue contactada. Expediente:
`COM_V2_02R_CERTIFICACION_CHECKAPPERP_BLOQUEADA_20261020.md`.

## Contrato implementado

- `TICKET`: `COM-V2-02`.
- `CONTRATO_V3`: `IMPLEMENTADO_EN_CODIGO`.
- `VERSION`: `Comercial V3`.
- `MIGRACION`: `COM-M20261020-V2-V3-CAJAS-FORMAS-PAGO-PV`.
- `HASH_MANIFEST`: `3fb29bc756e3cec922e759d7c4bfabbeee2f64413d51578eded2afb64323f54d`.
- `HASH_SQL`: `b488e4e476c39094d6836293a8e35b9d91eac37fd4f92574559c00b560f12e48`.
- `TABLAS_CONTRATO`: `18`.
- `COLUMNAS_CONTRATO`: `260`.
- `INDICES_CONTRATO`: `75`.
- `FKS_CONTRATO`: `54`.
- `CHECKS_CONTRATO`: `42`.

V3 conserva V1/V2 inmutables, agrega exactamente `ComercialCajas` y
`ComercialFormasPagoSucursales`, y extiende únicamente las seis tablas
aprobadas. El provider, inventario físico, known version, paquete oficial y
gate apuntan a V3. No se agregaron consumidores UI/funcionales V3. La única
corrección de consumidor autorizada sustituyó
`FechaCreacionUtc/FechaActualizacionUtc` por
`FechaCreacion/FechaActualizacion` en configuración Comercial.

La migración es `SingleTransaction`, aditiva y sin `INSERT`, `UPDATE`,
`DELETE`, `GRANT`, semillas o backfill de negocio. Las columnas se agregan en
una fase dinámica y sus FKs/checks/índices en otra fase dinámica dentro de la
misma transacción. Esto elimina el patrón conocido de compilación anticipada
`Invalid column name` sin usar `GO` ni perder rollback.

## CHECKAPPERP

- `MECANISMO_HISTORICO`: recuperado desde el adjunto PO local preexistente,
  modo `0600`, mediante parser de una sola asignación e inyección sólo al
  proceso hijo; secreto no impreso ni copiado.
- `DATABASE_IDENTITY`: verificada físicamente como
  `VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`.
- `BEFORE/PREFLIGHT`: `Empty / NO_SCOPE_TABLES_FOUND / 0_DE_18 /
  CurrentVersion=NULL / State=NULL`.
- `MIGRACION_V2_V3`: `NO_EJECUTADA`; falta el baseline V2 exigido.
- `BOOTSTRAP_EMPTY`: el harness intentó aprovisionar, devolvió
  `Failed/PROVISION_FAILED` y revirtió; no se reintentó.
- `POSTVALIDACION`: `0/18`, versión/estado `NULL`; único attempt fallido propio
  identificado y eliminado de forma exacta; segunda lectura `attempts=0`.
- `SEGUNDA_EJECUCION/DRIFT/GATE/NEGATIVOS`: `NO_EJECUTADOS` porque no existe V2.
- `DATOS_LEGITIMOS`: `0 MODIFICADOS`; fixtures y tablas Comercial residuales `0`.

La ausencia inicial de la variable exportada no era ausencia del mecanismo: el
archivo local autorizado seguía disponible. El expediente COM-V2-02R detalla
origen, commit consumidor, KITS-01R y el cambio de estado observado.

## UMBRELLA

- `DATABASE_IDENTITY`: esperada
  `SQL5111/DB_A883C3_CHECKLIST/E398ABAB-6416-4E68-8084-7FF7CB232EF5`; no
  revalidada bajo COM-V2-02.
- `BEFORE`: `NO_LEIDO_EN_COM_V2_02`.
- `MIGRACION`: `NO_EJECUTADA`.
- `TABLAS/COLUMNAS/FKS/INDICES/CHECKS`: `NO_REVALIDADOS_EN_COM_V2_02`.
- `DRIFT`: `NO_EJECUTADO`.
- `GATE`: `NO_EJECUTADO`.
- `SEGUNDA_EJECUCION`: `NO_EJECUTADA`.
- `ROLLBACK/CROSS_TENANT/CROSS_SUCURSAL/DUPLICADOS`: `NO_EJECUTADOS`.
- `CLEANUP`: no hubo fixture ni conexión.
- `DATOS_LEGITIMOS_BEFORE_AFTER`: `NO_LEIDOS / NO_MODIFICADOS_POR_ESTE_CORTE`.

UMBRELLA no fue contactada porque el orden obligatorio exige CHECKAPPERP PASS
completo primero.

## Corrección local del test SQL preparado

La secuencia quedó separada en tres etapas con evidencia sellada al mismo
`runId`: certificación CHECKAPPERP, preflight read-only UMBRELLA y migración
UMBRELLA. La evidencia no deriva de una variable de entorno ni puede crearse
con requisitos parciales. Los tests con fakes prueban que falta de cualquiera
de los requisitos de laboratorio impide incluso abrir el preflight principal,
y que falta de cualquier requisito UMBRELLA impide migrar.

Las cuatro brechas detectadas quedaron corregidas:

1. La prueba física aparece como `SKIP` estático y visible, nunca como PASS
   vacío. El entrypoint explícito separado lanza
   `CHECKAPPERP_CONNECTION_REQUIRED` si no recibe configuración.
2. CHECKAPPERP exige estado inicial V1/V2 aislado; V3 preexistente falla cerrado
   con `CHECKAPPERP_ISOLATED_NEGATIVE_RUN_REQUIRED`. Partial, rollback,
   concurrencia/lock, idempotencia, drift/restauración, negativos y cleanup son
   obligatorios antes de emitir evidencia.
3. Se agregó el negativo físico misma empresa/caja de otra sucursal sobre
   `Ventas`, además de cross-tenant, duplicados y ausencia de fallback.
4. UMBRELLA no usa bootstrap: antes de migrar exige identidad exacta,
   Comercial V2/hash/inventario/drift cero/gate `SCHEMA_OUTDATED` esperado ante
   V3 conocido, Asistencia V1 y Cotizaciones V2 con hashes/gates compatibles,
   y fingerprint de negocio. Sólo entonces llama al runner oficial; la segunda
   ejecución debe ser no-op y el fingerprint debe permanecer igual.

Esto declara la **secuencia apta en código**, no certificación física. La ruta
CHECKAPPERP-only sí abrió la base y verificó identidad/preflight; se detuvo al
hallar `Empty` en vez de V2. UMBRELLA no se abrió.

## Pruebas y artefactos

- V3 focal final: `44 PASS / 2 SKIP físicos explícitos / 0 FAIL`.
- Comercial local final con exclusión nominal de `SqlIntegrationTests`:
  `170 PASS / 0 FAIL`.
- Suite local completa con exclusión nominal de `SqlIntegrationTests`:
  `1131 PASS / 0 FAIL`. La exclusión evita contacto SQL; por ello esta corrida
  no reproduce ni reclasifica el fallo histórico LP08 observado en corridas
  anteriores contra datos compartidos.
- Build API: PASS, 0 errores.
- Build MVC: PASS, 0 errores.
- Auto-created físico final: `0` objetos Comercial en CHECKAPPERP y `0` en
  UMBRELLA. El bootstrap Empty falló y revirtió.
- Backfill: `0` ejecutado.
- Datos de negocio: `0` escritos.
- Schema-control/history/attempts final: estado/historial `0`; el único attempt
  `PROVISION_FAILED` propio fue eliminado exactamente y se confirmó `0`.
- Fixtures SQL: `0` creados.
- Puertos/procesos: no se levantaron runtimes propios. Al cierre, `5127`
  (PID `52573`) y `5200` (PID `52572`) estaban ocupados por procesos ajenos a
  este corte; se preservaron y no se reiniciaron ni detuvieron.
- Módulos FROZEN tocados: `NINGUNO`.

Archivos principales:

- `checklistWs/Services/Tenant/ComercialV3SchemaContractFactory.cs`
- `checklistWs/Services/Tenant/ComercialV3MigrationPackage.cs`
- `checklistWs.Tests/Services/Comercial/ComercialV3SchemaContractTests.cs`
- `checklistWs.Tests/Services/Comercial/ComercialV3CertificationSequence.cs`
- `checklistWs.Tests/Services/Comercial/ComercialV3CertificationSequenceTests.cs`
- `checklistWs.Tests/Services/Comercial/ComercialV3SqlIntegrationTests.cs`
- provider/inventory/package/gate Comercial y corrección de fechas del servicio
  de configuración.

La instrucción Library de COM-V2-02 fue leída completa mediante acceso
autenticado. No se materializó una nueva copia. El adjunto histórico ya existía
localmente con modo `0600`; se verificaron metadata/hash y se extrajo sólo su
única asignación al ambiente del proceso hijo, sin imprimir el valor.

## Entrega en formato COM-V2-02

`TICKET`: `COM-V2-02`  
`PO_AUTH_COM_V2_02`: `AUTORIZADO`  
`CONTRATO_V3`: `IMPLEMENTADO_EN_CODIGO / NO_CERTIFICADO_FISICAMENTE`  
`VERSION`: `Comercial V3`  
`HASH`: `3fb29bc756e3cec922e759d7c4bfabbeee2f64413d51578eded2afb64323f54d`  
`HASH_SQL`: `b488e4e476c39094d6836293a8e35b9d91eac37fd4f92574559c00b560f12e48`

### CHECKAPPERP

`DATABASE_IDENTITY`: `VERIFICADA / VPS3348900/CHECKAPPERP/A0E05B05-F509-44D3-8BE4-218F875720CA`  
`CONTACTO`: `SI / CHECKAPPERP_ONLY`  
`BEFORE`: `EMPTY / VERSION_NULL / STATE_NULL`  
`PREFLIGHT`: `NO_SCOPE_TABLES_FOUND / 0_DE_18 / STOP`  
`MIGRACION`: `NO_EJECUTADA / V2_AUSENTE`; bootstrap Empty falló y revirtió  
`TABLAS`: `CONTRATO_CODIGO_18 / FISICAS_0`  
`COLUMNAS`: `CONTRATO_CODIGO_260 / FISICAS_COMERCIAL_0_POR_SCOPE_EMPTY`  
`FKS`: `CONTRATO_CODIGO_54 / FISICAS_COMERCIAL_0_POR_SCOPE_EMPTY`  
`INDICES`: `CONTRATO_CODIGO_75 / FISICOS_COMERCIAL_0_POR_SCOPE_EMPTY`  
`CHECKS`: `CONTRATO_CODIGO_42 / FISICOS_COMERCIAL_0_POR_SCOPE_EMPTY`  
`DRIFT`: `NO_EJECUTADO`  
`GATE`: `NO_EJECUTADO`  
`SEGUNDA_EJECUCION`: `NO_EJECUTADA`  
`ROLLBACK`: `PREPARADO_EN_CODIGO / NO_EJECUTADO`  
`CONCURRENCIA_LOCK`: `PREPARADO_EN_CODIGO / NO_EJECUTADO`  
`CROSS_TENANT`: `PREPARADO_EN_CODIGO / NO_EJECUTADO`  
`CROSS_SUCURSAL`: `FK_CONTRACTUAL / PRUEBA_FISICA_IMPLEMENTADA_NO_EJECUTADA`  
`DUPLICADOS`: `PREPARADO_EN_CODIGO / NO_EJECUTADO`  
`CLEANUP`: `ATTEMPT_FALLIDO_PROPIO_1_A_0 / TABLAS_0 / ESTADO_0 / FIXTURES_0 / TEMPORAL_ELIMINADO`  
`DATOS_LEGITIMOS_BEFORE_AFTER`: `NO_LEIDOS / NO_MODIFICADOS`

### UMBRELLA

`DATABASE_IDENTITY`: `ESPERADA / NO_REVALIDADA`  
`CONTACTO`: `NO_CONTACTADO`  
`PREFLIGHT`: `NO_EJECUTADO`  
`BEFORE`: `NO_EJECUTADO`  
`MIGRACION`: `NO_EJECUTADA`  
`VERSION`: `NO_VERIFICADA_EN_COM_V2_02`  
`HASH`: `NO_VERIFICADO_EN_COM_V2_02`  
`DRIFT`: `NO_EJECUTADO`  
`GATE`: `NO_EJECUTADO`  
`SEGUNDA_EJECUCION`: `NO_EJECUTADA`  
`DATOS_LEGITIMOS_BEFORE_AFTER`: `NO_LEIDOS / NO_MODIFICADOS`

`CAJAS_CREADAS_AUTOMATICAMENTE`: `0`  
`FORMAS_PAGO_SUCURSAL_CREADAS_AUTOMATICAMENTE`: `0`  
`BACKFILL_REALIZADO`: `0`  
`FECHAS_CONFIG_CONSUMIDOR`: `CORREGIDAS_A_FechaCreacion_FechaActualizacion`;
prueba fuente `ConfigurationConsumer_UsesCanonicalContractDates` ejecutada PASS  
`REGRESION`: `BUILD_FINAL_PASS`; V3 `44 PASS + 2 SKIP`; Comercial local
`170 PASS`; suite local previa sin integraciones SQL `1131 PASS`; preflight SQL
CHECKAPPERP ejecutado/STOP Empty; LP08 histórico no reejecutado  
`DATOS_MODIFICADOS`: `0 DE NEGOCIO`; un attempt técnico fallido fue creado y limpiado  
`SCHEMA_MODIFICADO`: `0 FINAL`; bootstrap Empty falló y revirtió; contrato/migración V3 sí modificados en código  
`FIXTURES_RESIDUALES`: `0`  
`PUERTO_5127`: `OCUPADO_POR_PROCESO_AJENO_PID_52573 / PRESERVADO`  
`PUERTO_5200`: `OCUPADO_POR_PROCESO_AJENO_PID_52572 / PRESERVADO`  
`PROCESOS_LUKA_DETENIDOS`: `NO_APLICA / NO_SE_INICIARON_PROCESOS_PROPIOS`  
`DEFECTOS_PROPIOS_CORREGIBLES_PENDIENTES`: `0 EN LA SECUENCIA COM_V2_02 IDENTIFICADA`  
`BLOQUEOS`: `CHECKAPPERP_COMERCIAL_NO_TIENE_BASELINE_V2; APROVISIONAR_EMPTY_REQUIERE_ALCANCE_AUTORIZADO_DISTINTO`

## Archivos COM-V2-02

Nuevos:

- `checklistWs/Services/Tenant/ComercialV3SchemaContractFactory.cs`.
- `checklistWs/Services/Tenant/ComercialV3MigrationPackage.cs`.
- `checklistWs.Tests/Services/Comercial/ComercialV3SchemaContractTests.cs`.
- `checklistWs.Tests/Services/Comercial/ComercialV3CertificationSequence.cs`.
- `checklistWs.Tests/Services/Comercial/ComercialV3CertificationSequenceTests.cs`.
- `checklistWs.Tests/Services/Comercial/ComercialV3SqlIntegrationTests.cs`.
- este expediente.

Modificados:

- `ProductosServiciosSchemaContractProvider.cs`.
- `ProductScopeInventory.cs`.
- `SchemaMigrationModels.cs`.
- `Services/Comercial/ComercialCompatibilityGate.cs`.
- `Controllers/Ventas/ComercialController.cs`.
- `Services/Comercial/ComercialConfigurationService.cs`.
- pruebas de contratos Comercial existentes.
- backlog y los cuatro `AGENTS.md`/`CLAUDE.md` rectores.

## Dictamen

- `¿CHECKAPPERP_CERTIFICADO?`: `NO`.
- `¿UMBRELLA_CERTIFICADO?`: `NO`.
- `¿COM_V2_02_IMPLEMENTADO_EN_CODIGO?`: `SI`.
- `¿COM_V2_02_CERRADO?`: `NO`.
- `¿LISTO_PARA_COM_V2_03?`: `NO`.
- `DEFECTOS_PROPIOS_CORREGIBLES_PENDIENTES`: `0` de los cuatro identificados;
  todos tienen cobertura local PASS. Esto no equivale a PASS SQL físico.
- `BLOQUEO_RESTANTE`: CHECKAPPERP fue abierto y la identidad quedó verificada,
  pero Comercial está `Empty`, no V2. Aprovisionar directamente un scope vacío
  es una acción distinta de la migración V2→V3 autorizada y no se presume.
  UMBRELLA permaneció sin contacto.

