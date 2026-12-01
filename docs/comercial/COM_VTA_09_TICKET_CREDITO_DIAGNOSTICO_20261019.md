# COM-VTA-09 — Crédito local: diagnóstico para revisión

Estado: **DIAGNÓSTICO / NO IMPLEMENTAR / NO EJECUTAR**  
Tenant observado: QA163 / UMBRELLA  
Alcance de esta intervención: lectura de fuente Legacy y diseño de un solo ticket. No cambia código productivo, schema, saldos, permisos ni datos.

## Objetivo del ticket candidato

Permitir que una Venta CheckApp use Crédito únicamente cuando una cuenta de cliente tenga configuración completa, disponibilidad suficiente y ninguna parcialidad vencida; crear la cartera/parcialidades en la misma transacción Serializable de la Venta y soportar posteriormente abonos trazables e idempotentes.

No incluye Monedero/Club, Gift Card, Billetiza, CFDI, cobranza externa ni migración de saldos Legacy.

## Fuente directa comprobada

- `/Users/denissemendiola/dev/sazapi/Program.Helpers.cs`
  - `GetVentaCreditoValidacionAsync`
  - `InsertCreditosVentaFlexibleAsync`
  - `InsertCreditoAbonoDetalleFlexibleAsync`
- `/Users/denissemendiola/dev/sazapi/Endpoints/Program.Endpoints.Ventas.cs`
  - `GET /ventas/credito/validar`
  - `GET /ventas/credito/clientes-con-saldo`
  - `GET /ventas/credito/clientes/{socioId}/detalle`
  - `GET /ventas/credito/cartera/estado-cuenta`
  - `GET /ventas/credito/saldos/resumen`
  - `GET /ventas/credito/pagare/consultar`
  - `POST /ventas/credito/abonos/guardar`
  - bloque `validacion-credito` dentro del cobro

## Reglas comprobadas

1. Crédito requiere cliente seleccionado.
2. La cuenta requiere `LimiteCredito`, `PlazoDias`, `NumeroPagos` y `TasaInteres` positivos/configurados.
3. `SaldoActual` es la suma de saldos positivos de cartera; `Disponible = max(0, LimiteCredito - SaldoActual)`.
4. Una parcialidad con saldo positivo y vencimiento anterior a la fecha operativa bloquea nuevo crédito.
5. El monto de crédito no puede exceder ni el disponible ni el saldo pendiente de la Venta.
6. La Venta genera `NumeroPagos` parcialidades. Legacy distribuye el capital y asigna vencimientos incrementales derivados de `PlazoDias / NumeroPagos`; el residuo de redondeo queda en la última parcialidad.
7. Los abonos se aplican a cartera abierta y registran capital/interés y saldo posterior.
8. La creación de Venta, pago CR y cartera debe ser atómica e idempotente. Una validación anterior a la transacción no es suficiente.

## Operaciones exactas del contrato candidato

### Consultas

- `GetCreditAvailability(idEmpresa, idCliente, montoSolicitado, fechaOperacion)`:
  configuración de cuenta, saldo abierto, vencidos, disponible y decisión con código estable.
- `GetCreditStatement(idEmpresa, idCliente, rangoFecha, page, pageSize)`:
  cartera/parcialidades y movimientos, paginado y tenant-scoped.
- `GetCreditPromissoryNote(idEmpresa, idVenta)`:
  snapshot de condiciones y calendario creado con la Venta.

### Escrituras

- `ApplyCreditSale(...)`, invocada sólo mediante `IComercialTransactionalPaymentCapabilityAdapter.ApplyAsync` dentro de la transacción de `VENTA_COBRAR`:
  vuelve a leer cuenta/cartera con lock, revalida disponibilidad/vencidos, crea obligación y parcialidades, y registra movimiento de alta vinculado a `idVenta`/`idVentaPago`/`OperationKey`.
- `ApplyCreditPayment(...)`, en transacción Serializable independiente e idempotente:
  bloquea parcialidades abiertas, distribuye abono según política aprobada, registra capital/interés y actualiza saldo/estado.
- Cancelación/reversa: no se define por inferencia. Requiere regla explícita antes de exponer una escritura.

## Datos mínimos sin valores inventados

Cuenta de crédito por cliente:

- `idEmpresa`, `idCliente`
- `LimiteCredito`
- `PlazoDias`
- `NumeroPagos`
- `TasaInteres`
- `Activo`
- auditoría y vigencia

Obligación/parcialidad:

- `idEmpresa`, `idVenta`, `idCliente`, secuencia
- capital original, saldo capital, interés configurado/snapshot
- fecha de alta y vencimiento
- estado explícito
- `OperationKey`/identidad idempotente

Movimiento:

- obligación/parcialidad, tipo, capital, interés, saldo anterior/posterior
- fecha, caja, cajero/usuario autenticado
- referencia e idempotencia

No se propone un valor default para límite, plazo, pagos o tasa.

## Escrituras e impacto que deben aprobarse por separado

| Escritura futura | Impacto | Contención requerida |
|---|---|---|
| Crear tablas/catálogo de crédito | cambio físico de schema | nueva versión de contrato y migración High no autoaplicable |
| Configurar cuenta del cliente | altera capacidad financiera | permiso administrativo distinto de cobrar; auditoría completa |
| Crear cartera al cobrar | incrementa saldo adeudado | misma transacción Serializable de Venta; idempotencia |
| Registrar abono | reduce saldo y puede cerrar parcialidades | distribución definida, recibo, idempotencia y concurrencia |
| Reversa/cancelación | reabre/reduce deuda | regla PO explícita; nunca borrado físico |
| Migrar saldo Legacy | cambia estado financiero inicial | reconciliación, corte, totales y aprobación independiente |

## Riesgos y decisiones pendientes

- La fórmula Legacy usa tasa como requisito pero la fragmentación observada distribuye capital; debe definirse si CheckApp calcula/cobra interés o sólo conserva snapshot.
- Falta aprobar orden exacto de aplicación de abonos (vencimiento, interés/capital, parcialidad específica).
- Falta política de mora, tolerancia, condonación y reversa.
- Falta decidir si `LimiteCredito` existente en `Clientes` será fuente o snapshot; por sí solo no constituye una cuenta completa.
- No debe migrarse cartera Legacy sin reconciliar saldos, vencimientos y abonos.
- No debe habilitarse familia Crédito hasta que existan schema, configuración legítima, adaptador SQL transaccional, permisos, pruebas de concurrencia y QA manual.

## Archivos CheckApp previstos si se aprueba otro ticket

- `checklistWs/Services/Tenant/ComercialCreditV3SchemaContractFactory.cs`
- `checklistWs/Services/Tenant/ComercialCreditV3MigrationPackage.cs`
- `checklistWs/Services/Comercial/SqlComercialCreditAdapter.cs`
- `checklistWs/Models/Comercial/ComercialCreditModels.cs`
- endpoints/proxy/vistas de configuración y cartera separados de Nueva Venta
- pruebas de dominio, SQL, idempotencia, concurrencia, permisos y rollback

Estos nombres son propuesta de alcance, no archivos creados en esta intervención.

## Criterios de entrada para implementación

1. Reglas pendientes resueltas por PO sin alterar las ya comprobadas.
2. Autorización explícita de una nueva migración sólo para QA163.
3. Datos legítimos de una cuenta QA provistos/configurados por usuario autorizado; no fixtures financieros inventados.
4. Permiso administrativo y permiso operativo definidos sin grants automáticos.
5. Plan de rollback/reconciliación y pruebas de doble cobro/abono concurrente.

