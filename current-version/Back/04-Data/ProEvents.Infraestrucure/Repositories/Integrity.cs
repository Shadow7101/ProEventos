using System.Linq.Expressions;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure.Repositories;

/// <summary>Regras de integridade que o banco não garante sozinho (exclusão lógica e Tenant).</summary>
internal static class Integrity
{
    /// <summary>A referência precisa existir: não excluída e do mesmo Tenant, conforme o predicado.</summary>
    public static async Task Require<T>(this IQueryable<T> set, Expression<Func<T, bool>> predicate, string message, CancellationToken cancellationToken)
    {
        if (!await set.AnyAsync(predicate, cancellationToken))
            throw new BusinessException(message);
    }

    /// <summary>Não pode haver registro nesta condição (duplicado ou dependente).</summary>
    public static async Task Forbid<T>(this IQueryable<T> set, Expression<Func<T, bool>> predicate, string message, CancellationToken cancellationToken)
    {
        if (await set.AnyAsync(predicate, cancellationToken))
            throw new BusinessException(message);
    }
}