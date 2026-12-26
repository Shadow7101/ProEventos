using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Security.ScopesDTO;

public class ScopeRequest
{
    [Required, StringLength(100)]
    public string Name { get; set; } = string.Empty;
    [StringLength(256)]
    public string? Description { get; set; }
}
