using ProEvents.Domain.Interfaces.Repositories.Business;
using ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;
using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;
using ProEvents.Domain.Models.DTO.Common;

namespace ProEvents.Infraestrucure.Repositories.Business;

public class BusinessUnitRepository : IBusinessUnitsRepository
{
    private readonly AppDbContext _context;
    public BusinessUnitRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Create(BusinessUnitRequest request, Guid createdById, CancellationToken cancellationToken)
    {
        var tenantId = await _context.GetTenantId(createdById, cancellationToken);
        await Validate(null, request, tenantId, cancellationToken);

        var entity = new BusinessUnit
        {
            Id = Guid.NewGuid(),
            TenantId = tenantId,
            CreatedAt = DateTime.UtcNow,
            CreatedById = createdById
        };
        Apply(entity, request);

        _context.BusinessUnits.Add(entity);
        await _context.SaveChangesAsync(cancellationToken);
        return entity.Id;
    }

    public async Task Update(Guid Id, BusinessUnitRequest request, Guid updatedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        entity.EnsureVersion(request.Version);
        await Validate(Id, request, entity.TenantId, cancellationToken);

        Apply(entity, request);
        entity.UpdatedAt = DateTime.UtcNow;
        entity.UpdatedById = updatedById;

        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task Delete(Guid Id, Guid deletedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);

        await _context.BusinessTeams.Forbid(x => x.UnitId == Id && !x.IsDeleted,
            "A unidade possui equipes. Exclua ou mova as equipes antes.", cancellationToken);
        await _context.UserUnits.Forbid(x => x.UnitId == Id && !x.User!.IsDeleted,
            "A unidade possui usuários vinculados.", cancellationToken);

        entity.IsDeleted = true;
        entity.DeletedAt = DateTime.UtcNow;
        entity.DeletedById = deletedById;

        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task<PagedResult<BusinessUnitShort>> GetAll(ListQuery query, CancellationToken cancellationToken)
    {
        var items = _context.VisibleUnits(query.RequireScope()).AsNoTracking();
        if (query.Term is { } term)
            items = items.Where(x => x.Name.Contains(term));

        return await items
            .OrderBy(x => x.Name).ThenBy(x => x.Id)
            .Select(x => new BusinessUnitShort
            {
                Id = x.Id,
                Name = x.Name,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName
            })
            .ToPage(query, cancellationToken);
    }

    public async Task<BusinessUnitResponse?> GetById(Guid Id, CancellationToken cancellationToken)
    {
        return await _context.BusinessUnits
            .AsNoTracking()
            .Where(x => x.Id == Id && !x.IsDeleted)
            .Select(x => new BusinessUnitResponse
            {
                Id = x.Id,
                Version = x.RowVersion,
                Name = x.Name,
                Description = x.Description,
                Teams = _context.BusinessTeams.Where(t => t.UnitId == x.Id && !t.IsDeleted).Select(t => new ItemDTO { Id = t.Id, Name = t.Name }).ToList(),
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName,
                UpdatedAt = x.UpdatedAt,
                UpdatedByName = x.UpdatedBy == null ? null : x.UpdatedBy!.FirstName + " " + x.UpdatedBy!.LastName
            })
            .FirstOrDefaultAsync(cancellationToken);
    }

    private async Task<BusinessUnit> Find(Guid Id, CancellationToken cancellationToken)
        => await _context.BusinessUnits.FirstOrDefaultAsync(x => x.Id == Id && !x.IsDeleted, cancellationToken)
            ?? throw new NotFoundException("BusinessUnit not found");

    private static void Apply(BusinessUnit entity, BusinessUnitRequest request)
    {
        entity.Name = request.Name.Trim();
        entity.Description = request.Description ?? string.Empty; // coluna NOT NULL
    }

    private Task Validate(Guid? Id, BusinessUnitRequest request, byte tenantId, CancellationToken cancellationToken)
    {
        var name = request.Name.Trim();
        return _context.BusinessUnits.Forbid(x => x.Id != Id && x.TenantId == tenantId && x.Name == name && !x.IsDeleted,
            "Já existe uma unidade com este nome.", cancellationToken);
    }
}
