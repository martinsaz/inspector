
var componentes = function () {
    var s1 = function () {
        $('#cbRol').select2({
            minimumInputLength: 0,
            //width: 'resolve',
            allowClear: true,
            placeholder: '',
            ajax: {
                type: 'GET',
                quietMillis: 150,
                url: "/RolesPermisos/GetRoles",
                dataType: 'json',
                contentType: 'application/json; charset=utf-8',
                data: function (valores) {
                    if (!valores.term) { valores.term = ''; }
                    var queryParameters = {
                        searchTerm: valores.term,
                        idEmpresa: sessionStorage.getItem('idEmpresa'),
                        cadena: sessionStorage.getItem('cadenaBase64'),
                        empresa: sessionStorage.getItem('empresa'),
                        correo: sessionStorage.getItem('correo')

                    };
                    return queryParameters;
                },
                processResults: function (data, params) {
                    return {
                        results: data.d
                    };
                }
            }
        });
    };
    return {
        init: function () {
            s1();
        }
    };
}();
function Inicializa() {
    $.ajax({
        type: 'GET',
        async: true,
        contentType: 'application/json; charset=utf-8',
        url: '/RolesPermisos/Inicializa',
        data: {
            idEmpresa: sessionStorage.getItem('idEmpresa'),
            cadena: sessionStorage.getItem('cadenaBase64'),
            empresa: sessionStorage.getItem('empresa'),
            correo: sessionStorage.getItem('correo')
        },
        dataType: 'json',
        success: function (data) {
            if (data.perm != 1) {
                $('#btNuevoRol').hide();
                $('#btGuardaRol').hide();

            }
        },
        error: function (xhr, textStatus, error) {
            alert('[Inicializa] status: ' + xhr.status + ', responseText: ' + xhr.responseText + ', textStatus: ' + textStatus + ', error: ' + error);
        }
    });
}
jQuery(document).ready(function () {
    ilumina('m04000000', 'm04002000');
    PintaRuta('m04002000');
    componentes.init();
    Inicializa()
    refrescaAreasAjustes();

    $('#cbRol').change(function () {
        deshabilita();
        if ($('#cbRol').val()) {
            $('#valorId').val($('#cbRol').val());

            $.ajax({
                type: 'GET',
                async: true,
                contentType: 'application/json; charset=utf-8',
                url: '/RolesPermisos/GetRol',
                data: {
                    cua: $('#cbRol').val(),
                    idEmpresa: sessionStorage.getItem('idEmpresa'),
                    cadena: sessionStorage.getItem('cadenaBase64'),
                    empresa: sessionStorage.getItem('empresa'),
                    correo: sessionStorage.getItem('correo')
                },
                dataType: 'json',
                success: function (data) {
                    data.result.forEach(function (item) {
                        $(item.nombre).prop('checked', (item.valor === 'true'));
                    });
                    refrescaAreasAjustes();
                    aplicaProteccionRol();
                },
                error: function (xhr, textStatus, error) {
                    alert('[GetRol] status: ' + xhr.status + ', responseText: ' + xhr.responseText + ', textStatus: ' + textStatus + ', error: ' + error);
                }
            });
        }
    });
    $('#btNuevoRol').click(function () {
        $('#txNombre').val('');
        $('#mdRol').modal('show');
    });
    $('#btGuardaRol').click(function () {
        if ($('#txNombre').val()) {

            $.ajax({
                type: 'GET',
                async: true,
                contentType: 'application/json; charset=utf-8',
                url: '/RolesPermisos/GuardaRol',
                data: {
                    nom: $('#txNombre').val(),
                    idEmpresa: sessionStorage.getItem('idEmpresa'),
                    cadena: sessionStorage.getItem('cadenaBase64'),
                    empresa: sessionStorage.getItem('empresa'),
                    correo: sessionStorage.getItem('correo')

                },
                dataType: 'json',
                success: function (data) {
                    if (data.d == "Registro insertado correctamente" || data.d == "Registro actualizado correctamente") {
                        swal.fire({
                            text: 'Se ha guardado el registro',
                            icon: "success",
                            buttonsStyling: false,
                            confirmButtonText: "Ok, entendido!",
                            customClass: {
                                confirmButton: "btn font-weight-bold btn-light-primary"
                            }
                        }).then(function () {
                            $('#mdRol').modal('hide');
                        });
                    } else {
                        swal.fire({
                            text: data.d,
                            icon: "error",
                            buttonsStyling: false,
                            confirmButtonText: "Ok, entendido!",
                            customClass: {
                                confirmButton: "btn font-weight-bold btn-light-primary"
                            }
                        });
                    }
                },
                error: function (xhr, textStatus, error) {
                    alert('[GuardaRol] status: ' + xhr.status + ', responseText: ' + xhr.responseText + ', textStatus: ' + textStatus + ', error: ' + error);
                }
            });
        } else {
            swal.fire({
                text: 'Debe especificar un nombre de rol',
                icon: "error",
                buttonsStyling: false,
                confirmButtonText: "Ok, entendido!",
                customClass: {
                    confirmButton: "btn font-weight-bold btn-light-primary"
                }
            });
        }
    });

    $('#swMenuListas').change(function () {
        if (this.checked) {
            $('#areaMenuListas').show();
        } else {
            $('#areaMenuListas').hide();
        }
    });

    $('#swMenuRecolecciones').change(function () {
        if (this.checked) {
            $('#areaMenuRecolecciones').show();
        } else {
            $('#areaMenuRecolecciones').hide();
        }
    });

    $('#swMenuReportes').change(function () {
        if (this.checked) {
            $('#areaMenuReportes').show();
        } else {
            $('#areaMenuReportes').hide();
        }
    });

    $('#swMenuAjustes').change(function () {
        if (this.checked) {
            $('#areaMenuAjustes').show();
        } else {
            $('#areaMenuAjustes').hide();
        }
    });

    $('#swMenuProveeduria').change(function () {
        if (this.checked) {
            $('#areaMenuProveeduria').show();
        } else {
            $('#areaMenuProveeduria').hide();
            $('#sw05001000A').prop('checked', false).trigger('change');
            $('#sw05001001A').prop('checked', false).trigger('change');
            $('#sw05001002A').prop('checked', false).trigger('change');
            $('#sw05001003A').prop('checked', false).trigger('change');
            $('#sw05001004A').prop('checked', false).trigger('change');
            $('#sw05001005A').prop('checked', false).trigger('change');
            $('#sw05001006A').prop('checked', false).trigger('change');
            $('#sw05001007A').prop('checked', false).trigger('change');
            $('#sw05001008A').prop('checked', false).trigger('change');
            $('#sw05001009A').prop('checked', false).trigger('change');
            $('#sw05001010A').prop('checked', false).trigger('change');
            $('#sw05001011A').prop('checked', false).trigger('change');
            $('#sw05003000A').prop('checked', false).trigger('change');
            $('#sw05004000A').prop('checked', false).trigger('change');
            $('#sw05005000A').prop('checked', false).trigger('change');
        }
    });

    $('#swMenuVentas').change(function () {
        $('#areaMenuVentas').toggle(this.checked);
        if (!this.checked) {
            $('#sw06001000A, #sw06002000A, #sw06003000A, #sw06004000A, #sw06005000A').prop('checked', false).trigger('change');
        }
    });

    // End Menus Principales

    // Listas
    $('#sw01000000A').change(function () {
        if (this.checked) {
            $('#areaLista').show();
        } else {
            $('#areaLista').hide();
        }
    });

    $('#sw01001000A').change(function () {
        if (this.checked) {
            $('#areaABCListas').show();
        } else {
            $('#areaABCListas').hide();
        }
    });
    //Nueva (creador)
    $('#sw01001001A').change(function () {
        $('#sw01001001W').prop('disabled', !this.checked);
    });
    //Abiertas
    $('#sw01001002A').change(function () {
        $('#sw01001002W').prop('disabled', !this.checked);
    });
    //Mis Listas
    $('#sw01001003A').change(function () {
        $('#sw01001003W').prop('disabled', !this.checked);
    });

    $('#sw01002000A').change(function () {
        if (this.checked) {
            $('#areaCategorizacion').show();
        } else {
            $('#areaCategorizacion').hide();
        }
    });
    //Categorías
    $('#sw01002001A').change(function () {
        $('#sw01002001W').prop('disabled', !this.checked);
    });
    //Subcategorías
    $('#sw01002002A').change(function () {
        $('#sw01002002W').prop('disabled', !this.checked);
    });

    // End Listas

    // Recolecciones
    $('#sw02000000A').change(function () {
        if (this.checked) {
            $('#areaRecoleccion').show();
        } else {
            $('#areaRecoleccion').hide();
        }
    });
    /*$('#sw02001000A').change(function () {
        if (this.checked) {
            $('#areaNuevaLista').show();
        } else {
            $('#areaNuevaLista').hide();
        }
    });*/
    // Nueva 
    $('#sw02001000A').change(function () {
        $('#sw02001000W').prop('disabled', !this.checked);
    });

    $('#sw02005000A').change(function () {
        $('#sw02005000W').prop('disabled', !this.checked);
    });

    // Nueva OFFLINE
  /*  $('#sw02002000A').change(function () {
        $('#sw02002000W').prop('disabled', !this.checked);
    });*/

    // Listado
    $('#sw02003000A').change(function () {
        $('#sw02003000W').prop('disabled', !this.checked);
    });
    // Detalle
    $('#sw02004000A').change(function () {
        $('#sw02004000W').prop('disabled', !this.checked);
    });

    // End Recolecciones

    // Reportes
    $('#sw03000000A').change(function () {
        if (this.checked) {
            $('#areaReporte').show();
        } else {
            $('#areaReporte').hide();
        }
    });
    $('#sw03001000A').change(function () {
        if (this.checked) {
            $('#areaEstrella').show();
        } else {
            $('#areaEstrella').hide();
        }
    });
    // Estrellas Contraido
    $('#sw03001001A').change(function () {
        $('#sw03001001W').prop('disabled', !this.checked);
    });
    // Estrellas con Categorías
    $('#sw03001002A').change(function () {
        $('#sw03001002W').prop('disabled', !this.checked);
    });
    // Listado Recolecciones
    $('#sw03002000A').change(function () {
        $('#sw03002000W').prop('disabled', !this.checked);
    });
    // End Reportes

    // Ajustes
    $('#sw04000000A').change(function () {
        if (this.checked) {
            $('#areaAjuste').show();
        } else {
            $('#areaAjuste').hide();
        }
    });
    $('#sw04001000A').change(function () {
        if (this.checked) {
            $('#areaUsuarios').show();
        } else {
            $('#areaUsuarios').hide();
        }
    });
    // ABC Usuarios
    $('#sw04001001A').change(function () {
        $('#sw04001001W').prop('disabled', !this.checked);
    });
    // Departamentos
    $('#sw04001002A').change(function () {
        $('#sw04001002W').prop('disabled', !this.checked);
    });
    // Puestos
    $('#sw04001003A').change(function () {
        $('#sw04001003W').prop('disabled', !this.checked);
    });
    // Roles y Permisos
    $('#sw04002000A').change(function () {
        $('#sw04002000W').prop('disabled', !this.checked);
    });
    // Sucursales
    $('#sw04003000A').change(function () {
        if (this.checked) {
            $('#areaSucursales').show();
        } else {
            $('#areaSucursales').hide();
            $('#sw04003100A').prop('checked', false).trigger('change');
            $('#sw04004000A').prop('checked', false).trigger('change');
            $('#sw04005000A').prop('checked', false).trigger('change');
        }
    });
    // ABC Sucursales
    $('#sw04003100A').change(function () {
        $('#sw04003100W').prop('disabled', !this.checked);
    });

    // Razones Sociales
    $('#sw04004000A').change(function () {
        $('#sw04004000W').prop('disabled', !this.checked);
    });
    // Regiones
    $('#sw04005000A').change(function () {
        $('#sw04005000W').prop('disabled', !this.checked);
    });

    // Proveeduria
    $('#sw05001001A').change(function () {
        $('#sw05001001W').prop('disabled', !this.checked);
    });
    $('#sw05001003A').change(function () {
        $('#sw05001003W').prop('disabled', !this.checked);
    });
    $('#sw05001004A').change(function () {
        $('#sw05001004W').prop('disabled', !this.checked);
    });
    $('#sw05001005A').change(function () {
        $('#sw05001005W').prop('disabled', !this.checked);
    });
    $('#sw05001006A').change(function () {
        $('#sw05001006W').prop('disabled', !this.checked);
    });
    $('#sw05001007A').change(function () {
        $('#sw05001007W').prop('disabled', !this.checked);
    });
    $('#sw05001008A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05001000A').prop('checked', true);
        }
    });
    $('#sw05001009A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05001000A').prop('checked', true);
            $('#sw05001008A').prop('checked', true);
        }
        $('#sw05001009W').prop('disabled', !this.checked);
    });
    $('#sw05001010A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05001000A').prop('checked', true);
        }
    });
    $('#sw05001011A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05001000A').prop('checked', true);
            $('#sw05001010A').prop('checked', true);
        }
        $('#sw05001011W').prop('disabled', !this.checked);
    });
    $('#sw05003000A').change(function () {
        $('#areaOrdenesCompra').show();
    });
    $('#sw05003001A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05003000A').prop('checked', true);
        }
        $('#sw05003001W').prop('disabled', !this.checked);
    });
    $('#sw05003002A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05003000A').prop('checked', true);
        }
        $('#sw05003002W').prop('disabled', !this.checked);
    });
    $('#sw05004000A').change(function () {
        $('#areaRecepcion').show();
    });
    $('#sw05004001A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05004000A').prop('checked', true);
        }
        $('#sw05004001W').prop('disabled', !this.checked);
    });
    $('#sw05004002A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05004000A').prop('checked', true);
        }
        $('#sw05004002W').prop('disabled', !this.checked);
    });
    $('#sw05005000A').change(function () {
        $('#areaCurvas').show();
    });
    $('#sw05005001A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05005000A').prop('checked', true);
        }
        $('#sw05005001W').prop('disabled', !this.checked);
    });
    $('#sw05005002A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05005000A').prop('checked', true);
        }
        $('#sw05005002W').prop('disabled', !this.checked);
    });
    $('#sw05005003A').change(function () {
        if (this.checked) {
            $('#swMenuProveeduria').prop('checked', true);
            $('#sw05005000A').prop('checked', true);
        }
    });
    // End Proveeduria

    $('#sw06001000A, #sw06002000A, #sw06003000A, #sw06004000A, #sw06005000A').change(function () {
        if (this.checked) {
            $('#swMenuVentas').prop('checked', true);
        }
        $('#' + this.id.replace('A', 'W')).prop('disabled', !this.checked);
    });

    // End Ajustes
    $('#Guardar').click(function () {
        if ($('#cbRol option:selected').text() != 'SuperAdmin') {
            if ($('#cbRol').val()) {
                $.ajax({
                    type: 'POST',
                    async: true,
                    //contentType: 'application/json; charset=utf-8',
                    url: '/RolesPermisos/GuardaPerm',
                    data: {
                        llavero: $('#valorId').val(),
                        nombrer: $('#cbRol option:selected').text(),

                        idEmpresa: sessionStorage.getItem('idEmpresa'),
                        cadena: sessionStorage.getItem('cadenaBase64'),
                        empresa: sessionStorage.getItem('empresa'),
                        correo: sessionStorage.getItem('correo'),

                        //LISTAS
                        mnlista: $('#swMenuListas').is(':checked'),
              
                        //ABC Listas
                        mnlistaabc: $('#sw01001000A').is(':checked'),

                        mncrealistaa: $('#sw01001001A').is(':checked'),
                        mncrealistaw: $('#sw01001001W').is(':checked'),
                        mnprocesoa: $('#sw01001002A').is(':checked'),
                        mnprocesow: $('#sw01001002W').is(':checked'),
                        mnmislistasa: $('#sw01001003A').is(':checked'),
                        mnmislistasw: $('#sw01001003W').is(':checked'),

                        //Categorización
                        mncategorizacion: $('#sw01002000A').is(':checked'),

                        mncategoria: $('#sw01002001A').is(':checked'),
                        mncategoriaw: $('#sw01002001W').is(':checked'),
                        mnsubcategoria: $('#sw01002002A').is(':checked'),
                        mnsubcategoriaw: $('#sw01002002W').is(':checked'),

                        //RECOLECCIONES
                        mnrecolecciones: $('#swMenuRecolecciones').is(':checked'),

                        //Nueva
                        mnnuevar: $('#sw02001000A').is(':checked'),
                        mnnuevarw: $('#sw02001000W').is(':checked'),
                        //Inspeccion en campo
                        mninspeccioncampo: $('#sw02005000A').is(':checked'),
                        mninspeccioncampow: $('#sw02005000W').is(':checked'),
                        //Nueva Offline
                       // mnnuevaroff: $('#sw02002000A').is(':checked'),
                      //  mnnuevaroffw: $('#sw02002000W').is(':checked'),
                        //Listado
                        mnresultados: $('#sw02003000A').is(':checked'),
                        mnresultadosw: $('#sw02003000W').is(':checked'),
                        //Detalle
                        mnrespuestas: $('#sw02004000A').is(':checked'),
                        mnrespuestasw: $('#sw02004000W').is(':checked'),

                        //REPORTES
                        mnreportes: $('#swMenuReportes').is(':checked'),

                        //Estrella
                        mnestrella: $('#sw03001000A').is(':checked'),

                        mncontraido: $('#sw03001001A').is(':checked'),
                        mncontraidow: $('#sw03001001W').is(':checked'),
                        mnccat: $('#sw03001002A').is(':checked'),
                        mnccatw: $('#sw03001002W').is(':checked'),

                        //Listado Recolecciones
                        mnlistado: $('#sw03002000A').is(':checked'),
                        mnlistadow: $('#sw03002000W').is(':checked'),

                        //AJUSTES
                        mnajustes: $('#swMenuAjustes').is(':checked'),

                        //Usuarios
                        mnusuarios: $('#sw04001000A').is(':checked'),
                                       
                        mnabcus: $('#sw04001001A').is(':checked'),
                        mnabcusw: $('#sw04001001W').is(':checked'),
                        mndepto: $('#sw04001002A').is(':checked'),
                        mndeptow: $('#sw04001002W').is(':checked'),
                        mnpuesto: $('#sw04001003A').is(':checked'),
                        mnpuestow: $('#sw04001003W').is(':checked'),

                        //Roles y Permisos
                        mnroles: $('#sw04002000A').is(':checked'),
                        mnrolesw: $('#sw04002000W').is(':checked'),

                        //Sucursales
                        mnsucursales: $('#sw04003000A').is(':checked'),
                        mnabcsucursales: $('#sw04003100A').is(':checked'),
                        mnabcsucursalesw: $('#sw04003100W').is(':checked'),

                        //Razones Sociales
                        mnrazones: $('#sw04004000A').is(':checked'),
                        mnrazonesw: $('#sw04004000W').is(':checked'),

                        //Regiones
                        mnregiones: $('#sw04005000A').is(':checked'),
                        mnregionesw: $('#sw04005000W').is(':checked'),

                        //PROVEEDURIA
                        mnproveeduria: $('#swMenuProveeduria').is(':checked'),
                        mnproductosservicios: $('#sw05001000A').is(':checked'),
                        mnproductosserviciosabc: $('#sw05001001A').is(':checked'),
                        mnproductosserviciosabcw: $('#sw05001001W').is(':checked'),
                        mnproductosservicioscatalogos: $('#sw05001002A').is(':checked'),
                        mnproductosservicioscategorias: $('#sw05001003A').is(':checked'),
                        mnproductosservicioscategoriasw: $('#sw05001003W').is(':checked'),
                        mnproductosserviciosmarcas: $('#sw05001004A').is(':checked'),
                        mnproductosserviciosmarcasw: $('#sw05001004W').is(':checked'),
                        mnproductosserviciosunidades: $('#sw05001005A').is(':checked'),
                        mnproductosserviciosunidadesw: $('#sw05001005W').is(':checked'),
                        mnproductosservicioscolecciones: $('#sw05001006A').is(':checked'),
                        mnproductosservicioscoleccionesw: $('#sw05001006W').is(':checked'),
                        mnproductosserviciosetiquetas: $('#sw05001007A').is(':checked'),
                        mnproductosserviciosetiquetasw: $('#sw05001007W').is(':checked'),
                        mnlistaprecios: $('#sw05001008A').is(':checked'),
                        mnlistapreciosadmin: $('#sw05001009A').is(':checked'),
                        mnlistapreciosadminw: $('#sw05001009W').is(':checked'),
                        mnkits: $('#sw05001010A').is(':checked'),
                        mnkitsadmin: $('#sw05001011A').is(':checked'),
                        mnkitsadminw: $('#sw05001011W').is(':checked'),
                        mnordenescompra: $('#sw05003000A').is(':checked'),
                        mnordenescompranueva: $('#sw05003001A').is(':checked'),
                        mnordenescompranuevaw: $('#sw05003001W').is(':checked'),
                        mnordenescomprareporte: $('#sw05003002A').is(':checked'),
                        mnordenescomprareportew: $('#sw05003002W').is(':checked'),
                        mnrecepcion: $('#sw05004000A').is(':checked'),
                        mnrecepcionnueva: $('#sw05004001A').is(':checked'),
                        mnrecepcionnuevaw: $('#sw05004001W').is(':checked'),
                        mnrecepcionreporte: $('#sw05004002A').is(':checked'),
                        mnrecepcionreportew: $('#sw05004002W').is(':checked'),
                        mncurvas: $('#sw05005000A').is(':checked'),
                        mncurvascatalogo: $('#sw05005001A').is(':checked'),
                        mncurvascatalogow: $('#sw05005001W').is(':checked'),
                        mncurvassiembra: $('#sw05005002A').is(':checked'),
                        mncurvassiembraw: $('#sw05005002W').is(':checked'),
                        mncurvashuecoscopetes: $('#sw05005003A').is(':checked'),

                        //VENTAS
                        mnventas: $('#swMenuVentas').is(':checked'),
                        mnventasnueva: $('#sw06001000A').is(':checked'),
                        mnventasnuevaw: $('#sw06001000W').is(':checked'),
                        mnventascotizaciones: $('#sw06002000A').is(':checked'),
                        mnventascotizacionesw: $('#sw06002000W').is(':checked'),
                        mnventasdevoluciones: $('#sw06003000A').is(':checked'),
                        mnventasdevolucionesw: $('#sw06003000W').is(':checked'),
                        mnventaspedidos: $('#sw06004000A').is(':checked'),
                        mnventaspedidosw: $('#sw06004000W').is(':checked'),
                        mnventasconfiguracion: $('#sw06005000A').is(':checked'),
                        mnventasconfiguracionw: $('#sw06005000W').is(':checked'),

                    },
                    dataType: 'json',
                    success: function (data) {
                        if (data.d == "Registro actualizado correctamente") {
                            swal.fire({
                                text: 'Se ha guardado el registro',
                                icon: "success",
                                buttonsStyling: false,
                                confirmButtonText: "Ok, entendido!",
                                customClass: {
                                    confirmButton: "btn font-weight-bold btn-light-primary"
                                }
                            }).then(function () {
                                $('#mdRol').modal('hide');
                            });
                        } else {
                            swal.fire({
                                text: data.d,
                                icon: "error",
                                buttonsStyling: false,
                                confirmButtonText: "Ok, entendido!",
                                customClass: {
                                    confirmButton: "btn font-weight-bold btn-light-primary"
                                }
                            });
                        }
                    },
                    error: function (xhr, textStatus, error) {
                        alert('[GuardaPerm] status: ' + xhr.status + ', responseText: ' + xhr.responseText + ', textStatus: ' + textStatus + ', error: ' + error);
                    }
                });
            } else {
                swal.fire({
                    text: 'Debe seleccionar un rol',
                    icon: "error",
                    buttonsStyling: false,
                    confirmButtonText: "Ok, entendido!",
                    customClass: {
                        confirmButton: "btn font-weight-bold btn-light-primary"
                    }
                });
            }
        } else {
            swal.fire({
                text: 'No se pueden cambiar los permisos del SuperAdmin',
                icon: "error",
                buttonsStyling: false,
                confirmButtonText: "Ok, entendido!",
                customClass: {
                    confirmButton: "btn font-weight-bold btn-light-primary"
                }
            });
        }
    });

});

