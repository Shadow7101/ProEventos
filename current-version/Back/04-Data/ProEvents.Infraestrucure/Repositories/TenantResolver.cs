using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure.Repositories;

internal static class TenantResolver
{
    /// <summary>Novos registros pertencem ao Tenant de quem os cria.</summary>
    public static async Task<byte> GetTenantId(this AppDbContext context, Guid userId, CancellationToken cancellationToken)
    {
        var tenantId = await context.Users.Where(x => x.Id == userId).Select(x => (byte?)x.TenantId).FirstOrDefaultAsync(cancellationToken);
        return tenantId ?? (byte)ProtectedAccounts.DefaultTenantId;
    }
}
