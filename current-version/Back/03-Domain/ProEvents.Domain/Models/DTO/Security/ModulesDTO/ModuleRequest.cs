using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Security.ModulesDTO;

public class ModuleRequest
{
    [Required, StringLength(80, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;
    [StringLength(255)]
    public string? Description { get; set; }
    [StringLength(50)]
    public string? Icon { get; set; }
    public int DisplayOrder { get; set; }

    /// <summary>Obrigatória na alteração.</summary>
    public byte[]? Version { get; set; }
}
