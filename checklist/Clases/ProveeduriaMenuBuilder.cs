using System.Text;
using checklist.Models.Roles;

namespace checklist.Clases
{
    public static class ProveeduriaMenuBuilder
    {
        private const string ProductosServiciosPermissionCode = "05001000";
        private const string ProductosServiciosAbcPermissionCode = "05001001";
        private const string ProductosServiciosCatalogosPermissionCode = "05001002";
        private const string ProductosServiciosCategoriasPermissionCode = "05001003";
        private const string ProductosServiciosMarcasPermissionCode = "05001004";
        private const string ProductosServiciosUnidadesPermissionCode = "05001005";
        private const string ProductosServiciosColeccionesPermissionCode = "05001006";
        private const string ProductosServiciosEtiquetasPermissionCode = "05001007";
        private const string ListaPreciosPermissionCode = "05001008";
        private const string ListaPreciosAdministrarPermissionCode = "05001009";
        private const string KitsPermissionCode = "05001010";
        private const string KitsAdministrarPermissionCode = "05001011";
        private const string OrdenesCompraPermissionCode = "05003000";
        private const string OrdenesCompraNuevaPermissionCode = "05003001";
        private const string OrdenesCompraReportePermissionCode = "05003002";
        private const string RecepcionPermissionCode = "05004000";
        private const string RecepcionNuevaPermissionCode = "05004001";
        private const string RecepcionReportePermissionCode = "05004002";
        private const string CurvasPermissionCode = "05005000";
        private const string CurvasCatalogoPermissionCode = "05005001";
        private const string CurvasSiembraPermissionCode = "05005002";
        private const string CurvasHuecosCopetesPermissionCode = "05005003";
        private const string VentasPermissionCode = "06000000";
        private const string VentasNuevaPermissionCode = "06001000";
        private const string VentasCotizacionesPermissionCode = "06002000";
        private const string VentasDevolucionesPermissionCode = "06003000";
        private const string VentasPedidosPermissionCode = "06004000";
        private const string VentasConfiguracionPermissionCode = "06005000";
        private const bool RecepcionUiDisponible = false;
        private const bool KitsUiDisponible = true;

        public static string BuildForSuperAdmin()
            => Build(OfficialSuperAdminPermissions());

        public static ProveeduriaMenuAccess ResolveAccessForSuperAdmin()
            => ResolveAccess(OfficialSuperAdminPermissions());

        public static List<Opciones> AddOfficialSuperAdminPermissions(IEnumerable<Opciones> currentPermissions)
        {
            List<Opciones> merged = CloneOptions(currentPermissions).ToList();
            foreach (Opciones official in OfficialSuperAdminPermissions())
            {
                MergePermission(merged, official);
            }

            return merged;
        }

