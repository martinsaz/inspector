# UI-AUDIT-02 — Fase visual de Ventas

Fecha del corte: 2026-10-19  
Estado: **PARCIAL / NO CERTIFICADO FÍSICAMENTE**  
Alcance: auditoría visual de `/Ventas/Nueva`, `/Ventas/Cotizaciones`, `/Ventas/Devoluciones` y `/Ventas/Pedidos`, sin cambios funcionales.

## Dictamen ejecutivo

Las cuatro rutas abren dentro del armazón de CheckApp (barra superior negra, navegación lateral blanca, fondo cálido, encabezado con eyebrow rojo, título, subtítulo y subrayado rojo). En el único estado físicamente observado —listado vacío y bounds exteriores `1512 × 861`— **Cotizaciones** es la que más se aproxima a la gramática completa del Golden Master de Productos y Servicios: CTA roja, tarjetas de resumen, bloque de filtros, tarjeta administrativa, contador, tabla y estado vacío. Esto no certifica sus estados con datos, diálogos, acciones por fila ni otros anchos.

**Nueva venta, Devoluciones y Pedidos** usan una segunda gramática dentro de CheckApp: banner técnico verde, formularios operativos extensos, acciones primarias azules, tablas desnudas y grandes vacíos cuando faltan datos. Esto no prueba un error de negocio, pero sí una inconsistencia visual y de composición frente al Golden Master.

No se certifican equivalencia física con Legacy, responsive 1440/820/390, flujos mutantes ni estados con datos. La pestaña Legacy existente no pudo activarse con el mecanismo permitido y el navegador no aceptó los cambios de tamaño solicitados. No se intentó eludir esas restricciones.

## Evidencia y dimensiones reales

Capturas persistentes:

- `evidencia/ui-audit-02/golden-master-desktop.png`
- `evidencia/ui-audit-02/nueva-desktop.png`
- `evidencia/ui-audit-02/cotizaciones-desktop.png`
- `evidencia/ui-audit-02/devoluciones-desktop.png`
- `evidencia/ui-audit-02/pedidos-desktop.png`

Todas las imágenes son capturas reales sin reescalado ni manipulación. Cada PNG mide `3024 × 1964` píxeles por la escala Retina. El único tamaño de ventana leído físicamente fue `1512 × 861` puntos lógicos de bounds exteriores; no fue posible obtener `innerWidth`, `clientWidth`, `scrollWidth` ni `overflow` con los mecanismos autorizados.

El intento de cambiar los bounds a 1440 y 820 devolvió sin cambio `1512 × 861`; 390 no se forzó. Por tanto:

- Escritorio observado: **sí**, en bounds exteriores `1512 × 861`.
- 1440 exacto: **no certificado**.
- 820: **no certificado**.
- 390: **no certificado**.
- Comportamiento sin F5 durante resize: **no certificado**, porque no hubo resize efectivo.

## Golden Master físico

`/ProductosServicios/Index` fija la referencia visual observada:

- encabezado compacto con CTA primaria roja en esquina superior derecha;
- tres tarjetas KPI horizontales con acento rojo;
- tarjeta de filtros con eyebrow rojo, explicación, estado de filtros, campos en retícula y acciones roja/neutra;
- tarjeta de listado con eyebrow, título y subtítulo, contador, selector de columnas, exportación verde, búsqueda local, grid denso y chips de estado/inventario;
- jerarquía tipográfica marcada, tarjetas blancas, sombras suaves y uso consistente del rojo como acción principal.

## Nueva venta

### Evidencia física CheckApp

- Conserva shell, fondo, tipografía general y encabezado del patrón CheckApp.
- Muestra el banner técnico verde `Runtime Comercial y asistencia verificados.` antes del contenido.
- La tarjeta principal usa dos columnas: `Partidas` y `Operación`.
- En el estado observado, cliente, sucursal, vendedor, identidad y forma de pago están vacíos o deshabilitados; el total es `$0.00`.
- La acción principal `Cobrar venta` es azul, no roja.
- La tabla de partidas queda como encabezados sobre un vacío amplio; `Personal comercial` apenas inicia debajo del fold.

### Diferencias frente al Golden Master

- No usa la secuencia KPI → filtros → listado ni la densidad administrativa del Golden Master.
- El azul de la acción principal y el verde del banner introducen una jerarquía cromática distinta al rojo primario de CheckApp.
- El banner comunica infraestructura interna, no una condición operativa para el usuario.
- El estado vacío ocupa demasiado espacio y debilita la jerarquía entre captura, carrito y cobro.

