(function (window, document, $) {
    "use strict";

    if (!document.querySelector("[data-curvas-analisis-page]")) return;

    const state = { page: 1, pageSize: 25, total: 0, duration: 0, searchTimer: null, loading: false };
    const columns = [
        { key: "sucursal", title: "Sucursal" },
        { key: "codigo", title: "Código" },
        { key: "producto", title: "Producto" },
        { key: "variante", title: "Variante", render: valueOrBase },
        { key: "marca", title: "Marca", render: valueOrDash },
        { key: "categoria", title: "Categoría", render: valueOrDash },
        { key: "curva", title: "Curva aplicada", render: valueOrDash },
        { key: "objetivo", title: "Objetivo", render: formatNumber, className: "curvas-analisis-number" },
        { key: "existencia", title: "Existencia", render: formatNumber, className: "curvas-analisis-number" },
        { key: "transito", title: "Tránsito", render: formatNumber, className: "curvas-analisis-number" },
        { key: "cobertura", title: "Cobertura", render: formatNumber, className: "curvas-analisis-number" },
        { key: "hueco", title: "Hueco", render: formatNumber, className: "curvas-analisis-number" },
        { key: "copete", title: "Copete", render: formatNumber, className: "curvas-analisis-number" },
        { key: "estado", title: "Estado", render: renderStatus },
        { key: "acciones", title: "Acciones", sortable: false, exportable: false, render: function (_value, row) { return "<button type='button' class='checkapp-btn checkapp-btn-secondary' data-analisis-detail data-row='" + escapeHtml(encodeURIComponent(JSON.stringify(row))) + "'>Ver detalle</button>"; } }
    ];

    document.addEventListener("DOMContentLoaded", function () {
        $("#trAnalisisCurvasHead").html(columns.map(function (column) { return "<th>" + escapeHtml(column.title) + "</th>"; }).join(""));
        bindEvents();
        Promise.all([loadFilter("Sucursales", "#cbAnalisisSucursal", null), loadFilter("Marcas", "#cbAnalisisMarca", "Todas las marcas"), loadFilter("Categorias", "#cbAnalisisCategoria", "Todas las categorías")])
            .then(initGrid)
            .catch(showError);
    });

    function initGrid() {
        return CheckAppUI.createDynamicGrid({
            id: "curvas-analisis-grid",
            hostSelector: "#gridAnalisisCurvasHost",
            tableSelector: "#grAnalisisCurvas",
            paging: false,
            ordering: false,
            columns: columns,
            loadData: loadAnalysis,
            mobileCardTitleKey: "producto",
            mobileCardMeta: function (row) { return renderStatus(read(row, "estado", "Estado")); },
            mobileCardTemplate: renderMobileCard,
            emptyText: "No hay identidades para los filtros seleccionados.",
            onLoaded: updatePager,
            onError: function () { state.total = 0; updatePager(); }
        });
    }

    function bindEvents() {
        $("#btAnalizarCurvas").on("click", applyFilters);
        $("#txAnalisisEstado").on("click", "[data-analisis-retry]", function () { reload(true); });
        $("#cbAnalisisSucursal, #cbAnalisisMarca, #cbAnalisisCategoria, #cbAnalisisEstado, #cbAnalisisVista").on("change", applyFilters);
        $("#gridAnalisisCurvasHost").on("click", "[data-analisis-detail]", showDetail);
        $("#txAnalisisProducto").on("input", function () {
            window.clearTimeout(state.searchTimer);
            state.searchTimer = window.setTimeout(applyFilters, 350);
        });
        $("#btAnalisisPrev").on("click", function () { if (state.page > 1) { state.page -= 1; reload(); } });
        $("#btAnalisisNext").on("click", function () {
            if (state.page < pageCount()) { state.page += 1; reload(); }
        });
        $("#txAnalisisPageSize").on("click", "[data-server-page-size]", function () {
            const size = Number($(this).data("server-page-size"));
            if ([25, 50, 100].indexOf(size) < 0 || size === state.pageSize) return;
            state.pageSize = size;
            state.page = 1;
            reload();
        });
    }

    function applyFilters() {
        state.page = 1;
        reload();
    }

    function reload(restoreFocus) {
        const operation = CheckAppUI.reloadGrid("curvas-analisis-grid");
        if (operation && typeof operation.finally === "function" && restoreFocus) {
            operation.finally(function () { $("#btAnalizarCurvas").trigger("focus"); });
        }
        return operation;
    }

    function loadFilter(action, selector, placeholder) {
        return fetchJson("/Activos/Curvas/HuecosCopetes/" + action, { cache: "no-store" }).then(function (rows) {
            const options = placeholder ? ["<option value=''>" + escapeHtml(placeholder) + "</option>"] : [];
            (rows || []).forEach(function (row) {
                options.push("<option value='" + escapeHtml(read(row, "id", "Id")) + "'>" + escapeHtml(read(row, "nombre", "Nombre")) + "</option>");
            });
            $(selector).html(options.join(""));
        });
    }

    function loadAnalysis() {
        setLoading(true);
        $("#txAnalisisEstado").text("Cargando análisis de curvas.");
        return fetchJson("/Activos/Curvas/HuecosCopetes/Analizar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                idsSucursales: $("#cbAnalisisSucursal").val() || [],
                idMarca: $("#cbAnalisisMarca").val() || null,
                idCategoria: $("#cbAnalisisCategoria").val() || null,
                producto: $("#txAnalisisProducto").val().trim(),
                estado: $("#cbAnalisisEstado").val() || "TODOS",
                consolidado: $("#cbAnalisisVista").val() === "CONSOLIDADO",
                pagina: state.page,
                tamanoPagina: state.pageSize
            })
        }).then(function (response) {
            state.total = Number(read(response, "totalRegistros", "TotalRegistros") || 0);
            state.duration = Number(read(response, "duracionMilisegundos", "DuracionMilisegundos") || 0);
            $("#txAnalisisEstado").text(state.total + (state.total === 1 ? " resultado cargado." : " resultados cargados."));
            return read(response, "items", "Items") || [];
        }).catch(function (error) {
            $("#txAnalisisEstado").html("<div class='alert alert-danger mb-0'>No fue posible cargar el análisis. <button type='button' class='checkapp-btn checkapp-btn-secondary ms-2' data-analisis-retry>Reintentar</button></div>");
            throw error;
        }).finally(function () { setLoading(false); });
    }

    function updatePager() {
        const pages = pageCount();
        const start = state.total ? ((state.page - 1) * state.pageSize) + 1 : 0;
        const end = Math.min(state.page * state.pageSize, state.total);
        $("#txAnalisisCount").text(state.total + (state.total === 1 ? " registro" : " registros"));
        $("#txAnalisisRange").text(state.total ? ("Mostrando " + start + "-" + end + " de " + state.total) : "Sin resultados");
        $("#txAnalisisPage").text(state.total ? ("Página " + state.page + " de " + pages) : "Página 0 de 0");
        $("#txAnalisisTiempo").text("Consulta read-only completada en " + state.duration + " ms. Unidad base.");
        $("#btAnalisisPrev").prop("disabled", !state.total || state.page <= 1);
        $("#btAnalisisNext").prop("disabled", !state.total || state.page >= pages);
        $("[data-server-page-size]").each(function () {
            const isActive = Number($(this).data("server-page-size")) === state.pageSize;
            $(this).toggleClass("is-active", isActive).attr("aria-pressed", isActive ? "true" : "false");
        });
    }

    function setLoading(isLoading) {
        state.loading = isLoading;
        $("#gridAnalisisCurvasHost").attr("aria-busy", isLoading ? "true" : "false");
        $("#btAnalizarCurvas").prop("disabled", isLoading);
    }

    function pageCount() { return Math.max(1, Math.ceil(state.total / state.pageSize)); }

    function renderStatus(value) {
        const status = String(value || "SIN_CURVA").toUpperCase();
        const map = {
            HUECO: ["ca-badge-danger", "Hueco"],
            COPETE: ["ca-badge-warning", "Copete"],
            EN_OBJETIVO: ["ca-badge-success", "En objetivo"],
            SIN_CURVA: ["ca-badge-muted", "Sin curva"]
        };
        const item = map[status] || map.SIN_CURVA;
        return "<span class='ca-badge " + item[0] + "'>" + item[1] + "</span>";
    }

    function renderMobileCard(row) {
        return [
            "<div class='ca-grid-card-row'><span class='ca-grid-card-label'>Sucursal</span><span class='ca-grid-card-value'>", escapeHtml(read(row, "sucursal", "Sucursal")), "</span></div>",
            "<div class='ca-grid-card-row'><span class='ca-grid-card-label'>Código · Variante</span><span class='ca-grid-card-value'>", escapeHtml(read(row, "codigo", "Codigo") || "—"), " · ", escapeHtml(read(row, "variante", "Variante") || "Base"), "</span></div>",
            "<div class='curvas-analisis-mobile-metrics'>",
            mobileMetric("Objetivo", read(row, "objetivo", "Objetivo")),
            mobileMetric("Existencia", read(row, "existencia", "Existencia")),
            mobileMetric("Tránsito", read(row, "transito", "Transito")),
            mobileMetric(Number(read(row, "hueco", "Hueco")) > 0 ? "Hueco" : "Copete", Number(read(row, "hueco", "Hueco")) > 0 ? read(row, "hueco", "Hueco") : read(row, "copete", "Copete")),
            "</div>",
            "<div class='ca-grid-card-row'><span class='ca-grid-card-label'>Curva aplicada</span><span class='ca-grid-card-value'>", escapeHtml(read(row, "curva", "Curva") || "—"), "</span></div>"
        ].join("");
    }

    function showDetail(event) {
        let row;
        try { row = JSON.parse(decodeURIComponent($(event.currentTarget).attr("data-row"))); } catch (_) { return; }
        const estado = String(read(row, "estado", "Estado") || "SIN_CURVA").toUpperCase();
        $("#txAnalisisDetalleTitulo").text((read(row, "producto", "Producto") || "Producto") + " · " + (read(row, "sucursal", "Sucursal") || "Sucursal"));
        const fields = [["Código", read(row,"codigo","Codigo")], ["Variante", read(row,"variante","Variante") || "Base"], ["Marca", read(row,"marca","Marca") || "—"], ["Categoría", read(row,"categoria","Categoria") || "—"], ["Curva", read(row,"curva","Curva") || "—"], ["Objetivo", formatNumber(read(row,"objetivo","Objetivo"))], ["Existencia", formatNumber(read(row,"existencia","Existencia"))], ["Tránsito", formatNumber(read(row,"transito","Transito"))], ["Cobertura", formatNumber(read(row,"cobertura","Cobertura"))], ["Hueco", formatNumber(read(row,"hueco","Hueco"))], ["Copete", formatNumber(read(row,"copete","Copete"))]];
        $("#txAnalisisDetalleCuerpo").html("<dl class='row'>" + fields.map(function (item) { return "<dt class='col-sm-4'>" + escapeHtml(item[0]) + "</dt><dd class='col-sm-8'>" + escapeHtml(item[1]) + "</dd>"; }).join("") + "</dl><p class='text-muted mb-0'>Detalle informativo; no modifica inventario, curva ni órdenes.</p>");
        const href = "/Activos/OrdenesCompra/Nueva?idSucursal=" + encodeURIComponent(read(row,"idSucursal","IdSucursal")) + "&idProductoServicio=" + encodeURIComponent(read(row,"idProductoServicio","IdProductoServicio")) + (read(row,"idVariante","IdVariante") ? "&idVariante=" + encodeURIComponent(read(row,"idVariante","IdVariante")) : "");
        const branchId = String(read(row,"idSucursal","IdSucursal") || "");
        $("#lnPrepararOc").toggle(estado === "HUECO" && branchId !== "00000000-0000-0000-0000-000000000000").attr("href", href);
        const modal = window.bootstrap && window.bootstrap.Modal ? window.bootstrap.Modal.getOrCreateInstance(document.getElementById("modalAnalisisDetalle")) : null;
        if (modal) modal.show();
        else if ($.fn.modal) $("#modalAnalisisDetalle").modal("show");
    }

    function mobileMetric(label, value) {
        return "<div class='curvas-analisis-mobile-metric'><span>" + escapeHtml(label) + "</span><strong>" + formatNumber(value) + "</strong></div>";
    }

    function formatNumber(value) {
        const number = Number(value || 0);
        return Number.isFinite(number) ? number.toLocaleString("es-MX", { maximumFractionDigits: 2 }) : "0";
    }

    function valueOrBase(value) { return escapeHtml(value || "Base"); }
    function valueOrDash(value) { return escapeHtml(value || "—"); }
    function read(object, camel, pascal) { return object && object[camel] != null ? object[camel] : (object ? object[pascal] : null); }
    function escapeHtml(value) { return CheckAppUI.escapeHtml(value == null ? "" : value); }

    function fetchJson(url, options) {
        return window.fetch(url, options || {}).then(function (response) {
            return response.text().then(function (text) {
                let data = {};
                try { data = text ? JSON.parse(text) : {}; } catch (_error) { data = {}; }
                if (!response.ok) throw new Error(read(data, "mensaje", "Mensaje") || "No fue posible completar la consulta.");
                return data;
            });
        });
    }

    function showError(error) {
        const message = error && error.message ? error.message : "No fue posible cargar el análisis.";
        if (window.Swal) Swal.fire({ icon: "error", title: "No fue posible consultar", text: message });
    }
})(window, document, window.jQuery);
