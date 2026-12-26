namespace ProEvents.Domain.Models.Entities.Common;

/// <summary>Cadastro com controle de concorrência: a versão muda a cada gravação (rowversion).</summary>
public interface IVersioned
{
    byte[] RowVersion { get; set; }
}
