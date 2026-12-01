(function () {
  'use strict';
  const root = document.querySelector('[data-commercial-config]');
  if (!root) return;
  const mode = root.dataset.commercialConfig;
  const canWrite = root.dataset.canWrite === 'true';
  const ui = window.CheckAppUI;
  const get = id => document.getElementById(id);
  const request = async (url, options) => {
    const response = await fetch(url, Object.assign({ headers: { Accept: 'application/json' } }, options || {}));
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.code || 'No fue posible completar la operación.');
    return body;
  };
  const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  const showStatus = (id, message, error) => { const node = get(id); node.textContent = message; node.classList.toggle('text-danger', !!error); };
  const fetchAll = async url => {
    const items=[];let page=1,total=0;
    do{const separator=url.includes('?')?'&':'?';const data=await request(`${url}${separator}page=${page}&pageSize=50`);items.push(...(data.items||[]));total=Number(data.total||0);page+=1;}while(items.length<total&&page<=200);
    return items;
  };

  async function loadBranches(selectOnly) {
    const data = await request('/Ventas/ConfiguracionSucursales?search=&page=1&pageSize=50');
    if (selectOnly) {
      data.items.forEach(item => get('fp-branch').insertAdjacentHTML('beforeend', `<option value="${escapeHtml(item.idSucursal)}">${escapeHtml(item.sucursal)}</option>`));
      return;
    }
    return data.items;
  }
  if (mode === 'branches') {
    if(!ui){showStatus('pv-status','DynamicGrid no está disponible.',true);return;}
    const refresh = () => ui.reloadGrid('commercial-pv-grid',false).catch(error => showStatus('pv-status', error.message, true));
    ui.createDynamicGrid({id:'commercial-pv-grid',hostSelector:'#gridPvHost',tableSelector:'#grPv',searchInputSelector:'#pv-search',resultCountSelector:'#pv-count',footerPageIndicatorSelector:'#pv-page',footerPrevButtonSelector:'#pv-prev',footerNextButtonSelector:'#pv-next',pageLength:20,emptyText:'No hay sucursales para mostrar.',mobileCardTitleKey:'sucursal',loadData:()=>fetchAll('/Ventas/ConfiguracionSucursales?search='),columns:[
      {key:'sucursal',title:'Sucursal'},
      {key:'diasParaDevolver',title:'Días para devolver',sortable:false,render:(value,item)=>`<input class="form-control form-control-sm pv-days" data-id="${escapeHtml(item.idSucursal)}" type="number" min="0" step="1" value="${value==null?'':escapeHtml(value)}" placeholder="Sin configurar" ${canWrite?'':'disabled'}>`},
      {key:'actualizadoEn',title:'Última actualización',type:'date',render:value=>value?new Date(value).toLocaleString('es-MX'):'Sin cambios'},
      {key:'accion',title:'Acción',sortable:false,hideable:false,exportable:false,render:(_value,item)=>canWrite?`<button class="checkapp-btn checkapp-btn-primary pv-save" data-id="${escapeHtml(item.idSucursal)}" type="button">Guardar</button>`:'<span class="text-muted">Sólo lectura</span>'}
    ],onLoaded:()=>showStatus('pv-status','Configuración cargada.',false),onError:error=>showStatus('pv-status',error.message,true)}).catch(error=>showStatus('pv-status',error.message,true));
    get('pv-refresh').addEventListener('click',()=>get('pv-search').dispatchEvent(new Event('input')));
    get('pv-rows').addEventListener('click', async event => {
      const button = event.target.closest('.pv-save'); if (!button) return;
      const input = document.querySelector(`.pv-days[data-id="${CSS.escape(button.dataset.id)}"]`); const raw = input.value.trim();
      try {
        button.disabled = true;
        await request('/Ventas/ConfigurarPoliticaDevolucion', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ idSucursal: button.dataset.id, diasParaDevolver: raw === '' ? null : Number(raw) }) });
        await refresh();
      } catch (error) { showStatus('pv-status', error.message, true); } finally { button.disabled = false; }
    });

    const cash = { items: [] };
    const cashBranch = () => get('cash-branch').value;
    const loadCash = async () => {
      if (!cashBranch()) { cash.items = []; showStatus('cash-status', 'Selecciona una sucursal.', false); return []; }
      cash.items = await fetchAll(`/Ventas/ConfiguracionCajas?idSucursal=${encodeURIComponent(cashBranch())}&search=`);
      return cash.items;
    };
    const editCash = item => {
      if (!cashBranch()) { showStatus('cash-status', 'Selecciona una sucursal.', true); return; }
      get('cash-form').classList.remove('d-none'); get('cash-id').value = item ? item.id : ''; get('cash-code').value = item ? item.codigo : ''; get('cash-name').value = item ? item.nombre : ''; get('cash-active').checked = !item || item.activo; get('cash-code').focus();
    };
    fetchAll('/Ventas/ConfiguracionSucursales?search=').then(items => items.forEach(item => get('cash-branch').insertAdjacentHTML('beforeend', `<option value="${escapeHtml(item.idSucursal)}">${escapeHtml(item.sucursal)}</option>`))).catch(error => showStatus('cash-status',error.message,true));
    ui.createDynamicGrid({id:'commercial-cash-grid',hostSelector:'#gridCashHost',tableSelector:'#grCash',searchInputSelector:'#cash-search',resultCountSelector:'#cash-count',footerPageIndicatorSelector:'#cash-page',footerPrevButtonSelector:'#cash-prev',footerNextButtonSelector:'#cash-next',pageLength:20,emptyText:'Selecciona una sucursal o no hay cajas.',mobileCardTitleKey:'nombre',loadData:loadCash,columns:[
      {key:'codigo',title:'Código'},{key:'nombre',title:'Nombre'},
      {key:'activo',title:'Estado',render:value=>value?'<span class="badge badge-light-success">Activa</span>':'<span class="badge badge-light">Inactiva</span>'},
      {key:'fechaActualizacion',title:'Actualización',type:'date',render:value=>value?new Date(value).toLocaleString('es-MX'):'—'},
      {key:'accion',title:'Acción',sortable:false,hideable:false,exportable:false,render:(_value,item)=>canWrite?`<button class="checkapp-btn checkapp-btn-ghost cash-edit" data-id="${escapeHtml(item.id)}" type="button">Editar</button>`:'<span class="text-muted">Sólo lectura</span>'}
    ],onLoaded:()=>showStatus('cash-status',cashBranch()?'Catálogo de cajas cargado.':'Selecciona una sucursal.',false),onError:error=>showStatus('cash-status',error.message,true)}).catch(error=>showStatus('cash-status',error.message,true));
    get('cash-branch').addEventListener('change',()=>{get('cash-form').classList.add('d-none');ui.reloadGrid('commercial-cash-grid',false);});
    get('cash-refresh').addEventListener('click',()=>get('cash-search').dispatchEvent(new Event('input')));
    get('cash-new').addEventListener('click',()=>editCash(null));
    get('cash-close').addEventListener('click',()=>get('cash-form').classList.add('d-none'));
    get('cash-rows').addEventListener('click',event=>{const button=event.target.closest('.cash-edit');if(button)editCash(cash.items.find(item=>item.id===button.dataset.id));});
    get('cash-form').addEventListener('submit',async event=>{
      event.preventDefault();if(!cashBranch())return;
      const payload={id:get('cash-id').value||null,idSucursal:cashBranch(),codigo:get('cash-code').value,nombre:get('cash-name').value,activo:get('cash-active').checked};
      try{await request('/Ventas/GuardarCaja',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});get('cash-form').classList.add('d-none');await ui.reloadGrid('commercial-cash-grid',false);}
      catch(error){showStatus('cash-status',error.message,true);}
    });

    const reasons = { items: [] };
    const loadReasons = async () => {
      reasons.items = await fetchAll('/Ventas/ConfiguracionMotivosDevolucion?search=');
      return reasons.items;
    };
    const editReason = item => {
      get('reason-form').classList.remove('d-none'); get('reason-id').value = item ? item.id : ''; get('reason-code').value = item ? item.codigo : ''; get('reason-name').value = item ? item.nombre : ''; get('reason-defect').checked = !!(item && item.tipoDefecto); get('reason-active').checked = !item || item.activo; get('reason-code').focus();
    };
    ui.createDynamicGrid({id:'commercial-reason-grid',hostSelector:'#gridReasonHost',tableSelector:'#grReason',searchInputSelector:'#reason-search',resultCountSelector:'#reason-count',footerPageIndicatorSelector:'#reason-page',footerPrevButtonSelector:'#reason-prev',footerNextButtonSelector:'#reason-next',pageLength:20,emptyText:'No hay motivos de devolución.',mobileCardTitleKey:'nombre',loadData:loadReasons,columns:[
      {key:'codigo',title:'Código'},{key:'nombre',title:'Nombre'},
      {key:'tipoDefecto',title:'Tipo',render:value=>value?'Defecto':'Cambio'},
      {key:'activo',title:'Estado',render:value=>value?'<span class="badge badge-light-success">Activo</span>':'<span class="badge badge-light">Inactivo</span>'},
      {key:'fechaActualizacion',title:'Actualización',type:'date',render:value=>value?new Date(value).toLocaleString('es-MX'):'—'},
      {key:'accion',title:'Acción',sortable:false,hideable:false,exportable:false,render:(_value,item)=>canWrite?`<button class="checkapp-btn checkapp-btn-ghost reason-edit" data-id="${escapeHtml(item.id)}" type="button">Editar</button>`:'<span class="text-muted">Sólo lectura</span>'}
    ],onLoaded:()=>showStatus('reason-status','Catálogo de motivos cargado.',false),onError:error=>showStatus('reason-status',error.message,true)}).catch(error=>showStatus('reason-status',error.message,true));
    get('reason-refresh').addEventListener('click',()=>get('reason-search').dispatchEvent(new Event('input')));
    get('reason-new').addEventListener('click',()=>editReason(null));
    get('reason-close').addEventListener('click',()=>get('reason-form').classList.add('d-none'));
    get('reason-rows').addEventListener('click',event=>{const button=event.target.closest('.reason-edit');if(button)editReason(reasons.items.find(item=>item.id===button.dataset.id));});
    get('reason-form').addEventListener('submit',async event=>{
      event.preventDefault();const payload={id:get('reason-id').value||null,codigo:get('reason-code').value,nombre:get('reason-name').value,tipoDefecto:get('reason-defect').checked,activo:get('reason-active').checked};
      try{await request('/Ventas/GuardarMotivoDevolucion',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)});get('reason-form').classList.add('d-none');await ui.reloadGrid('commercial-reason-grid',false);}
      catch(error){showStatus('reason-status',error.message,true);}
    });
    return;
  }

  const payments = { items: [] };
  const branch = () => get('fp-branch').value;
  async function loadPayments() {
    if (!branch()) { showStatus('fp-status', 'Selecciona una sucursal.', false); return; }
    payments.items = await fetchAll(`/Ventas/ConfiguracionFormasPago?idSucursal=${encodeURIComponent(branch())}&search=`);
    return payments.items;
  }
  function edit(item) {
    get('fp-editor').classList.remove('d-none'); get('fp-id').value = item ? item.id : ''; get('fp-key').value = item ? item.clave : ''; get('fp-name').value = item ? item.nombre : ''; get('fp-family').value = item ? item.familia : '';
    get('fp-reference').checked = !!(item && item.requiereReferencia); get('fp-change').checked = !!(item && item.permiteCambio); get('fp-active').checked = !item || item.activo; get('fp-available').checked = !!(item && item.disponibleSucursal); get('fp-fiscal-key').value = item && item.claveFiscal || ''; get('fp-fiscal-method').value = item && item.metodoFiscal || '';
    const unavailable = !!(item && item.capacidad && !item.capacidad.disponible); get('fp-available').disabled = unavailable; get('fp-capability').textContent = unavailable ? 'Esta familia no puede habilitarse hasta contar con su integración transaccional.' : ''; get('fp-key').focus();
  }
  if(!ui){showStatus('fp-status','DynamicGrid no está disponible.',true);return;}
  loadBranches(true).catch(error => showStatus('fp-status', error.message, true));
  ui.createDynamicGrid({id:'commercial-payment-grid',hostSelector:'#gridFpHost',tableSelector:'#grFp',searchInputSelector:'#fp-search',resultCountSelector:'#fp-count',footerPageIndicatorSelector:'#fp-page',footerPrevButtonSelector:'#fp-prev',footerNextButtonSelector:'#fp-next',pageLength:20,emptyText:'Selecciona una sucursal o no hay formas de pago.',mobileCardTitleKey:'nombre',loadData:loadPayments,columns:[
    {key:'clave',title:'Clave'},{key:'nombre',title:'Nombre'},
    {key:'familiaNombre',title:'Familia',render:(value,item)=>`${escapeHtml(value)}${item.capacidad&&!item.capacidad.disponible?'<br><small class="text-muted">Sin integración operativa</small>':''}`},
    {key:'disponibleSucursal',title:'Sucursal',render:value=>value?'<span class="badge badge-light-success">Disponible</span>':'<span class="badge badge-light">No disponible</span>'},
    {key:'requiereReferencia',title:'Referencia',render:value=>value?'Sí':'No'},
    {key:'fiscal',title:'Fiscal',render:(_value,item)=>escapeHtml([item.claveFiscal,item.metodoFiscal].filter(Boolean).join(' · ')||'—')},
    {key:'accion',title:'Acción',sortable:false,hideable:false,exportable:false,render:(_value,item)=>canWrite?`<button class="checkapp-btn checkapp-btn-ghost fp-edit" data-id="${escapeHtml(item.id)}" type="button">Editar</button>`:''}
  ],onLoaded:()=>showStatus('fp-status',branch()?'Catálogo cargado.':'Selecciona una sucursal.',false),onError:error=>showStatus('fp-status',error.message,true)}).catch(error=>showStatus('fp-status',error.message,true));
  get('fp-branch').addEventListener('change', () => ui.reloadGrid('commercial-payment-grid',false));
  get('fp-refresh').addEventListener('click', () => get('fp-search').dispatchEvent(new Event('input')));
  get('fp-new')?.addEventListener('click', () => branch() ? edit(null) : showStatus('fp-status', 'Selecciona una sucursal.', true)); get('fp-close').addEventListener('click', () => get('fp-editor').classList.add('d-none'));
  get('fp-rows').addEventListener('click', event => { const button = event.target.closest('.fp-edit'); if (button) edit(payments.items.find(item => item.id === button.dataset.id)); });
  get('fp-family').addEventListener('change', () => { const advanced = [4, 5, 6, 9, 10].includes(Number(get('fp-family').value)); get('fp-available').checked = advanced ? false : get('fp-available').checked; get('fp-available').disabled = advanced; get('fp-capability').textContent = advanced ? 'Esta familia requiere una integración transaccional antes de habilitarse.' : ''; });
  get('fp-form').addEventListener('submit', async event => {
    event.preventDefault(); if (!branch()) return;
    const payload = { id: get('fp-id').value || null, clave: get('fp-key').value, nombre: get('fp-name').value, familia: Number(get('fp-family').value), requiereReferencia: get('fp-reference').checked, permiteCambio: get('fp-change').checked, activo: get('fp-active').checked, idSucursal: branch(), disponibleSucursal: get('fp-available').checked, claveFiscal: get('fp-fiscal-key').value || null, metodoFiscal: get('fp-fiscal-method').value || null };
    try { await request('/Ventas/GuardarFormaPago', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) }); get('fp-editor').classList.add('d-none'); await ui.reloadGrid('commercial-payment-grid',false); } catch (error) { showStatus('fp-status', error.message, true); }
  });
})();