function deshabilita() {
    setSwitchesRolProtegido(false);
    //LISTAS
    $('#swMenuListas').prop('checked', false);
    $('#sw01000000A').prop('checked', false);
    $('#sw01001000A').prop('checked', false);
    $('#sw01001001A').prop('checked', false);
    $('#sw01001001W').prop('checked', false);
    $('#sw01001002A').prop('checked', false);
    $('#sw01001002W').prop('checked', false);
    $('#sw01001003A').prop('checked', false);
    $('#sw01001003W').prop('checked', false);
    $('#sw01002000A').prop('checked', false);
    $('#sw01002000W').prop('checked', false);
    $('#sw01002001A').prop('checked', false);
    $('#sw01002001W').prop('checked', false);
    $('#sw01002002A').prop('checked', false);
    $('#sw01002002W').prop('checked', false);
    //RECOLECCIÓN
    $('#swMenuRecolecciones').prop('checked', false);
    $('#sw02000000A').prop('checked', false);
    $('#sw02001000A').prop('checked', false);
    $('#sw02001000A').prop('checked', false);
    $('#sw02001000W').prop('checked', false);
    $('#sw02005000A').prop('checked', false);
    $('#sw02005000W').prop('checked', false);
   // $('#sw02002000A').prop('checked', false);
   // $('#sw02002000W').prop('checked', false);
    $('#sw02003000A').prop('checked', false);
    $('#sw02003000W').prop('checked', false);
    $('#sw02004000A').prop('checked', false);
    $('#sw02004000W').prop('checked', false);
    //REPORTES
    $('#swMenuReportes').prop('checked', false);
    $('#sw03000000A').prop('checked', false);
    $('#sw03001000A').prop('checked', false);
    $('#sw03001001A').prop('checked', false);
    $('#sw03001001W').prop('checked', false);
    $('#sw03001002A').prop('checked', false);
    $('#sw03001002W').prop('checked', false);
    $('#sw03002000A').prop('checked', false);
    $('#sw03002000W').prop('checked', false);
    //AJUSTES
    $('#swMenuAjustes').prop('checked', false);
    $('#sw04000000A').prop('checked', false);
    $('#sw04001000A').prop('checked', false);
    $('#sw04001001A').prop('checked', false);
    $('#sw04001001W').prop('checked', false);
    $('#sw04001002A').prop('checked', false);
    $('#sw04001002W').prop('checked', false);
    $('#sw04001003A').prop('checked', false);
    $('#sw04001003W').prop('checked', false);
    $('#sw04002000A').prop('checked', false);
    $('#sw04002000W').prop('checked', false);
    $('#sw04003000A').prop('checked', false);
    $('#sw04003100A').prop('checked', false);
    $('#sw04003100W').prop('checked', false);
    $('#sw04004000A').prop('checked', false);
    $('#sw04004000W').prop('checked', false);
    $('#sw04005000A').prop('checked', false);
    $('#sw04005000W').prop('checked', false);
    //PROVEEDURIA
    $('#swMenuProveeduria').prop('checked', false);
    $('#sw05001000A').prop('checked', false);
    $('#sw05001001A').prop('checked', false);
    $('#sw05001001W').prop('checked', false);
    $('#sw05001002A').prop('checked', false);
    $('#sw05001003A').prop('checked', false);
    $('#sw05001003W').prop('checked', false);
    $('#sw05001004A').prop('checked', false);
    $('#sw05001004W').prop('checked', false);
    $('#sw05001005A').prop('checked', false);
    $('#sw05001005W').prop('checked', false);
    $('#sw05001006A').prop('checked', false);
    $('#sw05001006W').prop('checked', false);
    $('#sw05001007A').prop('checked', false);
    $('#sw05001007W').prop('checked', false);
    $('#sw05001008A').prop('checked', false);
    $('#sw05001009A').prop('checked', false);
    $('#sw05001009W').prop('checked', false);
    $('#sw05001010A').prop('checked', false);
    $('#sw05001011A').prop('checked', false);
    $('#sw05001011W').prop('checked', false);
    $('#sw05003000A').prop('checked', false);
    $('#sw05003001A').prop('checked', false);
    $('#sw05003001W').prop('checked', false);
    $('#sw05003002A').prop('checked', false);
    $('#sw05003002W').prop('checked', false);
    $('#sw05004000A').prop('checked', false);
    $('#sw05004001A').prop('checked', false);
    $('#sw05004001W').prop('checked', false);
    $('#sw05004002A').prop('checked', false);
    $('#sw05004002W').prop('checked', false);
    $('#sw05005000A').prop('checked', false);
    $('#sw05005001A').prop('checked', false);
    $('#sw05005001W').prop('checked', false);
    $('#sw05005002A').prop('checked', false);
    $('#sw05005002W').prop('checked', false);
    $('#sw05005003A').prop('checked', false);
    $('#swMenuVentas').prop('checked', false);
    $('#sw06001000A, #sw06001000W, #sw06002000A, #sw06002000W, #sw06003000A, #sw06003000W, #sw06004000A, #sw06004000W, #sw06005000A, #sw06005000W').prop('checked', false);
    refrescaAreasAjustes();
    aplicaProteccionRol();

}