### Comparación Legacy disponible sólo por fuente

La fuente Legacy de `VentasNueva.razor` contiene una composición POS mucho más rica: franja de cliente/público general, búsqueda y NFC, panel fiscal, SKU/escáner/cámara, búsqueda de producto, carrito, carga de pedidos vigentes y comprobante postventa con ticket/PDF y estados fiscales. Esto **no es comparación física actual**; sólo demuestra que esos elementos forman parte del alcance funcional/visual Legacy documentado.

### Defectos, faltantes, sobrantes e interacción no certificada

- Defecto visual: inconsistencia de color de CTA y banner técnico expuesto.
- Faltante visible respecto a la composición Legacy documentada: no se ven franja de cliente, captura rápida POS, escáner, carrito denso ni panel fiscal en el primer viewport.
- Funcionalidad adicional CheckApp: caja explícita y panel administrativo de personal comercial. Su presencia puede ser deliberada, pero no está integrada visualmente al patrón Golden Master y el panel queda fuera del primer viewport.
- No certificado: carga de opciones, alta de partida, vendedor/asistencia, cobro, cambio, ticket, PDF, fiscal, pagos avanzados, errores y estados postventa.

## Cotizaciones

### Evidencia física CheckApp

- `/Ventas/Cotizaciones` redirige a `/Cotizaciones/Reporte`.
- Es la pantalla más alineada al Golden Master: CTA roja `Nueva cotización`, cuatro KPI, tarjeta de filtros, tarjeta `Listado administrativo`, búsqueda local, contador, selector de columnas, grid, paginación y estado vacío explícito.
- No muestra el banner técnico verde de las otras tres rutas.

### Diferencias frente al Golden Master

- La estructura y jerarquía son coherentes con el patrón.
- En el estado vacío no aparece una acción de exportación aunque el subtítulo de la pantalla afirma que permite exportar; el Golden Master mantiene visible `Exportar Excel`.
- La doble representación `0 visibles` / `0 registros` / `Sin resultados` agrega algo de redundancia, aunque el estado es comprensible.

### Comparación Legacy disponible sólo por fuente

La fuente Legacy de `VentasCotizaciones.razor` documenta filtros por fecha, búsqueda local, Excel, grid con folio/cliente/vendedor/tienda/piezas/total/estado y acciones de detalle, edición, autorización, conversión, cancelación y PDF. En CheckApp, al no haber filas, esas acciones no son físicamente inspeccionables. Conversión Cotización→Pedido permanece fuera del alcance de este ticket.

### Defectos, faltantes, sobrantes e interacción no certificada

- Defecto menor de descubribilidad: exportación anunciada pero no visible en el estado vacío observado.
- No se detectó funcionalidad visual inventada en el viewport observado.
- No certificado: alta, clonado, detalle, edición, autorización, cancelación, PDF, exportación, paginación con datos y acciones por fila.

## Devoluciones

### Evidencia física CheckApp

- Conserva shell y encabezado, seguido del banner técnico verde.
- Presenta una única tarjeta de trabajo con búsqueda por `Folio o cliente`, sucursal operadora, vendedor, caja y política de días.
- La búsqueda y la confirmación usan azul; `Guardar política` aparece dentro del flujo operativo.
- El estado observado muestra el bloqueo rojo por ausencia de motivos y una tabla vacía de partidas.

### Diferencias frente al Golden Master

- No hay separación clara entre configuración administrativa, consulta y resultado.
- La política de devolución incrustada compite visualmente con la tarea operativa.
- El patrón de CTA azul y banner verde no coincide con la acción roja del Golden Master.
- La tabla carece, en este estado, de la tarjeta de listado, toolbar, contador y affordances que sí usa el Golden Master.

### Comparación Legacy disponible sólo por fuente

La fuente Legacy de `VentasDevoluciones.razor` documenta búsqueda de ticket con cámara, bloqueo sin motivos, KPI del ticket, tabla y tarjetas móviles de artículos, motivo/observación por renglón, selección total, resumen, procesamiento y comprobante de nota de crédito con PDF. CheckApp amplía la entrada visible a `Folio o cliente` y expone política, sucursal, vendedor y caja; no se pudo validar físicamente la pantalla Legacy ni un ticket real.