        public static IReadOnlyList<Opciones> OfficialSuperAdminPermissions()
            => new List<Opciones>
            {
                new Opciones
                {
                    Opcion = "05000000",
                    Permisos = AccessOnly(),
                    Hijos =
                    {
                        new Opciones
                        {
                            Opcion = ProductosServiciosPermissionCode,
                            Permisos = AccessOnly(),
                            Hijos =
                            {
                                new Opciones { Opcion = ProductosServiciosAbcPermissionCode, Permisos = AccessWrite() },
                                new Opciones
                                {
                                    Opcion = ProductosServiciosCatalogosPermissionCode,
                                    Permisos = AccessOnly(),
                                    Hijos =
                                    {
                                        new Opciones { Opcion = ProductosServiciosCategoriasPermissionCode, Permisos = AccessWrite() },
                                        new Opciones { Opcion = ProductosServiciosMarcasPermissionCode, Permisos = AccessWrite() },
                                        new Opciones { Opcion = ProductosServiciosUnidadesPermissionCode, Permisos = AccessWrite() },
                                        new Opciones { Opcion = ProductosServiciosColeccionesPermissionCode, Permisos = AccessWrite() },
                                        new Opciones { Opcion = ProductosServiciosEtiquetasPermissionCode, Permisos = AccessWrite() }
                                    }
                                },
                                new Opciones
                                {
                                    Opcion = ListaPreciosPermissionCode,
                                    Permisos = AccessOnly(),
                                    Hijos =
                                    {
                                        new Opciones { Opcion = ListaPreciosAdministrarPermissionCode, Permisos = AccessWrite() }
                                    }
                                },
                                new Opciones
                                {
                                    Opcion = KitsPermissionCode,
                                    Permisos = AccessOnly(),
                                    Hijos =
                                    {
                                        new Opciones { Opcion = KitsAdministrarPermissionCode, Permisos = AccessWrite() }
                                    }
                                }
                            }
                        },
                        new Opciones
                        {
                            Opcion = OrdenesCompraPermissionCode,
                            Permisos = AccessOnly(),
                            Hijos =
                            {
                                new Opciones { Opcion = OrdenesCompraNuevaPermissionCode, Permisos = AccessWrite() },
                                new Opciones { Opcion = OrdenesCompraReportePermissionCode, Permisos = AccessWrite() }
                            }
                        },
                        new Opciones
                        {
                            Opcion = RecepcionPermissionCode,
                            Permisos = AccessOnly(),
                            Hijos =
                            {
                                new Opciones { Opcion = RecepcionNuevaPermissionCode, Permisos = AccessWrite() },
                                new Opciones { Opcion = RecepcionReportePermissionCode, Permisos = AccessWrite() }
                            }
                        },
                        new Opciones
                        {
                            Opcion = CurvasPermissionCode,
                            Permisos = AccessOnly(),
                            Hijos =
                            {
                                new Opciones { Opcion = CurvasCatalogoPermissionCode, Permisos = AccessWrite() },
                                new Opciones { Opcion = CurvasSiembraPermissionCode, Permisos = AccessWrite() },
                                new Opciones { Opcion = CurvasHuecosCopetesPermissionCode, Permisos = AccessOnly() }
                            }
                        }
                    }
                },
                new Opciones
                {
                    Opcion = VentasPermissionCode,
                    Permisos = AccessOnly(),
                    Hijos =
                    {
                        new Opciones { Opcion = VentasNuevaPermissionCode, Permisos = AccessWrite() },
                        new Opciones { Opcion = VentasCotizacionesPermissionCode, Permisos = AccessWrite() },
                        new Opciones { Opcion = VentasDevolucionesPermissionCode, Permisos = AccessWrite() },
                        new Opciones { Opcion = VentasPedidosPermissionCode, Permisos = AccessWrite() },
                        new Opciones { Opcion = VentasConfiguracionPermissionCode, Permisos = AccessWrite() }
                    }
                }
            };

        public static string Build(IEnumerable<Opciones> opciones)
        {
            ProveeduriaMenuAccess access = ResolveAccess(opciones);
            if (!access.ShowModule)
            {
                return string.Empty;
            }

            StringBuilder sb = new StringBuilder();
            sb.Append(@"<div id=""menu-proveeduria"" data-kt-menu-trigger=""click"" class=""menu-item menu-accordion"">");
            sb.Append(@"<span class=""menu-link""> <span class=""menu-icon""> <i class=""ki-duotone ki-element-plus fs-2""> <span class=""path1""></span> <span class=""path2""></span> <span class=""path3""></span> <span class=""path4""></span> <span class=""path5""></span> </i> </span> <span class=""menu-title"">Proveeduría</span> <span class=""menu-arrow""></span> </span>");
            sb.Append(@"<div class=""menu-sub menu-sub-accordion"">");

            AppendProductosServicios(sb, access);
            AppendProveedores(sb);
            AppendOrdenesCompra(sb, access);
            AppendRecepcion(sb, access);
            AppendCurvas(sb, access);

            sb.Append(@"</div>");
            sb.Append(@"</div>");
            return sb.ToString();
        }

