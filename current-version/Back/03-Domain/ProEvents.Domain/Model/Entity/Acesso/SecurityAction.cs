namespace ProEvents.Domain.Model.Entity.Acesso;

/// <summary>Ação executável sobre um recurso (List, Read, Create...).</summary>
public class SecurityAction
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; } = null;
}

