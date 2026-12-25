using ProEvents.Domain.Model.Entity.Generic;

namespace ProEvents.Domain.Model.Entity.Security;


/// <summary>
/// Usuário
/// </summary>
public class User : BaseEntity, IGuidEntity
{
    public Guid Id { get; set; }
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Position { get; set; } = string.Empty;


    /// <summary>Senha temporária (recuperação/redefinição por admin): o usuário precisa trocá-la antes de usar o sistema.</summary>
    public bool MustChangePassword { get; set; }

    /// <summary>Tentativas consecutivas de login com senha inválida (zera no login bem-sucedido).</summary>
    public int FailedLoginAttempts { get; set; }

    /// <summary>Conta bloqueada até esta data (UTC) por excesso de tentativas inválidas.</summary>
    public DateTime? LockoutEnd { get; set; }

    public DateTime? LastLoginAt { get; set; }

    /// <summary>Muda sempre que a senha é alterada; tokens de acesso emitidos antes da troca deixam de ser aceitos.</summary>
    public Guid SecurityStamp { get; set; } = Guid.NewGuid();

    public ICollection<UserToken> Tokens { get; set; } = [];

    public string FullName => $"{FirstName} {LastName}".Trim();

    public bool IsLockedOut(DateTime utcNow) => LockoutEnd.HasValue && LockoutEnd.Value > utcNow;
}