function refrescaAreasAjustes() {
    $('#areaMenuAjustes').toggle($('#swMenuAjustes').is(':checked'));
    $('#areaUsuarios').toggle($('#sw04001000A').is(':checked'));
    $('#areaSucursales').toggle($('#sw04003000A').is(':checked'));
    $('#sw04003100W').prop('disabled', !$('#sw04003100A').is(':checked'));
    $('#sw04004000W').prop('disabled', !$('#sw04004000A').is(':checked'));
    $('#sw04005000W').prop('disabled', !$('#sw04005000A').is(':checked'));
    $('#areaMenuProveeduria').toggle($('#swMenuProveeduria').is(':checked'));
    $('#areaMenuVentas').toggle($('#swMenuVentas').is(':checked'));
    $('#areaOrdenesCompra').show();
    $('#areaRecepcion').show();
    $('#areaCurvas').show();
    $('#sw05001001W').prop('disabled', !$('#sw05001001A').is(':checked'));
    $('#sw05001003W').prop('disabled', !$('#sw05001003A').is(':checked'));
    $('#sw05001004W').prop('disabled', !$('#sw05001004A').is(':checked'));
    $('#sw05001005W').prop('disabled', !$('#sw05001005A').is(':checked'));
    $('#sw05001006W').prop('disabled', !$('#sw05001006A').is(':checked'));
    $('#sw05001007W').prop('disabled', !$('#sw05001007A').is(':checked'));
    $('#sw05001009W').prop('disabled', !$('#sw05001009A').is(':checked'));
    $('#sw05001011W').prop('disabled', !$('#sw05001011A').is(':checked'));
    $('#sw05003001W').prop('disabled', !$('#sw05003001A').is(':checked'));
    $('#sw05003002W').prop('disabled', !$('#sw05003002A').is(':checked'));
    $('#sw05004001W').prop('disabled', !$('#sw05004001A').is(':checked'));
    $('#sw05004002W').prop('disabled', !$('#sw05004002A').is(':checked'));
    $('#sw05005001W').prop('disabled', !$('#sw05005001A').is(':checked'));
    $('#sw05005002W').prop('disabled', !$('#sw05005002A').is(':checked'));
    $('#sw06001000W').prop('disabled', !$('#sw06001000A').is(':checked'));
    $('#sw06002000W').prop('disabled', !$('#sw06002000A').is(':checked'));
    $('#sw06003000W').prop('disabled', !$('#sw06003000A').is(':checked'));
    $('#sw06004000W').prop('disabled', !$('#sw06004000A').is(':checked'));
    $('#sw06005000W').prop('disabled', !$('#sw06005000A').is(':checked'));
}

function aplicaProteccionRol() {
    setSwitchesRolProtegido($('#cbRol option:selected').text() === 'SuperAdmin');
}

function setSwitchesRolProtegido(protegido) {
    $('input.form-check-input[role="switch"]').prop('disabled', protegido);
}