        public static ProveeduriaMenuAccess ResolveAccess(IEnumerable<Opciones> opciones)
        {
            bool productosServicios = HasAccess(opciones, ProductosServiciosPermissionCode);
            bool catalogos = HasAccess(opciones, ProductosServiciosCatalogosPermissionCode);
            bool categorias = HasAccess(opciones, ProductosServiciosCategoriasPermissionCode);
            bool marcas = HasAccess(opciones, ProductosServiciosMarcasPermissionCode);
            bool unidades = HasAccess(opciones, ProductosServiciosUnidadesPermissionCode);
            bool colecciones = HasAccess(opciones, ProductosServiciosColeccionesPermissionCode);
            bool etiquetas = HasAccess(opciones, ProductosServiciosEtiquetasPermissionCode);
            bool listaPrecios = HasAccess(opciones, ListaPreciosPermissionCode);
            bool kits = HasAccess(opciones, KitsPermissionCode);
            bool ordenesCompraNueva = HasAccess(opciones, OrdenesCompraNuevaPermissionCode);
            bool ordenesCompraReporte = HasAccess(opciones, OrdenesCompraReportePermissionCode);
            bool ordenesCompra = HasAccess(opciones, OrdenesCompraPermissionCode) || ordenesCompraNueva || ordenesCompraReporte;
            bool recepcionNueva = HasAccess(opciones, RecepcionNuevaPermissionCode);
            bool recepcionReporte = HasAccess(opciones, RecepcionReportePermissionCode);
            bool recepcion = HasAccess(opciones, RecepcionPermissionCode) || recepcionNueva || recepcionReporte;
            bool recepcionMenuDisponible = RecepcionUiDisponible && recepcion;
            bool curvasCatalogo = HasAccess(opciones, CurvasCatalogoPermissionCode);
            bool curvasSiembra = HasAccess(opciones, CurvasSiembraPermissionCode);
            bool curvasHuecosCopetes = HasAccess(opciones, CurvasHuecosCopetesPermissionCode);
            bool curvas = HasAccess(opciones, CurvasPermissionCode) || curvasCatalogo || curvasSiembra || curvasHuecosCopetes;

            return new ProveeduriaMenuAccess
            {
                ShowProductosServiciosAbc = productosServicios && HasAccess(opciones, ProductosServiciosAbcPermissionCode),
                ShowProductosServiciosCatalogos = productosServicios && catalogos && (categorias || marcas || unidades || colecciones || etiquetas),
                ShowProductosServiciosCategorias = productosServicios && catalogos && categorias,
                ShowProductosServiciosMarcas = productosServicios && catalogos && marcas,
                ShowProductosServiciosUnidades = productosServicios && catalogos && unidades,
                ShowProductosServiciosColecciones = productosServicios && catalogos && colecciones,
                ShowProductosServiciosEtiquetas = productosServicios && catalogos && etiquetas,
                ShowListaPrecios = productosServicios && listaPrecios,
                ShowKits = KitsUiDisponible && productosServicios && kits,
                ShowOrdenesCompraNueva = ordenesCompra && ordenesCompraNueva,
                ShowOrdenesCompraReporte = ordenesCompra && ordenesCompraReporte,
                ShowRecepcionNueva = recepcionMenuDisponible && recepcionNueva,
                ShowRecepcionReporte = recepcionMenuDisponible && recepcionReporte,
                ShowCurvasCatalogo = curvas && curvasCatalogo,
                ShowCurvasSiembra = curvas && curvasSiembra,
                ShowCurvasHuecosCopetes = curvas && curvasHuecosCopetes
            };
        }

