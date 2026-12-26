using System.ComponentModel.DataAnnotations;

namespace ProEvents.Domain.Models.DTO.Events.EventsDTO;

public class EventRequest : IValidatableObject
{
    [Required(ErrorMessage = "Informe o tema."), StringLength(100, MinimumLength = 4, ErrorMessage = "O tema deve ter de 4 a 100 caracteres.")]
    public string Name { get; set; } = string.Empty;

    [StringLength(1000)]
    public string? Description { get; set; }

    [Required(ErrorMessage = "Informe o local."), StringLength(150, MinimumLength = 2)]
    public string Location { get; set; } = string.Empty;

    [Required(ErrorMessage = "Informe a data do evento.")]
    public DateTime? StartDate { get; set; }

    public DateTime? EndDate { get; set; }

    [Range(1, 120000, ErrorMessage = "A quantidade de pessoas deve ficar entre 1 e 120000.")]
    public int Capacity { get; set; }

    [StringLength(500), Url(ErrorMessage = "Informe um endereço de imagem válido.")]
    public string? ImageUrl { get; set; }

    [StringLength(120), EmailAddress(ErrorMessage = "Informe um e-mail válido.")]
    public string? ContactEmail { get; set; }

    [StringLength(20)]
    public string? ContactPhone { get; set; }

    /// <summary>Obrigatória na alteração.</summary>
    public byte[]? Version { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (EndDate < StartDate)
            yield return new ValidationResult("O término não pode ser antes do início.", [nameof(EndDate)]);
    }
}
