using ProEvents.Domain.Models.Entities.Common;
using ProEvents.Domain.Models.More;

namespace ProEvents.Infraestrucure.Repositories;

internal static class Concurrency
{
    /// <summary>
    /// Recusa a alteração feita sobre uma leitura antiga. A coluna rowversion cobre o que for gravado
    /// entre esta conferência e o SaveChanges.
    /// </summary>
    public static void EnsureVersion(this IVersioned entity, byte[]? version)
    {
        if (version == null)
            throw new BusinessException("Informe a versão do registro. Recarregue a tela.");
        if (!entity.RowVersion.AsSpan().SequenceEqual(version))
            throw new ConcurrencyException();
    }
}
