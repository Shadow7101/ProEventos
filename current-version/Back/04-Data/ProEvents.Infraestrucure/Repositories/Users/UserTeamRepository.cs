using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Interfaces.Repositories.Users;
using ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;
using ProEvents.Domain.Models.Entities.Users;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure.Repositories.Users;

public class UserTeamRepository : IUserTeamsRepository
{
    private readonly AppDbContext _context;
    public UserTeamRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<UserTeamKey> Create(UserTeamRequest request, Guid createdById, CancellationToken cancellationToken)
    {
        var id = new UserTeamKey(request.UserId, request.BusinessTeamId);
        await EnsureReferences(id, createdById, cancellationToken);
        await EnsureNotDuplicated(id, cancellationToken);

        _context.UserTeams.Add(NewEntity(id, createdById));
        await _context.SaveChangesAsync(cancellationToken);
        return id;
    }

    /// <summary>Como todos os campos fazem parte da chave, alterar significa trocar a associação.</summary>
    public async Task Update(UserTeamKey Id, UserTeamRequest request, Guid updatedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        var newId = new UserTeamKey(request.UserId, request.BusinessTeamId);
        if (newId == Id)
            return;

        await EnsureReferences(newId, updatedById, cancellationToken);
        await EnsureNotDuplicated(newId, cancellationToken);
        _context.UserTeams.Remove(entity);
        _context.UserTeams.Add(NewEntity(newId, updatedById));
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task Delete(UserTeamKey Id, Guid deletedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        _context.UserTeams.Remove(entity);
        await _context.SaveChangesAsync(cancellationToken);
    }

    public async Task<PagedResult<UserTeamShort>> GetAll(ListQuery query, CancellationToken cancellationToken)
    {
        var items = _context.VisibleUserTeams(query.RequireScope()).AsNoTracking();
        if (query.LinkedId is { } businessTeamId)
            items = items.Where(x => x.BusinessTeamId == businessTeamId);
        if (query.Term is { } term)
            items = items.Where(x => (x.User!.FirstName + " " + x.User!.LastName).Contains(term) || x.BusinessTeam!.Name.Contains(term));

        return await items
            .OrderBy(x => x.User!.FirstName).ThenBy(x => x.UserId).ThenBy(x => x.BusinessTeamId)
            .Select(x => new UserTeamShort
            {
                UserId = x.UserId,
                UserName = x.User!.FirstName + " " + x.User!.LastName,
                BusinessTeamId = x.BusinessTeamId,
                BusinessTeamName = x.BusinessTeam!.Name,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName
            })
            .ToPage(query, cancellationToken);
    }

    public async Task<UserTeamResponse?> GetById(UserTeamKey Id, CancellationToken cancellationToken)
    {
        return await _context.UserTeams
            .AsNoTracking()
            .Where(x => x.UserId == Id.UserId && x.BusinessTeamId == Id.BusinessTeamId)
            .Select(x => new UserTeamResponse
            {
                UserId = x.UserId,
                UserName = x.User!.FirstName + " " + x.User!.LastName,
                BusinessTeamId = x.BusinessTeamId,
                BusinessTeamName = x.BusinessTeam!.Name,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName
            })
            .FirstOrDefaultAsync(cancellationToken);
    }

    private async Task<UserTeam> Find(UserTeamKey Id, CancellationToken cancellationToken)
        => await _context.UserTeams.FirstOrDefaultAsync(x => x.UserId == Id.UserId && x.BusinessTeamId == Id.BusinessTeamId, cancellationToken)
            ?? throw new NotFoundException("UserTeam not found");

    private async Task EnsureReferences(UserTeamKey Id, Guid currentUserId, CancellationToken cancellationToken)
    {
        var tenantId = await _context.GetTenantId(currentUserId, cancellationToken);
        await _context.Users.Require(x => x.Id == Id.UserId && x.TenantId == tenantId && !x.IsDeleted,
            "Usuário inexistente.", cancellationToken);
        await _context.BusinessTeams.Require(x => x.Id == Id.BusinessTeamId && x.TenantId == tenantId && !x.IsDeleted,
            "Equipe inexistente.", cancellationToken);
    }

    private async Task EnsureNotDuplicated(UserTeamKey Id, CancellationToken cancellationToken)
    {
        if (await _context.UserTeams.AnyAsync(x => x.UserId == Id.UserId && x.BusinessTeamId == Id.BusinessTeamId, cancellationToken))
            throw new BusinessException("Associação já cadastrada.");
    }

    private static UserTeam NewEntity(UserTeamKey Id, Guid createdById) => new()
    {
        UserId = Id.UserId,
        BusinessTeamId = Id.BusinessTeamId,
        CreatedAt = DateTime.UtcNow,
        CreatedById = createdById
    };
}