        private static void AppendProductosServicios(StringBuilder sb, ProveeduriaMenuAccess access)
        {
            if (!access.ShowProductosServicios)
            {
                return;
            }

            sb.Append(@"<div id=""menu-proveeduria-productos-servicios"" data-kt-menu-trigger=""click"" class=""menu-item menu-accordion"">");
            sb.Append(@"<span class=""menu-link""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Productos y Servicios</span> <span class=""menu-arrow""></span> </span>");
            sb.Append(@"<div class=""menu-sub menu-sub-accordion"">");
            if (access.ShowProductosServiciosAbc)
            {
                sb.Append(@"<div id=""menu-productos-servicios-abc"" class=""menu-item""> <a class=""menu-link"" href=""/ProductosServicios/Index""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">ABC Productos y Servicios</span> </a> </div>");
            }

            if (access.ShowProductosServiciosCatalogos)
            {
                sb.Append(@"<div id=""menu-productos-servicios-catalogos"" data-kt-menu-trigger=""click"" class=""menu-item menu-accordion"">");
                sb.Append(@"<span class=""menu-link""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Catálogos</span> <span class=""menu-arrow""></span> </span>");
                sb.Append(@"<div class=""menu-sub menu-sub-accordion"">");
                if (access.ShowProductosServiciosCategorias)
                {
                    sb.Append(@"<div id=""menu-productos-servicios-categorias"" class=""menu-item""> <a class=""menu-link"" href=""/ProductosServicios/Categorias""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Categorías</span> </a> </div>");
                }
                if (access.ShowProductosServiciosMarcas)
                {
                    sb.Append(@"<div id=""menu-productos-servicios-marcas"" class=""menu-item""> <a class=""menu-link"" href=""/ProductosServicios/Marcas""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Marcas</span> </a> </div>");
                }
                if (access.ShowProductosServiciosUnidades)
                {
                    sb.Append(@"<div id=""menu-productos-servicios-unidades"" class=""menu-item""> <a class=""menu-link"" href=""/ProductosServicios/UnidadesMedida""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Unidades de medida</span> </a> </div>");
                }
                if (access.ShowProductosServiciosColecciones)
                {
                    sb.Append(@"<div id=""menu-productos-servicios-colecciones"" class=""menu-item""> <a class=""menu-link"" href=""/ProductosServicios/Colecciones""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Colecciones</span> </a> </div>");
                }
                if (access.ShowProductosServiciosEtiquetas)
                {
                    sb.Append(@"<div id=""menu-productos-servicios-etiquetas"" class=""menu-item""> <a class=""menu-link"" href=""/ProductosServicios/Etiquetas""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Etiquetas</span> </a> </div>");
                }
                sb.Append(@"</div>");
                sb.Append(@"</div>");
            }
            if (access.ShowListaPrecios)
            {
                sb.Append(@"<div id=""menu-productos-servicios-lista-precios"" class=""menu-item""> <a class=""menu-link"" href=""/ListaPrecios/Index""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Lista de Precios</span> </a> </div>");
            }
            if (access.ShowKits)
            {
                sb.Append(@"<div id=""menu-productos-servicios-kits"" class=""menu-item""> <a class=""menu-link"" href=""/Kits/Index""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Kits</span> </a> </div>");
            }
            sb.Append(@"</div>");
            sb.Append(@"</div>");
        }

        private static void AppendCurvas(StringBuilder sb, ProveeduriaMenuAccess access)
        {
            if (!access.ShowCurvas)
            {
                return;
            }

            sb.Append(@"<div id=""menu-proveeduria-curvas"" data-kt-menu-trigger=""click"" class=""menu-item menu-accordion"">");
            sb.Append(@"<span class=""menu-link""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Curvas</span> <span class=""menu-arrow""></span> </span>");
            sb.Append(@"<div class=""menu-sub menu-sub-accordion"">");
            if (access.ShowCurvasCatalogo)
            {
                sb.Append(@"<div id=""menu-proveeduria-curvas-catalogo"" class=""menu-item""> <a class=""menu-link"" href=""/Proveeduria/Curvas/Catalogo""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Catálogo de Curvas</span> </a> </div>");
            }
            if (access.ShowCurvasSiembra)
            {
                sb.Append(@"<div id=""menu-proveeduria-curvas-siembra"" class=""menu-item""> <a class=""menu-link"" href=""/Proveeduria/Curvas/Siembra""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Siembra de Curvas</span> </a> </div>");
            }
            if (access.ShowCurvasHuecosCopetes)
            {
                sb.Append(@"<div id=""menu-proveeduria-curvas-huecos-copetes"" class=""menu-item""> <a class=""menu-link"" href=""/Activos/Curvas/HuecosCopetes""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Huecos y Copetes</span> </a> </div>");
            }
            sb.Append(@"</div>");
            sb.Append(@"</div>");
        }

        private static void AppendProveedores(StringBuilder sb)
        {
            sb.Append(@"<div id=""menu-proveeduria-proveedores"" class=""menu-item""> <a class=""menu-link"" href=""/Activos/Proveedores""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Proveedores</span> </a> </div>");
        }

        private static void AppendOrdenesCompra(StringBuilder sb, ProveeduriaMenuAccess access)
        {
            if (!access.ShowOrdenesCompra)
            {
                return;
            }

            sb.Append(@"<div id=""menu-proveeduria-ordenes-compra"" data-kt-menu-trigger=""click"" class=""menu-item menu-accordion"">");
            sb.Append(@"<span class=""menu-link""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Órdenes de compra</span> <span class=""menu-arrow""></span> </span>");
            sb.Append(@"<div class=""menu-sub menu-sub-accordion"">");
            if (access.ShowOrdenesCompraNueva)
            {
                sb.Append(@"<div id=""menu-proveeduria-ordenes-compra-nueva"" class=""menu-item""> <a class=""menu-link"" href=""/Activos/OrdenesCompra/Nueva""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Nueva</span> </a> </div>");
            }
            if (access.ShowOrdenesCompraReporte)
            {
                sb.Append(@"<div id=""menu-proveeduria-ordenes-compra-reporte"" class=""menu-item""> <a class=""menu-link"" href=""/Activos/OrdenesCompra/Reporte""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Reporte</span> </a> </div>");
            }
            sb.Append(@"</div>");
            sb.Append(@"</div>");
        }

        private static void AppendRecepcion(StringBuilder sb, ProveeduriaMenuAccess access)
        {
            if (!access.ShowRecepcion)
            {
                return;
            }

            sb.Append(@"<div id=""menu-proveeduria-recepcion"" data-kt-menu-trigger=""click"" class=""menu-item menu-accordion"">");
            sb.Append(@"<span class=""menu-link""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Recepción</span> <span class=""menu-arrow""></span> </span>");
            sb.Append(@"<div class=""menu-sub menu-sub-accordion"">");
            if (access.ShowRecepcionNueva)
            {
                sb.Append(@"<div id=""menu-proveeduria-recepcion-nueva"" class=""menu-item""> <a class=""menu-link"" href=""/Activos/Recepcion/Nueva""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Nueva</span> </a> </div>");
            }
            if (access.ShowRecepcionReporte)
            {
                sb.Append(@"<div id=""menu-proveeduria-recepcion-reporte"" class=""menu-item""> <a class=""menu-link"" href=""/Activos/Recepcion/Reporte""> <span class=""menu-bullet""> <span class=""bullet bullet-dot""></span> </span> <span class=""menu-title"">Reporte</span> </a> </div>");
            }
            sb.Append(@"</div>");
            sb.Append(@"</div>");
        }

        private static bool HasAccess(IEnumerable<Opciones> opciones, string permissionCode)
            => FindPermission(opciones, permissionCode)?.Permisos?.Acceso == 1;

        public static bool HasOfficialSuperAdminPermission(string permissionCode, bool requireWrite)
        {
            Opciones? option = FindPermission(OfficialSuperAdminPermissions(), permissionCode);
            if (option?.Permisos?.Acceso != 1)
            {
                return false;
            }

            return !requireWrite || option.Permisos.Escritura == 1;
        }

        private static Opciones? FindPermission(IEnumerable<Opciones>? opciones, string permissionCode)
        {
            if (opciones == null)
            {
                return null;
            }

            foreach (Opciones option in opciones)
            {
                if (string.Equals(option.Opcion, permissionCode, StringComparison.OrdinalIgnoreCase))
                {
                    return option;
                }

                Opciones? child = FindPermission(option.Hijos, permissionCode);
                if (child != null)
                {
                    return child;
                }
            }

            return null;
        }

        private static void MergePermission(List<Opciones> target, Opciones official)
        {
            Opciones? existing = target.FirstOrDefault(option =>
                string.Equals(option.Opcion, official.Opcion, StringComparison.OrdinalIgnoreCase));

            if (existing == null)
            {
                target.Add(CloneOption(official));
                return;
            }

            existing.Permisos = new Permisos
            {
                Acceso = Math.Max(existing.Permisos?.Acceso ?? 0, official.Permisos?.Acceso ?? 0),
                Escritura = Math.Max(existing.Permisos?.Escritura ?? 0, official.Permisos?.Escritura ?? 0)
            };

            foreach (Opciones officialChild in official.Hijos)
            {
                MergePermission(existing.Hijos, officialChild);
            }
        }

        private static IEnumerable<Opciones> CloneOptions(IEnumerable<Opciones>? opciones)
        {
            if (opciones == null)
            {
                yield break;
            }

            foreach (Opciones option in opciones)
            {
                yield return CloneOption(option);
            }
        }

        private static Opciones CloneOption(Opciones option)
            => new Opciones
            {
                Opcion = option.Opcion,
                Permisos = new Permisos
                {
                    Acceso = option.Permisos?.Acceso ?? 0,
                    Escritura = option.Permisos?.Escritura ?? 0
                },
                Hijos = CloneOptions(option.Hijos).ToList()
            };

        private static Permisos AccessOnly() => new Permisos { Acceso = 1, Escritura = 0 };

        private static Permisos AccessWrite() => new Permisos { Acceso = 1, Escritura = 1 };
    }

