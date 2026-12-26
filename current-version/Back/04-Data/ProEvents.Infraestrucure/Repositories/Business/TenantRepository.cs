using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Interfaces.Repositories.Business;
using ProEvents.Domain.Models.DTO.Business.TenantsDTO;
using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure.Repositories.Business;

public class TenantRepository : ITenantsRepository
{
    private readonly AppDbContext _context;
    public TenantRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<byte> Create(TenantRequest request, Guid createdById, CancellationToken cancellationToken)
    {
        var entity = new Tenant();
        Apply(entity, request);

        _context.Tenants.Add(entity);
        await _context.SaveChangesAsync(cancellationToken);
        return entity.Id;
    }

    public async Task Update(byte Id, TenantRequest request, Guid updatedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        if (entity.IsActive && !request.IsActive)
            await EnsureWithoutUsers(Id, cancellationToken);
        Apply(entity, request);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task Delete(byte Id, Guid deletedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        await EnsureWithoutUsers(Id, cancellationToken);
        entity.IsActive = false; // Tenant não tem exclusão lógica própria: é desativado

        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task<PagedResult<TenantShort>> GetAll(ListQuery query, CancellationToken cancellationToken)
    {
        var items = _context.VisibleTenants(query.RequireScope()).AsNoTracking();
        if (query.Term is { } term)
            items = items.Where(x => x.Name.Contains(term) || x.TradeName.Contains(term) || x.Document.Contains(term));

        return await items
            .OrderBy(x => x.Name).ThenBy(x => x.Id)
            .Select(x => new TenantShort
            {
                Id = x.Id,
                Name = x.Name,
                TradeName = x.TradeName,
                IsActive = x.IsActive
            })
            .ToPage(query, cancellationToken);
    }

    public async Task<TenantResponse?> GetById(byte Id, CancellationToken cancellationToken)
    {
        return await _context.Tenants
            .AsNoTracking()
            .Where(x => x.Id == Id)
            .Select(x => new TenantResponse
            {
                Id = x.Id,
                Name = x.Name,
                TradeName = x.TradeName,
                Document = x.Document,
                LogoUrl = x.LogoUrl,
                PrimaryColor = x.PrimaryColor,
                SecondaryColor = x.SecondaryColor,
                IsActive = x.IsActive
            })
            .FirstOrDefaultAsync(cancellationToken);
    }

    private Task EnsureWithoutUsers(byte Id, CancellationToken cancellationToken)
        => _context.Users.Forbid(x => x.TenantId == Id && !x.IsDeleted, "A empresa possui usuários e não pode ser desativada.", cancellationToken);

    private async Task<Tenant> Find(byte Id, CancellationToken cancellationToken)
        => await _context.Tenants.FirstOrDefaultAsync(x => x.Id == Id, cancellationToken)
            ?? throw new NotFoundException("Tenant not found");

    private static void Apply(Tenant entity, TenantRequest request)
    {
        entity.Name = request.Name;
        entity.TradeName = request.TradeName;
        entity.Document = request.Document;
        entity.LogoUrl = request.LogoUrl;
        entity.PrimaryColor = request.PrimaryColor;
        entity.SecondaryColor = request.SecondaryColor;
        entity.IsActive = request.IsActive;
    }
}
