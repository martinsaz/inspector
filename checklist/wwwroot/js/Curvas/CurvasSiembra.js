(function (window, document, $) {
    "use strict";

    if (!document.querySelector("[data-curvas-siembra-page]")) return;

    const state = { details: [], saving: false, loadingDetails: false, canWrite: document.querySelector("[data-curvas-siembra-page]").dataset.canWrite === "true" };
    const columns = [
        { key: "sucursal", title: "Sucursal" },
        { key: "curva", title: "Curva" },
        { key: "producto", title: "Producto" },
        { key: "variante", title: "Variante" },
        { key: "cantidadBaseObjetivo", title: "Objetivo", render: formatDecimal },
        { key: "unidadBase", title: "Unidad base" },
        { key: "fechaVigenciaInicio", title: "Vigente desde", render: formatDate },
        {
            key: "acciones", title: "Acciones", sortable: false, hideable: false, exportable: false,
            render: function (_value, row) {
                if (!state.canWrite) return "—";
                return "<div class='ps-catalog-actions'><button type='button' class='is-danger' data-curvas-siembra-action='close' data-id='" + escapeHtml(read(row, "idSiembra", "IdSiembra")) + "' title='Quitar siembra' aria-label='Quitar siembra'><i class='fa fa-ban'></i></button></div>";
            }
        }
    ];

    document.addEventListener("DOMContentLoaded", function () {
        $("#trSiembrasHead").html(columns.map(function (column) { return "<th>" + escapeHtml(column.title) + "</th>"; }).join(""));
        initGrid();
        bindEvents();
        if (!state.canWrite) $("#txSiembraInfo").html("<div class='alert alert-info mb-0'>Puedes consultar las siembras, pero tu rol no tiene permiso de escritura.</div>");
        Promise.all([loadSelect("Sucursales", "#cbSiembraSucursal", null), loadSelect("CurvasActivas", "#cbSiembraCurva", "Selecciona una curva", curveLabel)])
            .then(function () { CheckAppUI.reloadGrid("curvas-siembra-grid"); })
            .catch(showError);
    });

    function initGrid() {
        CheckAppUI.createDynamicGrid({
            id: "curvas-siembra-grid",
            hostSelector: "#gridSiembrasHost",
            tableSelector: "#grSiembras",
            searchInputSelector: "#txBusquedaSiembras",
            exportButtonSelector: "#btExportarSiembras",
            resultCountSelector: "#txSiembrasCount",
            footerRangeSelector: "#txSiembrasRange",
            footerPageIndicatorSelector: "#txSiembrasPage",
            footerPrevButtonSelector: "#btSiembrasPrev",
            footerNextButtonSelector: "#btSiembrasNext",
            footerPageSizeSelector: "#txSiembrasPageSize",
            pageLength: 25,
            lengthMenu: [[25, 50], [25, 50]],
            order: [[0, "asc"], [2, "asc"]],
            exportSheetName: "SiembrasVigentes",
            exportFileName: function () { return "SiembrasVigentes.xlsx"; },
            loadData: function () {
                const selected = selectedBranches();
                const branch = selected.length === 1 ? selected[0] : "";
                $("#gridSiembrasHost").attr("aria-busy", "true");
                return fetchJson("/Proveeduria/Curvas/Siembra/Vigentes" + (branch ? "?idSucursal=" + encodeURIComponent(branch) : ""), { cache: "no-store" })
                    .finally(function () { $("#gridSiembrasHost").attr("aria-busy", "false"); });
            },
            columns: columns,
            emptyText: "No hay siembras vigentes para la selección."
        });
    }

    function bindEvents() {
        $("#cbSiembraCurva").on("change", function () { loadCurveDetails(false); });
        $("[name='siembraModo']").on("change", function () { renderProductOptions(); renderDetails(); });
        $("#cbSiembraProducto").on("change", renderDetails);
        $("#txSiembraEstado").on("click", "[data-siembra-retry]", function () { loadCurveDetails(true); });
        $("#txSiembrasPageSize").on("click", "[data-page-size]", function () {
            $("#txSiembrasPageSize [data-page-size]").attr("aria-pressed", "false");
            $(this).attr("aria-pressed", "true");
        });
        $("#cbSiembraSucursal").on("change", function () { CheckAppUI.reloadGrid("curvas-siembra-grid"); updateButton(); });
        $("#btSembrarCurva").on("click", confirmSeed);
        $("#gridSiembrasHost").on("click", "[data-curvas-siembra-action='close']", function () { confirmClose($(this).data("id")); });
    }

    function loadSelect(action, selector, placeholder, labelFactory) {
        return fetchJson("/Proveeduria/Curvas/Siembra/" + action, { cache: "no-store" }).then(function (rows) {
            const options = placeholder ? ["<option value=''>" + escapeHtml(placeholder) + "</option>"] : [];
            (rows || []).forEach(function (row) {
                options.push("<option value='" + escapeHtml(read(row, "id", "Id")) + "'>" + escapeHtml(labelFactory ? labelFactory(row) : read(row, "nombre", "Nombre")) + "</option>");
            });
            $(selector).html(options.join(""));
        });
    }

    function curveLabel(row) {
        return read(row, "nombre", "Nombre") + " · " + Number(read(row, "renglones", "Renglones") || 0) + " objetivos";
    }

    function loadCurveDetails(restoreFocus) {
        const id = $("#cbSiembraCurva").val();
        state.details = [];
        if (!id) { setDetailsBusy(false); $("#txSiembraEstado").empty(); renderDetails(); return Promise.resolve(); }
        setDetailsBusy(true);
        $("#txSiembraEstado").text("Cargando objetivos de la curva.");
        $("#tbSiembraObjetivos").html("<tr><td colspan='4'>Cargando objetivos…</td></tr>");
        updateButton();
        return fetchJson("/Proveeduria/Curvas/Siembra/DetalleCurva?idCurva=" + encodeURIComponent(id), { cache: "no-store" })
            .then(function (curve) {
                state.details = read(curve, "detalles", "Detalles") || [];
                $("#txSiembraCurvaNombre").text(read(curve, "nombre", "Nombre") || "Curva");
                renderProductOptions();
                renderDetails();
                $("#txSiembraEstado").text(state.details.length + (state.details.length === 1 ? " objetivo cargado." : " objetivos cargados."));
            }).catch(function (error) {
                state.details = [];
                $("#tbSiembraObjetivos").html("<tr><td colspan='4'>No fue posible cargar los objetivos.</td></tr>");
                $("#txSiembraEstado").html("<div class='alert alert-danger mb-0'>No fue posible cargar los objetivos. <button type='button' class='checkapp-btn checkapp-btn-secondary ms-2' data-siembra-retry>Reintentar</button></div>");
                updateButton();
                showError(error);
            }).finally(function () {
                setDetailsBusy(false);
                if (restoreFocus) $("#cbSiembraCurva").trigger("focus");
            });
    }

    function renderDetails() {
        const details = selectedDetails();
        if (!details.length) {
            $("#txSiembraCurvaNombre").text("Selecciona una curva");
            $("#txSiembraResumen").text("0 objetivos");
            $("#tbSiembraObjetivos").html("<tr><td colspan='4'>Selecciona una curva y un producto válido para consultar sus objetivos.</td></tr>");
            updateButton();
            return;
        }
        const total = details.reduce(function (sum, row) { return sum + Number(read(row, "cantidadBaseObjetivo", "CantidadBaseObjetivo") || 0); }, 0);
        $("#txSiembraResumen").text(details.length + " objetivos · " + formatDecimal(total) + " unidades");
        $("#tbSiembraObjetivos").html(details.map(function (row) {
            return "<tr><td>" + escapeHtml(read(row, "producto", "Producto")) + "</td><td>" + escapeHtml(read(row, "variante", "Variante") || "Base") + "</td><td>" + escapeHtml(read(row, "unidadBase", "UnidadBase")) + "</td><td>" + formatDecimal(read(row, "cantidadBaseObjetivo", "CantidadBaseObjetivo")) + "</td></tr>";
        }).join(""));
        updateButton();
    }

    function confirmSeed() {
        const branches = selectedBranches();
        const details = selectedDetails();
        if (state.saving || !branches.length || !$("#cbSiembraCurva").val() || !details.length) return;
        const branchNames = $("#cbSiembraSucursal option:selected").map(function () { return $(this).text(); }).get();
        const curve = $("#cbSiembraCurva option:selected").text().split(" · ")[0];
        const scope = selectedMode() === "INDIVIDUAL" ? "el producto seleccionado" : "todos los productos de la curva";
        Swal.fire({ icon: "question", title: "¿Confirmar la siembra?", text: curve + " quedará vigente en " + branches.length + (branches.length === 1 ? " sucursal" : " sucursales") + " (" + branchNames.join(", ") + ") para " + scope + ". La operación es atómica.", showCancelButton: true, confirmButtonText: "Confirmar siembra", cancelButtonText: "Cancelar" })
            .then(function (result) { if (result.isConfirmed) seed(); });
    }

    function seed() {
        state.saving = true;
        updateButton();
        fetchJson("/Proveeduria/Curvas/Siembra/Sembrar", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idsSucursales: selectedBranches(), idCurva: $("#cbSiembraCurva").val(), modo: selectedMode(), idProductoServicio: selectedMode() === "INDIVIDUAL" ? $("#cbSiembraProducto").val() : null })
        }).then(function (data) {
            const branches = Number(read(data, "sucursalesAplicadas", "SucursalesAplicadas") || 0);
            const seeds = Number(read(data, "siembrasAplicadas", "SiembrasAplicadas") || 0);
            Swal.fire({ icon: "success", title: "Siembra actualizada", text: branches + " sucursal(es) y " + seeds + " objetivo(s) aplicados.", timer: 2200, showConfirmButton: false });
            CheckAppUI.reloadGrid("curvas-siembra-grid");
        }).catch(showError).finally(function () { state.saving = false; updateButton(); });
    }

    function confirmClose(id) {
        if (!state.canWrite || state.saving || !id) return;
        Swal.fire({
            icon: "warning",
            title: "¿Quitar siembra?",
            text: "La siembra dejará de estar vigente, conservando su histórico.",
            showCancelButton: true,
            confirmButtonText: "Quitar siembra",
            cancelButtonText: "Cancelar"
        }).then(function (result) { if (result.isConfirmed) closeSeed(id); });
    }

    function closeSeed(id) {
        state.saving = true;
        updateButton();
        fetchJson("/Proveeduria/Curvas/Siembra/Cerrar", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idSiembra: id })
        }).then(function (data) {
            Swal.fire({ icon: read(data, "cerrada", "Cerrada") ? "success" : "info", title: read(data, "cerrada", "Cerrada") ? "Siembra retirada" : "Sin cambios", text: read(data, "mensaje", "Mensaje") || "La acción fue completada.", timer: 2200, showConfirmButton: false });
            CheckAppUI.reloadGrid("curvas-siembra-grid");
        }).catch(showError).finally(function () { state.saving = false; updateButton(); });
    }

    function setDetailsBusy(isBusy) { state.loadingDetails = isBusy; $("#siembraObjetivosPanel").attr("aria-busy", isBusy ? "true" : "false"); }
    function selectedMode() { return String($("[name='siembraModo']:checked").val() || "GLOBAL").toUpperCase(); }
    function selectedDetails() { const product = $("#cbSiembraProducto").val(); return selectedMode() === "INDIVIDUAL" ? state.details.filter(function (row) { return String(read(row, "idProductoServicio", "IdProductoServicio")) === String(product || ""); }) : state.details.slice(); }
    function renderProductOptions() {
        const current = $("#cbSiembraProducto").val();
        const products = [];
        state.details.forEach(function (row) { const id = read(row, "idProductoServicio", "IdProductoServicio"); if (id && !products.some(function (item) { return String(item.id) === String(id); })) products.push({ id: id, label: read(row, "producto", "Producto") || "Producto" }); });
        const individual = selectedMode() === "INDIVIDUAL";
        $("#cbSiembraProducto").html(["<option value=''>Selecciona un producto</option>"].concat(products.map(function (item) { return "<option value='" + escapeHtml(item.id) + "'>" + escapeHtml(item.label) + "</option>"; })).join("")).prop("disabled", !individual);
        if (individual && products.some(function (item) { return String(item.id) === String(current); })) $("#cbSiembraProducto").val(current);
    }
    function selectedBranches() { return $("#cbSiembraSucursal").val() || []; }
    function updateButton() { $("#btSembrarCurva").prop("disabled", !state.canWrite || state.saving || state.loadingDetails || !selectedBranches().length || !$("#cbSiembraCurva").val() || !selectedDetails().length); }
    function fetchJson(url, options) { return fetch(url, options || {}).then(async function (response) { const text = await response.text(); let data = {}; try { data = text ? JSON.parse(text) : {}; } catch (_) { throw new Error("La respuesta del servidor no pudo interpretarse."); } if (!response.ok) throw new Error(read(data, "mensaje", "Mensaje") || "No fue posible completar la operación."); return data; }); }
    function showError(error) { Swal.fire({ icon: "error", title: "No se pudo completar", text: error && error.message ? error.message : String(error || "Intenta nuevamente.") }); }
    function read(object, camel, pascal) { return object && object[camel] !== undefined ? object[camel] : object ? object[pascal] : null; }
    function formatDecimal(value) { return Number(value || 0).toLocaleString("es-MX", { minimumFractionDigits: 0, maximumFractionDigits: 4 }); }
    function formatDate(value) { if (!value) return "—"; const date = new Date(value); return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString("es-MX"); }
    function escapeHtml(value) { return String(value == null ? "" : value).replace(/[&<>'"]/g, function (char) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]; }); }
})(window, document, window.jQuery);
