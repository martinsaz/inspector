using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using checklist.Clases;
using checklist.Extensions;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace checklist.Controllers.Ventas
{
    [Authorize]
    [Route("[controller]")]
    public class VentasController : Controller
    {
        private const string NuevaPermission = "06001000";
        private const string CotizacionesPermission = "06002000";
        private const string DevolucionesPermission = "06003000";
        private const string PedidosPermission = "06004000";
        private const string ConfiguracionPermission = "06005000";
        private const string SuperAdminRoleCookie = "chkRoleName";
        private readonly IHttpClientFactory _clients;
        private readonly IConfiguration _configuration;

        public VentasController(IHttpClientFactory clients, IConfiguration configuration)
        {
            _clients = clients; _configuration = configuration;
        }

        [HttpGet("Nueva")]
        public IActionResult Nueva()
        {
            if (!HasPermission(NuevaPermission, false)) return Forbid();
            ViewBag.CanWrite = HasPermission(NuevaPermission, true);
            ViewBag.CanConfigure = HasPermission(ConfiguracionPermission, true);
            return View();
        }

        [HttpGet("Devoluciones")]
        public IActionResult Devoluciones()
        {
            if (!HasPermission(DevolucionesPermission, false)) return Forbid();
            ViewBag.CanWrite = HasPermission(DevolucionesPermission, true);
            ViewBag.CanConfigure = HasPermission(ConfiguracionPermission, true);
            return View();
        }

        [HttpGet("Cotizaciones")]
        public IActionResult Cotizaciones()
        {
            if (!HasPermission(CotizacionesPermission, false)) return Forbid();
            // Cotizaciones ya es un módulo funcional y FROZEN. Esta ruta conserva
            // la URL comercial solicitada sin duplicar ni alterar su pantalla.
            return RedirectToAction("Reporte", "Cotizaciones");
        }

        [HttpGet("Pedidos")]
        public IActionResult Pedidos()
        {
            if (!HasPermission(PedidosPermission, false)) return Forbid();
            ViewBag.CanWrite = HasPermission(PedidosPermission, true);
            return View();
        }

        [HttpGet("Runtime/{flow}")]
        public Task<IActionResult> Runtime(string flow) => ForwardAsync(HttpMethod.Get, $"runtime/{flow}", flow, false);

        [HttpGet("Opciones/{flow}")]
        public Task<IActionResult> Opciones(string flow) => ForwardAsync(HttpMethod.Get, $"opciones/{flow}", flow, false);

        [HttpGet("Catalogo/{flow}/{kind}")]
        public Task<IActionResult> Catalogo(string flow,string kind) => ForwardAsync(HttpMethod.Get, $"catalogos/{flow}/{kind}", flow, false);

        [HttpGet("ConsultarPedidos")]
        public Task<IActionResult> ConsultarPedidos() => ForwardAsync(HttpMethod.Get, "pedidos", "pedidos", false);

        [HttpGet("ConsultarPedido/{idPedido:guid}")]
        public Task<IActionResult> ConsultarPedido(Guid idPedido) => ForwardAsync(HttpMethod.Get, $"pedidos/{idPedido}", "pedidos", false);

        [HttpGet("CotizacionParaPedido/{idCotizacion:guid}")]
        public Task<IActionResult> CotizacionParaPedido(Guid idCotizacion) => ForwardAsync(HttpMethod.Get, $"pedidos/cotizacion/{idCotizacion}", "pedidos", false);

        [HttpGet("PedidosParaVenta")]
        public Task<IActionResult> PedidosParaVenta() => ForwardAsync(HttpMethod.Get, "ventas/pedidos", "nueva", false);

        [HttpGet("PedidoParaVenta/{idPedido:guid}")]
        public Task<IActionResult> PedidoParaVenta(Guid idPedido) => ForwardAsync(HttpMethod.Get, $"ventas/pedidos/{idPedido}", "nueva", false);

        [HttpGet("BuscarVentas")]
        public Task<IActionResult> BuscarVentas() => ForwardAsync(HttpMethod.Get, "ventas", "devoluciones", false);

        [HttpGet("ConsultarVenta/{idVenta:guid}")]
        public Task<IActionResult> ConsultarVenta(Guid idVenta) => ForwardAsync(HttpMethod.Get, $"ventas/{idVenta}", "devoluciones", false);

        [HttpPost("RegistrarVenta")]
        public Task<IActionResult> RegistrarVenta() => ForwardAsync(HttpMethod.Post, "ventas", "nueva", true);

        [HttpPost("RegistrarPedido")]
        public Task<IActionResult> RegistrarPedido() => ForwardAsync(HttpMethod.Post, "pedidos", "pedidos", true);

        [HttpPost("RegistrarDevolucion")]
        public Task<IActionResult> RegistrarDevolucion() => ForwardAsync(HttpMethod.Post, "devoluciones", "devoluciones", true);

        [HttpPost("CancelarPedido/{idPedido:guid}")]
        public Task<IActionResult> CancelarPedido(Guid idPedido) => ForwardAsync(HttpMethod.Post, $"pedidos/{idPedido}/cancelar", "pedidos", true);

        [HttpGet("PersonalComercial")]
        public Task<IActionResult> PersonalComercial() => ForwardAsync(HttpMethod.Get, "personal", "nueva", false);

        [HttpPost("ConfigurarVendedor")]
        public Task<IActionResult> ConfigurarVendedor() => ForwardAsync(HttpMethod.Post, "personal/capacidad-vendedor", "configuracion", true);

        [HttpPost("RegistrarAsistencia")]
        public Task<IActionResult> RegistrarAsistencia() => ForwardAsync(HttpMethod.Post, "personal/asistencia", "configuracion", true);

        [HttpGet("PoliticaDevolucion")]
        public Task<IActionResult> PoliticaDevolucion() => ForwardAsync(HttpMethod.Get, "configuracion/politica-devolucion", "devoluciones", false);

        [HttpPost("ConfigurarPoliticaDevolucion")]
        public Task<IActionResult> ConfigurarPoliticaDevolucion() => ForwardAsync(HttpMethod.Post, "configuracion/politica-devolucion", "configuracion", true);

        [HttpGet("ConfiguracionSucursales")]
        public Task<IActionResult> ConfiguracionSucursales() => ForwardAsync(HttpMethod.Get, "configuracion/sucursales", "configuracion", false);

        [HttpGet("ConfiguracionCajas")]
        public Task<IActionResult> ConfiguracionCajas() => ForwardAsync(HttpMethod.Get, "configuracion/cajas", "configuracion", false);

        [HttpPost("GuardarCaja")]
        public Task<IActionResult> GuardarCaja() => ForwardAsync(HttpMethod.Post, "configuracion/cajas", "configuracion", true);

        [HttpGet("ConfiguracionMotivosDevolucion")]
        public Task<IActionResult> ConfiguracionMotivosDevolucion() => ForwardAsync(HttpMethod.Get, "configuracion/motivos-devolucion", "configuracion", false);

        [HttpPost("GuardarMotivoDevolucion")]
        public Task<IActionResult> GuardarMotivoDevolucion() => ForwardAsync(HttpMethod.Post, "configuracion/motivos-devolucion", "configuracion", true);

        [HttpGet("ConfiguracionFormasPago")]
        public Task<IActionResult> ConfiguracionFormasPago() => ForwardAsync(HttpMethod.Get, "configuracion/formas-pago", "configuracion", false);

        [HttpPost("GuardarFormaPago")]
        public Task<IActionResult> GuardarFormaPago() => ForwardAsync(HttpMethod.Post, "configuracion/formas-pago", "configuracion", true);

        private async Task<IActionResult> ForwardAsync(HttpMethod method,string path,string flow,bool write)
        {
            string permission=flow.ToLowerInvariant() switch{"nueva"=>NuevaPermission,"cotizaciones"=>CotizacionesPermission,"devoluciones"=>DevolucionesPermission,"pedidos"=>PedidosPermission,"configuracion"=>ConfiguracionPermission,_=>string.Empty};
            if(string.IsNullOrEmpty(permission)||!HasPermission(permission,write))return Forbid();
            List<KeyValuePair<string,string?>> query=new();foreach(var pair in Request.Query)if(!new[]{"idEmpresa","empresaId","tenantId","empresa","empresaKey","cadena","connectionString","server","database","password"}.Contains(pair.Key,StringComparer.OrdinalIgnoreCase))foreach(string? value in pair.Value)query.Add(new(pair.Key,value));
            string idEmpresa=ResolveIdEmpresa();query.Add(new("idEmpresa",idEmpresa));
            using HttpRequestMessage message=new(method,$"{Utilerias.UrlBase}api/Comercial/{path}{QueryString.Create(query).ToUriComponent()}");AddSignedTenantHeaders(message,idEmpresa);
            if(method!=HttpMethod.Get&&method!=HttpMethod.Head){message.Content=new StreamContent(Request.Body);if(!string.IsNullOrWhiteSpace(Request.ContentType))message.Content.Headers.ContentType=System.Net.Http.Headers.MediaTypeHeaderValue.Parse(Request.ContentType);}
            using HttpClient client=_clients.CreateClient();using HttpResponseMessage response=await client.SendAsync(message,HttpCompletionOption.ResponseHeadersRead);string content=await response.Content.ReadAsStringAsync();
            return new ContentResult{Content=string.IsNullOrWhiteSpace(content)?"{}":content,ContentType=response.Content.Headers.ContentType?.ToString()??"application/json",StatusCode=(int)response.StatusCode};
        }

        private void AddSignedTenantHeaders(HttpRequestMessage request,string empresaId)
        {
            string empresa=ResolveSessionValue("empresa")??User.FindFirstValue(ClaimTypes.Sid)??"";string user=User.FindFirstValue(ClaimTypes.NameIdentifier)?.Trim()??"";string timestamp=DateTimeOffset.UtcNow.ToString("O");string secret=_configuration["fireBdata:fireClave"]??"";
            string payload=string.Join('\n',empresaId.Trim(),empresa.Trim().ToUpperInvariant(),user,timestamp);using HMACSHA256 hmac=new(Encoding.UTF8.GetBytes(secret));string signature=Convert.ToBase64String(hmac.ComputeHash(Encoding.UTF8.GetBytes(payload)));
            request.Headers.TryAddWithoutValidation("X-ProductosServicios-Proxy-EmpresaId",empresaId);request.Headers.TryAddWithoutValidation("X-ProductosServicios-Proxy-Empresa",empresa);request.Headers.TryAddWithoutValidation("X-ProductosServicios-Proxy-UsuarioId",user);request.Headers.TryAddWithoutValidation("X-ProductosServicios-Proxy-Timestamp",timestamp);request.Headers.TryAddWithoutValidation("X-ProductosServicios-Proxy-Signature",signature);
        }

        private string ResolveIdEmpresa()=>NormalizeEmpresaId(ResolveSessionValue("idEmpresa"))??NormalizeEmpresaId(User.FindFirstValue(ClaimTypes.SerialNumber))??"";
        private string? ResolveSessionValue(string key){string? raw=HttpContext.Session.GetString(key);if(!string.IsNullOrWhiteSpace(raw))return NormalizeSerializedValue(raw);string? serialized=HttpContext.Session.GetObject<string>(key);return string.IsNullOrWhiteSpace(serialized)?null:NormalizeSerializedValue(serialized);}
        private static string? NormalizeEmpresaId(string? value){string? normalized=NormalizeSerializedValue(value);return Guid.TryParse(normalized,out Guid id)&&id!=Guid.Empty?id.ToString():null;}
        private static string? NormalizeSerializedValue(string? value){if(string.IsNullOrWhiteSpace(value))return null;string current=value.Trim();for(int i=0;i<2&&current.Length>=2&&current[0]=='"'&&current[^1]=='"';i++){try{current=JsonSerializer.Deserialize<string>(current)?.Trim()??current.Trim('"');}catch(JsonException){current=current.Trim('"');}}return string.IsNullOrWhiteSpace(current)?null:current;}

        private bool HasPermission(string code, bool requireWrite)
        {
            if (IsSuperAdminSession() &&
                ProveeduriaMenuBuilder.HasOfficialSuperAdminPermission(code, requireWrite))
            {
                return true;
            }

            try
            {
                string serialized = Request.Cookies["prmmnu"] ?? string.Empty;
                JsonNode? permission = string.IsNullOrWhiteSpace(serialized) ? null : FindPermission(JsonNode.Parse(serialized), code);
                int access = permission?["Permisos"]?["Acceso"]?.GetValue<int>() ?? permission?["permisos"]?["acceso"]?.GetValue<int>() ?? 0;
                int write = permission?["Permisos"]?["Escritura"]?.GetValue<int>() ?? permission?["permisos"]?["escritura"]?.GetValue<int>() ?? 0;
                return access == 1 && (!requireWrite || write == 1);
            }
            catch (JsonException) { return false; }
        }

        private bool IsSuperAdminSession()
            => string.Equals(Request.Cookies[SuperAdminRoleCookie]?.Trim(), "SuperAdmin", StringComparison.OrdinalIgnoreCase);

        private static JsonNode? FindPermission(JsonNode? node, string code)
        {
            if (node is JsonArray array)
            {
                foreach (JsonNode? child in array)
                {
                    JsonNode? match = FindPermission(child, code);
                    if (match != null) return match;
                }
                return null;
            }
            if (node is not JsonObject obj) return null;
            string option = obj["Opcion"]?.GetValue<string>() ?? obj["opcion"]?.GetValue<string>() ?? string.Empty;
            return string.Equals(option, code, StringComparison.OrdinalIgnoreCase) ? obj : FindPermission(obj["Hijos"] ?? obj["hijos"], code);
        }
    }
}
