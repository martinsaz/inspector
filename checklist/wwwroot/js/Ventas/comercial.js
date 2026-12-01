(() => {
    "use strict";
    const root = document.querySelector("[data-commercial-screen]");
    if (!root) return;
    const screen = root.dataset.commercialScreen;
    const canWrite = root.dataset.canWrite === "true";
    const canConfigure = root.dataset.canConfigure === "true";
    const flow = screen === "orders" ? "pedidos" : screen === "return" ? "devoluciones" : "nueva";
    const money = value => new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" }).format(Number(value || 0));
    const esc = value => String(value ?? "").replace(/[&<>'"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]));
    const empty = (n, text) => `<tr><td colspan="${n}" class="comercial-empty">${esc(text)}</td></tr>`;
    const states = { 1: "Colocado", 2: "Preparado", 3: "Surtido", 4: "Cancelado" };
    const saleLines = [], orderLines = [], operationState = new Map();
    let returnReasons = [], selectedSale = null, quoteOrder = null, ordersPage = 1, ordersTotal = 0;
    const saleCatalog = { clientsPage: 1, clientsTotal: 0, identitiesPage: 1, identitiesTotal: 0, pageSize: 20 };

    const readJson = async response => {
        const text = await response.text();
        let body = {};
        try { body = text ? JSON.parse(text) : {}; } catch { body = {}; }
        if (!response.ok) throw new Error(body.message || body.code || "No fue posible completar la operación.");
        return body;
    };
    const get = url => fetch(url, { headers: { Accept: "application/json" }, credentials: "same-origin" }).then(readJson);
    const post = (url, body) => fetch(url, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, credentials: "same-origin", body: JSON.stringify(body) }).then(readJson);
    const newKey = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const operationKey = (name, payload) => {
        const fingerprint = JSON.stringify(payload), current = operationState.get(name);
        if (current?.fingerprint === fingerprint) return current.key;
        const key = newKey(); operationState.set(name, { fingerprint, key }); return key;
    };
    const setStatus = (id, message, kind = "danger") => {
        const target = document.getElementById(id);
        if (target) target.innerHTML = message ? `<div class="alert alert-${kind} comercial-inline-status">${esc(message)}</div>` : "";
    };
    const setRuntime = (ready, message) => {
        const alert = root.querySelector(".comercial-runtime");
        if (!alert) return;
        alert.classList.toggle("d-none", ready);
        alert.textContent = ready ? "" : "La operación comercial no está disponible para esta empresa.";
    };
    const fillSelect = (id, items, label) => {
        const select = document.getElementById(id); if (!select) return;
        select.innerHTML = `<option value="">${esc(label)}</option>` + (items || []).map(x => `<option value="${x.id}">${esc(x.nombre)}</option>`).join("");
        select.disabled = false;
    };
    const identityRequest = line => ({ tipoIdentidad: line.source.tipoIdentidad, idProductoServicio: line.source.idProductoServicio, idVariante: line.source.idVariante || null, idPresentacionVenta: line.source.idPresentacionVenta || null, cantidad: line.quantity, descuentoAdicionalPct: 0, listaPrecioNivel: line.source.listaPrecioNivel || 1 });
    const total = lines => lines.reduce((sum, line) => sum + line.price * line.quantity, 0);

    function setupIdentities(selectId, quantityId, addId, items, lines, render) {
        const select = document.getElementById(selectId), quantity = document.getElementById(quantityId), add = document.getElementById(addId);
        select.innerHTML = '<option value="">Selecciona una identidad</option>' + (items || []).map((x, i) => `<option value="${i}">${esc(x.nombre)} · ${money(x.precio)}</option>`).join("");
        select.dataset.items = JSON.stringify(items || []); select.disabled = quantity.disabled = add.disabled = false;
        add.onclick = () => {
            const item = JSON.parse(select.dataset.items || "[]")[Number(select.value)], value = Number(quantity.value);
            quantity.setCustomValidity("");
            if (!item) { select.focus(); return; }
            if (!Number.isFinite(value) || value <= 0) { quantity.setCustomValidity("Captura una cantidad mayor a cero."); quantity.reportValidity(); return; }
            if (!item.permiteDecimales && !Number.isInteger(value)) { quantity.setCustomValidity("Esta identidad sólo admite cantidades enteras."); quantity.reportValidity(); return; }
            lines.push({ name: item.nombre, kind: item.tipoIdentidad, quantity: value, price: Number(item.precio), source: item }); render();
        };
    }
    function renderLines(bodyId, totalId, lines, removeClass) {
        const body = document.getElementById(bodyId);
        body.innerHTML = lines.length ? lines.map((line, i) => `<tr><td data-label="Producto o servicio">${esc(line.name)}</td><td data-label="Identidad">${esc(line.kind)}</td><td data-label="Cantidad" class="text-end">${line.quantity}</td><td data-label="Precio" class="text-end">${money(line.price)}</td><td data-label="Total" class="text-end">${money(line.price * line.quantity)}</td><td data-label="Acción"><button type="button" class="checkapp-btn checkapp-btn-ghost ${removeClass}" data-index="${i}" aria-label="Quitar ${esc(line.name)}">Quitar</button></td></tr>`).join("") : empty(6, "Agrega una partida para comenzar.");
        document.getElementById(totalId).textContent = money(total(lines));
    }
    const renderSale = () => {
        renderLines("venta-partidas", "venta-total", saleLines, "venta-quitar");
        if(document.getElementById("venta-origen")?.value==="2"&&saleLines.length===0){document.getElementById("venta-cliente").disabled=false;document.getElementById("venta-sucursal").disabled=false;}
    };
    const renderOrder = () => renderLines("pedido-partidas", "pedido-total", orderLines, "pedido-quitar");

    async function loadSellers(targetFlow, selectId, stateId, branchId = "") {
        const select = document.getElementById(selectId);
        select.innerHTML = '<option value="">Selecciona primero una sucursal</option>';
        select.disabled = true;
        if (!branchId) {
            const state = document.getElementById(stateId); if (state) state.textContent = "Selecciona una sucursal para consultar vendedores elegibles.";
            return;
        }
        try {
            const sellers = await get(`/Ventas/Catalogo/${targetFlow}/vendedores?page=1&pageSize=50&idSucursal=${encodeURIComponent(branchId)}`);
            fillSelect(selectId, sellers.items, "Selecciona un vendedor");
            const state = document.getElementById(stateId); if (state) state.textContent = "Sólo se muestran vendedores elegibles en la sucursal operadora.";
        } catch (error) {
            select.innerHTML = '<option value="">Vendedores no disponibles</option>';
            select.disabled = true;
            const state = document.getElementById(stateId); if (state) state.textContent = `Operación bloqueada: ${error.message}`;
        }
    }
    function bindRemoval(bodyId, selector, lines, render) {
        document.getElementById(bodyId).addEventListener("click", event => {
            const target = event.target.closest(selector); if (!target) return;
            lines.splice(Number(target.dataset.index), 1); render();
        });
    }

    async function loadPayments() {
        const branch = document.getElementById("venta-sucursal").value, select = document.getElementById("venta-forma-pago"), reference = document.getElementById("venta-referencia-pago"), cash=document.getElementById("venta-caja");
        select.innerHTML = '<option value="">Selecciona una forma de pago</option>'; select.disabled = reference.disabled = true;
        cash.innerHTML='<option value="">Selecciona una caja</option>';cash.disabled=true;
        if (!branch) return;
        try {
            const options = await get(`/Ventas/Opciones/nueva?idSucursal=${encodeURIComponent(branch)}`);
            const forms = options.formasPago || [];
            cash.innerHTML += (options.cajas||[]).map(x=>`<option value="${x.id}">${esc(x.nombre)} · ${esc(x.codigo)}</option>`).join("");cash.disabled=!(options.cajas||[]).length;
            select.innerHTML += forms.map(x => `<option value="${x.id}" data-requires-reference="${x.requiereReferencia === true}"${x.disponible === false ? " disabled" : ""}>${esc(x.nombre)}${x.disponible === false ? " — integración no configurada" : ""}</option>`).join("");
            select.disabled = !forms.some(x => x.disponible !== false);
            reference.disabled = true;
            select.onchange = () => {
                const selected = select.options[select.selectedIndex];
                reference.disabled = !select.value || selected?.dataset.requiresReference !== "true";
                if (reference.disabled) reference.value = "";
            };
            if (!forms.length) setStatus("venta-estado", "No hay formas de pago activas configuradas para esta empresa.");
            else if (select.disabled) setStatus("venta-estado", "Las formas de pago configuradas requieren integraciones que aún no están disponibles.");
        } catch (error) { setStatus("venta-estado", error.message); }
    }
    async function loadSaleClients() {
        const term=document.getElementById("venta-cliente-busqueda").value.trim(),data=await get(`/Ventas/Catalogo/nueva/clientes?search=${encodeURIComponent(term)}&page=${saleCatalog.clientsPage}&pageSize=${saleCatalog.pageSize}`);
        saleCatalog.clientsTotal=Number(data.total||0);fillSelect("venta-cliente",data.items,"Público general");
        document.getElementById("venta-cliente-pagina").textContent=`Página ${saleCatalog.clientsPage} · ${saleCatalog.clientsTotal} clientes`;
        document.getElementById("venta-cliente-anterior").disabled=saleCatalog.clientsPage<=1;document.getElementById("venta-cliente-siguiente").disabled=saleCatalog.clientsPage*saleCatalog.pageSize>=saleCatalog.clientsTotal;
    }
    async function loadSaleIdentities() {
        const term=document.getElementById("venta-identidad-busqueda").value.trim(),data=await get(`/Ventas/Catalogo/nueva/identidades?search=${encodeURIComponent(term)}&page=${saleCatalog.identitiesPage}&pageSize=${saleCatalog.pageSize}&nivel=1`);
        saleCatalog.identitiesTotal=Number(data.total||0);setupIdentities("venta-identidad","venta-cantidad","venta-agregar",data.items,saleLines,renderSale);
        document.getElementById("venta-identidad-pagina").textContent=`Página ${saleCatalog.identitiesPage} · ${saleCatalog.identitiesTotal} identidades`;
        document.getElementById("venta-identidad-anterior").disabled=saleCatalog.identitiesPage<=1;document.getElementById("venta-identidad-siguiente").disabled=saleCatalog.identitiesPage*saleCatalog.pageSize>=saleCatalog.identitiesTotal;
    }
    async function loadSaleCatalogs() {
        const branches = await get("/Ventas/Catalogo/nueva/sucursales?page=1&pageSize=50");
        await Promise.all([loadSaleClients(),loadSaleIdentities()]);fillSelect("venta-sucursal", branches.items, "Selecciona una sucursal");
        await loadSellers("nueva", "venta-vendedor", "venta-vendedor-estado");
        document.getElementById("venta-sucursal").addEventListener("change", event => { loadPayments(); loadSellers("nueva", "venta-vendedor", "venta-vendedor-estado", event.target.value); if (canConfigure) loadPersonnel(event.target.value); }); bindRemoval("venta-partidas", ".venta-quitar", saleLines, renderSale);
        document.getElementById("venta-origen").addEventListener("change", changeSaleOrigin);
        document.getElementById("venta-pedido-buscar").addEventListener("click", findSaleOrders);
        document.getElementById("venta-pedido-busqueda").addEventListener("keydown", event => { if (event.key === "Enter") findSaleOrders(); });
        document.getElementById("venta-pedido-resultados").addEventListener("click", event => { const target=event.target.closest(".venta-usar-pedido");if(target)addSaleOrder(target.dataset.id); });
        const bindSearch=(input,button,previous,next,pageKey,loader)=>{const run=()=>{saleCatalog[pageKey]=1;loader().catch(error=>setStatus("venta-estado",error.message));};button.addEventListener("click",run);input.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();run();}});previous.addEventListener("click",()=>{saleCatalog[pageKey]=Math.max(1,saleCatalog[pageKey]-1);loader().catch(error=>setStatus("venta-estado",error.message));});next.addEventListener("click",()=>{saleCatalog[pageKey]++;loader().catch(error=>setStatus("venta-estado",error.message));});};
        bindSearch(document.getElementById("venta-cliente-busqueda"),document.getElementById("venta-cliente-buscar"),document.getElementById("venta-cliente-anterior"),document.getElementById("venta-cliente-siguiente"),"clientsPage",loadSaleClients);
        bindSearch(document.getElementById("venta-identidad-busqueda"),document.getElementById("venta-identidad-buscar"),document.getElementById("venta-identidad-anterior"),document.getElementById("venta-identidad-siguiente"),"identitiesPage",loadSaleIdentities);
        document.getElementById("venta-cobrar").disabled = !canWrite;
        document.getElementById("venta-cobrar").addEventListener("click", openSaleSummary);
        document.getElementById("venta-finalizar").addEventListener("click", submitSale);
        if (canConfigure) document.getElementById("personal-comercial-lista")?.addEventListener("click", handlePersonnelAction);
    }
    async function loadPersonnel(branchId) {
        const body=document.getElementById("personal-comercial-lista");if(!body)return;
        setStatus("personal-comercial-estado","");
        if(!branchId){body.innerHTML=empty(5,"Selecciona una sucursal para administrar su personal.");return;}
        body.innerHTML=empty(5,"Cargando personal...");
        try{
            const rows=await get(`/Ventas/PersonalComercial?idSucursal=${encodeURIComponent(branchId)}`);
            body.innerHTML=(rows||[]).length?(rows||[]).map(row=>{
                const movement=Number(row.ultimoMovimiento||0),present=movement===1;
                return `<tr><td data-label="Usuario">${esc(row.nombre)}</td><td data-label="Estado">${row.usuarioActivo?"Activo":"Inactivo"}</td><td data-label="Capacidad">${row.vendedorActivo?"Vendedor":"Sin capacidad"}</td><td data-label="Asistencia de hoy">${present?"Entrada registrada":movement===2?"Salida registrada":"Sin registro"}</td><td data-label="Acciones"><div class="d-flex flex-wrap gap-2"><button type="button" class="checkapp-btn checkapp-btn-ghost personal-capacidad" data-user="${row.idUsuario}" data-active="${row.vendedorActivo?"false":"true"}"${row.usuarioActivo?"":" disabled"}>${row.vendedorActivo?"Deshabilitar vendedor":"Habilitar vendedor"}</button><button type="button" class="checkapp-btn checkapp-btn-secondary personal-asistencia" data-user="${row.idUsuario}" data-movement="${present?"2":"1"}"${!row.usuarioActivo||!row.vendedorActivo?" disabled":""}>${present?"Registrar salida":"Registrar entrada"}</button></div></td></tr>`;
            }).join(""):empty(5,"No hay usuarios activos asignados a esta sucursal.");
        }catch(error){body.innerHTML=empty(5,"No fue posible cargar el personal.");setStatus("personal-comercial-estado",error.message);}
    }
    async function handlePersonnelAction(event){
        const capacity=event.target.closest(".personal-capacidad"),attendance=event.target.closest(".personal-asistencia");if(!capacity&&!attendance)return;
        const button=capacity||attendance,branch=document.getElementById("venta-sucursal").value;if(!branch)return;
        button.disabled=true;setStatus("personal-comercial-estado","Guardando...","info");
        try{
            if(capacity)await post("/Ventas/ConfigurarVendedor",{idSucursal:branch,idUsuario:capacity.dataset.user,activo:capacity.dataset.active==="true"});
            else await post("/Ventas/RegistrarAsistencia",{idSucursal:branch,idUsuario:attendance.dataset.user,tipoMovimiento:Number(attendance.dataset.movement),operationKey:newKey()});
            setStatus("personal-comercial-estado","Configuración actualizada.","success");await loadPersonnel(branch);await loadSellers("nueva","venta-vendedor","venta-vendedor-estado",branch);
        }catch(error){setStatus("personal-comercial-estado",error.message);button.disabled=false;}
    }
    function validateSaleInput(){
        const paymentSelect=document.getElementById("venta-forma-pago"),paymentReference=document.getElementById("venta-referencia-pago").value.trim();
        if(!document.getElementById("venta-sucursal").value||!document.getElementById("venta-vendedor").value||!paymentSelect.value||!saleLines.length||!document.getElementById("venta-caja").value){setStatus("venta-estado","Completa sucursal, vendedor, caja, partidas y forma de pago.");return false;}
        if(paymentSelect.options[paymentSelect.selectedIndex]?.dataset.requiresReference==="true"&&!paymentReference){setStatus("venta-estado","Captura la referencia requerida por la forma de pago.");return false;}return true;
    }
    function openSaleSummary(){
        if(!validateSaleInput())return;const selectedText=id=>{const element=document.getElementById(id);return element.options[element.selectedIndex]?.text||"—";};
        document.getElementById("venta-resumen-cliente").textContent=selectedText("venta-cliente")||"Público general";document.getElementById("venta-resumen-sucursal").textContent=selectedText("venta-sucursal");document.getElementById("venta-resumen-caja").textContent=selectedText("venta-caja");document.getElementById("venta-resumen-pago").textContent=selectedText("venta-forma-pago");document.getElementById("venta-resumen-partidas").textContent=String(saleLines.length);document.getElementById("venta-resumen-total").textContent=money(total(saleLines));setStatus("venta-resumen-estado","");
        globalThis.bootstrap?.Modal?.getOrCreateInstance(document.getElementById("modalVentaResumen"))?.show();
    }
    async function submitSale() {
        const button = document.getElementById("venta-cobrar"), branch = document.getElementById("venta-sucursal").value, seller = document.getElementById("venta-vendedor").value, paymentSelect = document.getElementById("venta-forma-pago"), payment = paymentSelect.value, idCaja = document.getElementById("venta-caja").value, paymentReference = document.getElementById("venta-referencia-pago").value.trim();
        if (!validateSaleInput()) return;
        const origin=Number(document.getElementById("venta-origen").value),orderReferences=origin===2
            ? Array.from(saleLines.reduce((map,line)=>{const current=map.get(line.orderId)||[];current.push(line.detailId);map.set(line.orderId,current);return map;},new Map())).map(([idPedido,idsPedidoDetalle])=>({idPedido,idsPedidoDetalle}))
            : [];
        const core = { idSucursal: branch, idCliente: document.getElementById("venta-cliente").value || null, idVendedor: seller, idCaja, origen: origin, lineas: origin===1?saleLines.map(identityRequest):[], pedidos: orderReferences, pagos: [{ idFormaPago: payment, monto: total(saleLines), referencia: paymentReference }], documentos: [] };
        const finalButton=document.getElementById("venta-finalizar");button.disabled = finalButton.disabled = true; setStatus("venta-resumen-estado", "Procesando venta...", "info");
        try {
            const result = await post("/Ventas/RegistrarVenta", { ...core, operationKey: operationKey("venta", core) }); operationState.delete("venta"); saleLines.splice(0); renderSale();
            globalThis.bootstrap?.Modal?.getInstance(document.getElementById("modalVentaResumen"))?.hide();setStatus("venta-estado", `Venta registrada${result.folio ? `: ${result.folio}` : "."}`, "success");
        } catch (error) { setStatus("venta-resumen-estado", error.message); } finally { button.disabled = !canWrite;finalButton.disabled=false; }
    }

    function changeSaleOrigin() {
        const fromOrders=document.getElementById("venta-origen").value==="2";
        document.getElementById("venta-libre").classList.toggle("d-none",fromOrders);
        document.getElementById("venta-pedidos").classList.toggle("d-none",!fromOrders);
        saleLines.splice(0);renderSale();operationState.delete("venta");
        document.getElementById("venta-cliente").disabled=false;document.getElementById("venta-sucursal").disabled=false;
        if(fromOrders)findSaleOrders();
    }
    async function findSaleOrders() {
        const target=document.getElementById("venta-pedido-resultados"),search=document.getElementById("venta-pedido-busqueda").value.trim();
        target.innerHTML='<div class="list-group-item text-muted">Buscando pedidos...</div>';
        try {
            const data=await get(`/Ventas/PedidosParaVenta?search=${encodeURIComponent(search)}&page=1&pageSize=20`);
            const available=(data.items||[]).filter(x=>Number(x.estado)===1||Number(x.estado)===2);
            target.innerHTML=available.length?available.map(x=>`<button type="button" class="list-group-item list-group-item-action venta-usar-pedido" data-id="${x.id}"><strong>${esc(x.folio)}</strong><span class="ms-2">${esc(x.cliente)} · ${esc(x.sucursal)} · ${money(x.total)}</span></button>`).join(""):'<div class="list-group-item text-muted">No hay pedidos surtibles.</div>';
        } catch(error){target.innerHTML=`<div class="list-group-item text-danger">${esc(error.message)}</div>`;}
    }
    async function addSaleOrder(id) {
        try {
            const order=await get(`/Ventas/PedidoParaVenta/${encodeURIComponent(id)}`),client=document.getElementById("venta-cliente"),branch=document.getElementById("venta-sucursal");
            if(saleLines.length&&(client.value!==order.idCliente||branch.value!==order.idSucursal))throw new Error("Los pedidos combinados deben pertenecer al mismo cliente y sucursal.");
            client.value=order.idCliente;branch.value=order.idSucursal;client.disabled=branch.disabled=true;await loadPayments();await loadSellers("nueva","venta-vendedor","venta-vendedor-estado",order.idSucursal);
            const existing=new Set(saleLines.map(x=>x.detailId));
            (order.lineas||[]).filter(x=>Number(x.estado)===1||Number(x.estado)===2).forEach(x=>{if(existing.has(x.id))return;const line=x.linea,identity=line.precio.identidad;saleLines.push({orderId:order.id,detailId:x.id,name:`Pedido ${order.id.slice(0,8)} · ${identity.idProductoServicio}`,kind:identity.tipoIdentidad,quantity:Number(line.cantidad),price:Number(line.total)/Number(line.cantidad)});});
            renderSale();setStatus("venta-estado","Partidas completas del pedido agregadas.","success");
        } catch(error){setStatus("venta-estado",error.message);}
    }

    async function loadOrderCatalogs() {
        const [clients, branches, identities] = await Promise.all([get("/Ventas/Catalogo/pedidos/clientes?page=1&pageSize=50"), get("/Ventas/Catalogo/pedidos/sucursales?page=1&pageSize=50"), get("/Ventas/Catalogo/pedidos/identidades?page=1&pageSize=50&nivel=1")]);
        fillSelect("pedido-cliente", clients.items, "Selecciona un cliente"); fillSelect("pedido-sucursal", branches.items, "Selecciona una sucursal");
        setupIdentities("pedido-identidad", "pedido-cantidad", "pedido-agregar", identities.items, orderLines, renderOrder);
        await loadSellers("pedidos", "pedido-vendedor", "pedido-estado");
        document.getElementById("pedido-sucursal").addEventListener("change", event => {loadSellers("pedidos", "pedido-vendedor", "pedido-estado", event.target.value);loadCashRegisters("pedidos",event.target.value,"pedido-caja","pedido-estado");});
        document.getElementById("pedido-guardar").disabled = !canWrite;
        bindRemoval("pedido-partidas", ".pedido-quitar", orderLines, renderOrder); document.getElementById("pedido-guardar").addEventListener("click", submitOrder);
        const quoteId=new URLSearchParams(globalThis.location.search).get("idCotizacion");if(quoteId)await loadQuoteOrder(quoteId);
    }
    async function loadQuoteOrder(id){
        const quote=await get(`/Ventas/CotizacionParaPedido/${encodeURIComponent(id)}`);quoteOrder=quote;
        const client=document.getElementById("pedido-cliente"),branch=document.getElementById("pedido-sucursal");
        if(!client.querySelector(`option[value="${CSS.escape(quote.idCliente)}"]`))client.insertAdjacentHTML("beforeend",`<option value="${quote.idCliente}">${esc(quote.cliente)}</option>`);
        if(!branch.querySelector(`option[value="${CSS.escape(quote.idSucursal)}"]`))branch.insertAdjacentHTML("beforeend",`<option value="${quote.idSucursal}">${esc(quote.sucursal)}</option>`);
        client.value=quote.idCliente;branch.value=quote.idSucursal;client.disabled=branch.disabled=true;
        document.getElementById("pedido-identidad").disabled=true;document.getElementById("pedido-cantidad").disabled=true;document.getElementById("pedido-agregar").disabled=true;
        document.getElementById("pedido-partidas").innerHTML=empty(6,`Las partidas autorizadas de ${quote.folio} se cargarán desde el servidor.`);document.getElementById("pedido-total").textContent=money(quote.total);
        await Promise.all([loadSellers("pedidos","pedido-vendedor","pedido-estado",quote.idSucursal),loadCashRegisters("pedidos",quote.idSucursal,"pedido-caja","pedido-estado")]);
        setStatus("pedido-estado",`Pedido originado en la cotización autorizada ${quote.folio}.`,"info");
    }
    async function submitOrder() {
        const button = document.getElementById("pedido-guardar"), core = { idCliente: document.getElementById("pedido-cliente").value, idSucursal: document.getElementById("pedido-sucursal").value, idVendedor: document.getElementById("pedido-vendedor").value, idCotizacion: quoteOrder?.id || null, idCaja: document.getElementById("pedido-caja").value, lineas: quoteOrder?[]:orderLines.map(identityRequest) };
        if (!core.idCliente || !core.idSucursal || !core.idVendedor || !core.idCaja || (!quoteOrder&&!core.lineas.length)) { setStatus("pedido-estado", "Completa cliente, sucursal, vendedor, caja y al menos una partida."); return; }
        button.disabled = true; setStatus("pedido-estado", "Creando pedido...", "info");
        try {
            const result = await post("/Ventas/RegistrarPedido", { ...core, operationKey: operationKey("pedido", core) }); operationState.delete("pedido"); orderLines.splice(0); renderOrder();
            setStatus("pedido-estado", `Pedido creado${result.folio ? `: ${result.folio}` : "."}`, "success"); ordersPage = 1; await loadOrders();
        } catch (error) { setStatus("pedido-estado", error.message); } finally { button.disabled = !canWrite; }
    }
    async function loadOrders() {
        const input = document.getElementById("pedido-busqueda"), body = document.getElementById("pedidos-body"); body.innerHTML = empty(6, "Cargando pedidos...");
        try {
            const data = await get(`/Ventas/ConsultarPedidos?search=${encodeURIComponent(input.value.trim())}&page=${ordersPage}&pageSize=20`); ordersTotal = Number(data.total || 0);
            body.innerHTML = data.items?.length ? data.items.map(x => `<tr><td data-label="Folio">${esc(x.folio)}</td><td data-label="Cliente">${esc(x.cliente)}</td><td data-label="Sucursal">${esc(x.sucursal)}</td><td data-label="Estado"><span class="badge badge-light-primary">${esc(states[x.estado] || "Desconocido")}</span></td><td data-label="Total" class="text-end">${money(x.total)}</td><td data-label="Acciones"><button class="checkapp-btn checkapp-btn-ghost comercial-ver-pedido" data-id="${x.id}">Ver detalle</button>${canWrite && [1, 2].includes(Number(x.estado)) ? ` <button class="checkapp-btn checkapp-btn-ghost comercial-cancelar-pedido" data-id="${x.id}">Cancelar</button>` : ""}</td></tr>`).join("") : empty(6, "No hay pedidos que coincidan con la búsqueda.");
            document.getElementById("pedidos-pagina").textContent = `Página ${ordersPage}`; document.getElementById("pedidos-anterior").disabled = ordersPage <= 1; document.getElementById("pedidos-siguiente").disabled = ordersPage * 20 >= ordersTotal;
        } catch (error) { body.innerHTML = empty(6, error.message); }
    }
    async function showOrder(id) {
        const detail = document.getElementById("pedido-detalle"); detail.innerHTML = '<div class="text-muted">Cargando detalle...</div>';
        try {
            const order = await get(`/Ventas/ConsultarPedido/${encodeURIComponent(id)}`), rows = (order.lineas || []).map((x, i) => `<tr><td data-label="#">${i + 1}</td><td data-label="Identidad">${esc(x.linea.precio.identidad.tipoIdentidad)} · ${esc(x.linea.precio.identidad.idProductoServicio)}</td><td data-label="Cantidad" class="text-end">${x.linea.cantidad}</td><td data-label="Estado">${esc(states[x.estado] || "Desconocido")}</td><td data-label="Total" class="text-end">${money(x.linea.total)}</td></tr>`).join("");
            detail.innerHTML = `<h3 class="h6">Detalle del pedido</h3><div class="table-responsive"><table class="table table-sm"><thead><tr><th>#</th><th>Identidad</th><th class="text-end">Cantidad</th><th>Estado</th><th class="text-end">Total</th></tr></thead><tbody>${rows || empty(5, "El pedido no contiene partidas.")}</tbody></table></div>`;
        } catch (error) { detail.innerHTML = `<div class="alert alert-danger">${esc(error.message)}</div>`; }
    }
    async function cancelOrder(id, button) {
        if (!globalThis.confirm("¿Cancelar este pedido? Esta acción conservará su historial.")) return;
        button.disabled = true;
        try { await post(`/Ventas/CancelarPedido/${encodeURIComponent(id)}`, { operationKey: operationKey(`cancelar-${id}`, { id }) }); operationState.delete(`cancelar-${id}`); await loadOrders(); await showOrder(id); }
        catch (error) { setStatus("pedido-estado", error.message); button.disabled = false; }
    }

    async function findSales() {
        const search = document.getElementById("devolucion-venta").value.trim(), results = document.getElementById("devolucion-resultados"); results.innerHTML = '<div class="text-muted">Buscando ventas...</div>';
        try {
            const data = await get(`/Ventas/BuscarVentas?search=${encodeURIComponent(search)}&page=1&pageSize=20`);
            results.innerHTML = data.items?.length ? data.items.map(x => `<button type="button" class="list-group-item list-group-item-action comercial-venta" data-id="${x.id}"><span><strong>${esc(x.folio)}</strong><small>${esc(x.cliente)} · ${esc(x.sucursal)}</small></span><strong>${money(x.total)}</strong></button>`).join("") : '<div class="text-muted">No se encontraron ventas.</div>';
        } catch (error) { results.innerHTML = `<div class="alert alert-danger">${esc(error.message)}</div>`; }
    }
    async function showSale(id) {
        const body = document.getElementById("devolucion-partidas"); body.innerHTML = empty(7, "Cargando ticket..."); selectedSale = null; document.getElementById("devolucion-confirmar").disabled = true;
        try {
            const sale = await get(`/Ventas/ConsultarVenta/${encodeURIComponent(id)}`); selectedSale = sale; document.getElementById("devolucion-sucursal").value = sale.idSucursal || ""; await Promise.all([loadSellers("devoluciones", "devolucion-vendedor", "devolucion-estado", sale.idSucursal || ""),loadReturnPolicy(sale.idSucursal || ""),loadCashRegisters("devoluciones",sale.idSucursal||"","devolucion-caja","devolucion-estado")]);
            const eligible = (sale.lineas || []).filter(x => !x.sinDevolucion && Number(x.linea.cantidad) > Number(x.cantidadDevuelta));
            body.innerHTML = eligible.length ? eligible.map((x, i) => `<tr><td data-label="Devolver"><input class="form-check-input devolucion-linea" type="checkbox" data-linea="${x.id}" aria-label="Devolver partida ${i + 1}" /></td><td data-label="#">${i + 1}</td><td data-label="Identidad">${esc(x.linea.precio.identidad.tipoIdentidad)} · ${esc(x.linea.precio.identidad.idProductoServicio)}</td><td data-label="Cantidad">${Number(x.linea.cantidad) - Number(x.cantidadDevuelta)}</td><td data-label="Motivo"><select class="form-select form-select-sm devolucion-motivo" data-linea="${x.id}" disabled><option value="">Selecciona un motivo</option>${returnReasons.map(r => `<option value="${r.id}">${esc(r.nombre)}</option>`).join("")}</select></td><td data-label="Observaciones"><input class="form-control form-control-sm devolucion-observaciones" data-linea="${x.id}" maxlength="500" disabled /></td><td data-label="Total" class="text-end">${money(x.linea.total)}</td></tr>`).join("") : empty(7, "La venta no contiene partidas elegibles.");
            body.querySelectorAll(".devolucion-linea").forEach(check => check.addEventListener("change", () => {
                const reason = body.querySelector(`.devolucion-motivo[data-linea="${check.dataset.linea}"]`), notes = body.querySelector(`.devolucion-observaciones[data-linea="${check.dataset.linea}"]`); reason.disabled = notes.disabled = !check.checked; if (!check.checked) { reason.value = ""; notes.value = ""; }
            }));
            document.getElementById("devolucion-confirmar").disabled = !eligible.length || !canWrite;
        } catch (error) { body.innerHTML = empty(7, error.message); }
    }
    async function loadReturnCatalogs() {
        const [branches, options] = await Promise.all([get("/Ventas/Catalogo/devoluciones/sucursales?page=1&pageSize=50"), get("/Ventas/Opciones/devoluciones")]);
        fillSelect("devolucion-sucursal", branches.items, "Selecciona una sucursal"); returnReasons = options.motivos || [];
        await loadSellers("devoluciones", "devolucion-vendedor", "devolucion-estado"); document.getElementById("devolucion-confirmar").addEventListener("click", submitReturn);
        document.getElementById("devolucion-sucursal").addEventListener("change", event => {loadSellers("devoluciones", "devolucion-vendedor", "devolucion-estado", event.target.value);loadReturnPolicy(event.target.value);loadCashRegisters("devoluciones",event.target.value,"devolucion-caja","devolucion-estado");});
        if (!returnReasons.length) setStatus("devolucion-estado", "No hay motivos de devolución activos configurados; el registro permanece bloqueado.");
    }
    async function submitReturn() {
        if (!selectedSale) { setStatus("devolucion-estado", "Selecciona una venta."); return; }
        const lines = Array.from(document.querySelectorAll(".devolucion-linea:checked")).map(check => ({ idVentaDetalle: check.dataset.linea, idMotivoDevolucion: document.querySelector(`.devolucion-motivo[data-linea="${check.dataset.linea}"]`).value, observaciones: document.querySelector(`.devolucion-observaciones[data-linea="${check.dataset.linea}"]`).value.trim() }));
        const core = { idVenta: selectedSale.id, idSucursalOperacion: document.getElementById("devolucion-sucursal").value, idVendedor: document.getElementById("devolucion-vendedor").value, idCaja: document.getElementById("devolucion-caja").value, lineas: lines };
        if (!core.idSucursalOperacion || !core.idVendedor || !core.idCaja || !lines.length || lines.some(x => !x.idMotivoDevolucion)) { setStatus("devolucion-estado", "Selecciona sucursal, vendedor, caja, partidas completas y un motivo por partida."); return; }
        const button = document.getElementById("devolucion-confirmar"); button.disabled = true; setStatus("devolucion-estado", "Registrando devolución...", "info");
        try { const result = await post("/Ventas/RegistrarDevolucion", { ...core, operationKey: operationKey("devolucion", core) }); operationState.delete("devolucion"); setStatus("devolucion-estado", `Devolución registrada${result.folio ? `: ${result.folio}` : "."}`, "success"); await showSale(selectedSale.id); }
        catch (error) { setStatus("devolucion-estado", error.message); button.disabled = !canWrite; }
    }

    async function loadReturnPolicy(branch){
        const label=document.getElementById("devolucion-politica");label.textContent="Selecciona una sucursal";if(!branch)return;
        try{const policy=await get(`/Ventas/PoliticaDevolucion?idSucursal=${encodeURIComponent(branch)}`);label.textContent=policy.configurada?`${policy.diasParaDevolver} día(s) desde la venta`:"Sin política configurada";}
        catch(error){label.textContent="No disponible";setStatus("devolucion-estado",error.message);}
    }
    async function loadCashRegisters(targetFlow,branch,selectId,statusId){
        const select=document.getElementById(selectId);select.innerHTML='<option value="">Selecciona una caja</option>';select.disabled=true;if(!branch)return;
        try{const options=await get(`/Ventas/Opciones/${targetFlow}?idSucursal=${encodeURIComponent(branch)}`);const cash=options.cajas||[];select.innerHTML+=cash.map(x=>`<option value="${x.id}">${esc(x.nombre)} · ${esc(x.codigo)}</option>`).join("");select.disabled=!cash.length;if(!cash.length)setStatus(statusId,"No hay cajas activas configuradas para esta sucursal.");}
        catch(error){setStatus(statusId,error.message);}
    }

    async function init() {
        try {
            await get(`/Ventas/Runtime/${flow}`); setRuntime(true, "");
            if (screen === "sale") await loadSaleCatalogs();
            if (screen === "orders") {
                const input = document.getElementById("pedido-busqueda"), button = document.getElementById("pedido-buscar"); input.disabled = button.disabled = false;
                button.addEventListener("click", () => { ordersPage = 1; loadOrders(); }); input.addEventListener("keydown", e => { if (e.key === "Enter") { ordersPage = 1; loadOrders(); } });
                document.getElementById("pedidos-body").addEventListener("click", e => { const view = e.target.closest(".comercial-ver-pedido"), cancel = e.target.closest(".comercial-cancelar-pedido"); if (view) showOrder(view.dataset.id); if (cancel) cancelOrder(cancel.dataset.id, cancel); });
                document.getElementById("pedidos-anterior").addEventListener("click", () => { if (ordersPage > 1) { ordersPage--; loadOrders(); } }); document.getElementById("pedidos-siguiente").addEventListener("click", () => { if (ordersPage * 20 < ordersTotal) { ordersPage++; loadOrders(); } });
                await Promise.all([loadOrderCatalogs(), loadOrders()]);
            }
            if (screen === "return") {
                const input = document.getElementById("devolucion-venta"), button = document.getElementById("devolucion-buscar"); input.disabled = button.disabled = false;
                button.addEventListener("click", findSales); input.addEventListener("keydown", e => { if (e.key === "Enter") findSales(); }); document.getElementById("devolucion-resultados").addEventListener("click", e => { const target = e.target.closest(".comercial-venta"); if (target) showSale(target.dataset.id); });
                await loadReturnCatalogs();
            }
        } catch (error) { setRuntime(false, error.message); }
    }
    init();
})();
