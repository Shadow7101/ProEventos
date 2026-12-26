using System.ComponentModel.DataAnnotations;

namespace ProEvents.API.Security;

public class JwtOptions
{
    public const string SectionName = "Jwt";

    [Required] public string Issuer { get; set; } = "ProEvents.Api";
    [Required] public string Audience { get; set; } = "ProEvents.App";

    /// <summary>Segredo HMAC. Nunca versionar: use user-secrets ou a variável Jwt__Key.</summary>
    [Required, MinLength(32)] public string Key { get; set; } = string.Empty;

    [Range(1, 120)] public int AccessTokenMinutes { get; set; } = 15;
    [Range(1, 90)] public int RefreshTokenDays { get; set; } = 7;
}