### Defectos, faltantes, sobrantes e interacción no certificada

- Defecto visual: configuración de política mezclada con la operación; CTA y banner fuera de la gramática del Golden Master.
- Faltante visible en el estado observado: escaneo/cámara, KPI, resumen y comprobante postdevolución no aparecen; algunos podrían depender de una venta válida.
- Funcionalidad adicional: administración de política dentro de la pantalla y búsqueda por cliente. Requieren validación de producto antes de considerarlas definitivas.
- No certificado: búsqueda real, selección de línea completa, motivos, observaciones, reintegro, emisión/descarga de nota de crédito, estados de error/éxito ni política por sucursal.

## Pedidos

### Evidencia física CheckApp

- Conserva shell y encabezado, seguido del banner técnico verde.
- La primera tarjeta integra `Nuevo pedido`, cliente, sucursal, vendedor, identidad, cantidad, caja, tabla vacía, total y CTA azul `Crear pedido`.
- Una segunda tarjeta de búsqueda/listado comienza debajo; en el viewport sólo se ven búsqueda, encabezados y acción gris.
- El vacío central de la tarjeta de alta es muy amplio.

### Diferencias frente al Golden Master

- No usa KPI, bloque de filtros ni toolbar administrativa en el primer viewport.
- Mezcla alta y consulta en una misma página larga, con menor densidad y menor separación de tareas que el Golden Master.
- CTA azul y banner técnico verde rompen la jerarquía cromática roja.
- El listado queda relegado bajo el fold y pierde prioridad visual frente a un formulario vacío.

### Comparación Legacy disponible sólo por fuente

La fuente Legacy de `ClientesPedidosReporte.razor` documenta encabezado con `Nuevo pedido`, filtro plegable por fechas/tienda, búsqueda local, limpiar, Excel, grid denso y acciones de detalle, edición, clonado, comanda, PDF, preparado y cancelación; el alta/edición ocurre en diálogo. CheckApp integra el alta arriba del listado. No hubo comparación física Legacy actual.

### Defectos, faltantes, sobrantes e interacción no certificada

- Defecto visual: espacio vacío excesivo y listado principal desplazado bajo el fold.
- Faltante visible frente al reporte Legacy documentado: filtros por fecha/tienda, exportación y toolbar completa; las acciones por fila no pueden juzgarse sin datos.
- Funcionalidad adicional/cambio de composición: alta embebida y caja explícita. No se clasifica como error de negocio en esta auditoría.
- No certificado: creación, detalle, estados, cancelación, preparado, clonación, impresión, PDF, búsqueda/paginación y persistencia sin movimiento de inventario.

## Bloqueos y alcance no certificado

1. **Legacy físico**: la activación de la pestaña Legacy existente fue denegada por depender de una propiedad/autorización no verificable. No se reintentó ni se usó un atajo. Las comparaciones Legacy anteriores son exclusivamente de fuente/historial.
2. **Responsive**: Chrome permaneció maximizado y devolvió los mismos bounds tras solicitar 1440 y 820. No se forzó con Accessibility ni JavaScript. 1440/820/390 quedan no certificados.
3. **Datos y configuración**: el tenant observado no tiene datos comerciales para poblar listados ni catálogos operativos suficientes para ejecutar cobro, pedido o devolución. No se creó información ni se hicieron DDL/DML.
4. **Autorización**: COM-AUTHZ permanece pendiente. No se modificaron usuarios, roles ni grants.
5. **Interacciones mutantes**: no se pulsaron acciones que guardaran, cobraran, devolvieran, cancelaran o cambiaran estado.

## Resultado del ticket

UI-AUDIT-02 no puede cerrarse como PASS físico integral. El resultado válido de este corte es:

- **CheckApp escritorio actual**: evidencia física disponible para Golden Master y las cuatro rutas.
- **Consistencia Golden Master en el estado vacío y ancho observado**: Cotizaciones es la más cercana; Nueva/Devoluciones/Pedidos son parciales y presentan divergencias claras.
- **Legacy físico**: NO_CERTIFICADO.
- **Responsive 1440/820/390**: NO_CERTIFICADO.
- **Flujos con datos e interacciones mutantes**: NO_CERTIFICADO.

No se cambió código de producto, reglas de negocio, schema, datos, login, cookies, usuarios, roles, permisos ni módulos frozen. No se ejecutaron builds ni regresiones en esta fase visual.