    public sealed class ProveeduriaMenuAccess
    {
        public bool ShowProductosServiciosAbc { get; init; }
        public bool ShowProductosServiciosCatalogos { get; init; }
        public bool ShowProductosServiciosCategorias { get; init; }
        public bool ShowProductosServiciosMarcas { get; init; }
        public bool ShowProductosServiciosUnidades { get; init; }
        public bool ShowProductosServiciosColecciones { get; init; }
        public bool ShowProductosServiciosEtiquetas { get; init; }
        public bool ShowListaPrecios { get; init; }
        public bool ShowKits { get; init; }
        public bool ShowOrdenesCompraNueva { get; init; }
        public bool ShowOrdenesCompraReporte { get; init; }
        public bool ShowRecepcionNueva { get; init; }
        public bool ShowRecepcionReporte { get; init; }
        public bool ShowCurvasCatalogo { get; init; }
        public bool ShowCurvasSiembra { get; init; }
        public bool ShowCurvasHuecosCopetes { get; init; }
        public bool ShowProductosServicios => ShowProductosServiciosAbc || ShowProductosServiciosCatalogos || ShowListaPrecios || ShowKits;
        public bool ShowOrdenesCompra => ShowOrdenesCompraNueva || ShowOrdenesCompraReporte;
        public bool ShowRecepcion => ShowRecepcionNueva || ShowRecepcionReporte;
        public bool ShowCurvas => ShowCurvasCatalogo || ShowCurvasSiembra || ShowCurvasHuecosCopetes;
        public bool ShowModule => ShowProductosServicios || ShowOrdenesCompra || ShowRecepcion || ShowCurvas;
    }
}
