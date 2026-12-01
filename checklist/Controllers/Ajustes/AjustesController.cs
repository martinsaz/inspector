using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json;
using System.Text.Json.Nodes;
using checklist.Clases;

namespace checklist.Controllers.Ajustes
{
    [Authorize]
    [Route("[controller]")]
    public class AjustesController : Controller
    {
        private const string ConfiguracionComercialPermission = "06005000";
        private const string SuperAdminRoleCookie = "chkRoleName";

        [HttpGet("AjustesPvPorTienda")]
        public IActionResult AjustesPvPorTienda()
        {
            if (!HasPermission(requireWrite: false)) return Forbid();
            ViewBag.CanWrite = HasPermission(requireWrite: true);
            return View();
        }

        [HttpGet("FormasPago")]
        public IActionResult FormasPago()
        {
            if (!HasPermission(requireWrite: false)) return Forbid();
            ViewBag.CanWrite = HasPermission(requireWrite: true);
            return View();
        }

        private bool HasPermission(bool requireWrite)
        {
            if (string.Equals(Request.Cookies[SuperAdminRoleCookie]?.Trim(), "SuperAdmin", StringComparison.OrdinalIgnoreCase) &&
                ProveeduriaMenuBuilder.HasOfficialSuperAdminPermission(ConfiguracionComercialPermission, requireWrite))
                return true;

            try
            {
                string serialized = Request.Cookies["prmmnu"] ?? string.Empty;
                JsonNode? permission = string.IsNullOrWhiteSpace(serialized) ? null : FindPermission(JsonNode.Parse(serialized));
                int access = permission?["Permisos"]?["Acceso"]?.GetValue<int>() ?? permission?["permisos"]?["acceso"]?.GetValue<int>() ?? 0;
                int write = permission?["Permisos"]?["Escritura"]?.GetValue<int>() ?? permission?["permisos"]?["escritura"]?.GetValue<int>() ?? 0;
                return access == 1 && (!requireWrite || write == 1);
            }
            catch (JsonException) { return false; }
        }

        private static JsonNode? FindPermission(JsonNode? node)
        {
            if (node is JsonArray array)
            {
                foreach (JsonNode? child in array)
                {
                    JsonNode? match = FindPermission(child);
                    if (match != null) return match;
                }
                return null;
            }
            if (node is not JsonObject obj) return null;
            string option = obj["Opcion"]?.GetValue<string>() ?? obj["opcion"]?.GetValue<string>() ?? string.Empty;
            return string.Equals(option, ConfiguracionComercialPermission, StringComparison.OrdinalIgnoreCase)
                ? obj
                : FindPermission(obj["Hijos"] ?? obj["hijos"]);
        }
    }
}
