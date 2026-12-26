using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Interfaces.Repositories.Business;
using ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;
using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure.Repositories.Business;

public class BusinessTeamRepository : IBusinessTeamsRepository
{
    private readonly AppDbContext _context;
    public BusinessTeamRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Guid> Create(BusinessTeamRequest request, Guid createdById, CancellationToken cancellationToken)
    {
        var tenantId = await _context.GetTenantId(createdById, cancellationToken);
        await Validate(null, request, tenantId, cancellationToken);

        var entity = new BusinessTeam
        {
            Id = Guid.NewGuid(),
            TenantId = tenantId,
            CreatedAt = DateTime.UtcNow,
            CreatedById = createdById
        };
        Apply(entity, request);

        _context.BusinessTeams.Add(entity);
        await _context.SaveChangesAsync(cancellationToken);
        return entity.Id;
    }

    public async Task Update(Guid Id, BusinessTeamRequest request, Guid updatedById, CancellationToken cancellationToken)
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

        await _context.UserTeams.Forbid(x => x.BusinessTeamId == Id && !x.User!.IsDeleted,
            "A equipe possui usuários vinculados.", cancellationToken);

        entity.IsDeleted = true;
        entity.DeletedAt = DateTime.UtcNow;
        entity.DeletedById = deletedById;

        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task<PagedResult<BusinessTeamShort>> GetAll(ListQuery query, CancellationToken cancellationToken)
    {
        var items = _context.VisibleTeams(query.RequireScope()).AsNoTracking();
        if (query.Term is { } term)
            items = items.Where(x => x.Name.Contains(term) || x.Unit!.Name.Contains(term));

        return await items
            .OrderBy(x => x.Name).ThenBy(x => x.Id)
            .Select(x => new BusinessTeamShort
            {
                Id = x.Id,
                Name = x.Name,
                UnitName = x.Unit!.Name,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName
            })
            .ToPage(query, cancellationToken);
    }

    public async Task<BusinessTeamResponse?> GetById(Guid Id, CancellationToken cancellationToken)
    {
        return await _context.BusinessTeams
            .AsNoTracking()
            .Where(x => x.Id == Id && !x.IsDeleted)
            .Select(x => new BusinessTeamResponse
            {
                Id = x.Id,
                Version = x.RowVersion,
                Name = x.Name,
                Description = x.Description,
                UnitId = x.UnitId,
                UnitName = x.Unit!.Name,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName,
                UpdatedAt = x.UpdatedAt,
                UpdatedByName = x.UpdatedBy == null ? null : x.UpdatedBy!.FirstName + " " + x.UpdatedBy!.LastName
            })
            .FirstOrDefaultAsync(cancellationToken);
    }

    private async Task<BusinessTeam> Find(Guid Id, CancellationToken cancellationToken)
        => await _context.BusinessTeams.FirstOrDefaultAsync(x => x.Id == Id && !x.IsDeleted, cancellationToken)
            ?? throw new NotFoundException("BusinessTeam not found");

    private static void Apply(BusinessTeam entity, BusinessTeamRequest request)
    {
        entity.Name = request.Name.Trim();
        entity.Description = request.Description ?? string.Empty; // coluna NOT NULL
        entity.UnitId = request.UnitId;
    }

    private async Task Validate(Guid? Id, BusinessTeamRequest request, byte tenantId, CancellationToken cancellationToken)
    {
        await _context.BusinessUnits.Require(x => x.Id == request.UnitId && x.TenantId == tenantId && !x.IsDeleted,
            "Unidade inexistente.", cancellationToken);

        var name = request.Name.Trim();
        await _context.BusinessTeams.Forbid(x => x.Id != Id && x.UnitId == request.UnitId && x.Name == name && !x.IsDeleted,
            "Já existe uma equipe com este nome na unidade.", cancellationToken);
    }
}
