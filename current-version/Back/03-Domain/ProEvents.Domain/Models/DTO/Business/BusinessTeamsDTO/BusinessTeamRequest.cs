using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;

public class BusinessTeamRequest
{
    [Required, StringLength(80, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;
    [StringLength(255)]
    public string? Description { get; set; }
    [Required]
    public Guid UnitId { get; set; }

    /// <summary>Obrigatória na alteração.</summary>
    public byte[]? Version { get; set; }
}
