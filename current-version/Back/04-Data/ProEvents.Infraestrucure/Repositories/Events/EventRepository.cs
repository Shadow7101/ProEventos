using ProEvents.Domain.Interfaces.Repositories.Events;
using ProEvents.Domain.Models.DTO.Common;
using ProEvents.Domain.Models.DTO.Events.EventsDTO;
using ProEvents.Domain.Models.Entities.Events;
using ProEvents.Domain.Models.More;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure.Repositories.Events;

public class EventRepository(AppDbContext context) : IEventsRepository
{
    public async Task<Guid> Create(EventRequest request, Guid createdById, CancellationToken cancellationToken)
    {
        var entity = new Event
        {
            Id = Guid.NewGuid(),
            TenantId = await context.GetTenantId(createdById, cancellationToken),
            CreatedAt = DateTime.UtcNow,
            CreatedById = createdById
        };
        Apply(entity, request);

        context.Events.Add(entity);
        await context.SaveChangesAsync(cancellationToken);
        return entity.Id;
    }

    public async Task Update(Guid Id, EventRequest request, Guid updatedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        entity.EnsureVersion(request.Version);

        Apply(entity, request);
        entity.UpdatedAt = DateTime.UtcNow;
        entity.UpdatedById = updatedById;

        await context.SaveChangesAsync(cancellationToken);
    }

    public async Task Delete(Guid Id, Guid deletedById, CancellationToken cancellationToken)
    {
        var entity = await Find(Id, cancellationToken);
        entity.IsDeleted = true;
        entity.DeletedAt = DateTime.UtcNow;
        entity.DeletedById = deletedById;

        await context.SaveChangesAsync(cancellationToken);
    }

    public async Task<PagedResult<EventShort>> GetAll(ListQuery query, CancellationToken cancellationToken)
    {
        var items = context.VisibleEvents(query.RequireScope()).AsNoTracking();
        if (query.Term is { } term)
            items = items.Where(x => x.Name.Contains(term) || x.Location.Contains(term));

        return await items
            .OrderByDescending(x => x.StartDate).ThenBy(x => x.Id)
            .Select(x => new EventShort
            {
                Id = x.Id,
                Name = x.Name,
                Location = x.Location,
                StartDate = x.StartDate,
                Capacity = x.Capacity,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName
            })
            .ToPage(query, cancellationToken);
    }

    public async Task<EventResponse?> GetById(Guid Id, CancellationToken cancellationToken)
        => await context.Events
            .AsNoTracking()
            .Where(x => x.Id == Id && !x.IsDeleted)
            .Select(x => new EventResponse
            {
                Id = x.Id,
                Version = x.RowVersion,
                Name = x.Name,
                Description = x.Description,
                Location = x.Location,
                StartDate = x.StartDate,
                EndDate = x.EndDate,
                Capacity = x.Capacity,
                ImageUrl = x.ImageUrl,
                ContactEmail = x.ContactEmail,
                ContactPhone = x.ContactPhone,
                CreatedAt = x.CreatedAt,
                CreatedByName = x.CreatedBy!.FirstName + " " + x.CreatedBy!.LastName,
                UpdatedAt = x.UpdatedAt,
                UpdatedByName = x.UpdatedBy == null ? null : x.UpdatedBy!.FirstName + " " + x.UpdatedBy!.LastName
            })
            .FirstOrDefaultAsync(cancellationToken);

    private async Task<Event> Find(Guid Id, CancellationToken cancellationToken)
        => await context.Events.FirstOrDefaultAsync(x => x.Id == Id && !x.IsDeleted, cancellationToken)
            ?? throw new NotFoundException("Evento não encontrado.");

    private static void Apply(Event entity, EventRequest request)
    {
        entity.Name = request.Name.Trim();
        entity.Description = request.Description?.Trim();
        entity.Location = request.Location.Trim();
        entity.StartDate = request.StartDate!.Value;
        entity.EndDate = request.EndDate;
        entity.Capacity = request.Capacity;
        entity.ImageUrl = request.ImageUrl;
        entity.ContactEmail = request.ContactEmail;
        entity.ContactPhone = request.ContactPhone;
    }
}
