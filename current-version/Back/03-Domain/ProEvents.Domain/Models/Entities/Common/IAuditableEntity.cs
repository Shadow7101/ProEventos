using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.Entities.Users;

namespace ProEvents.Domain.Models.Entities.Common;

public interface IAuditableEntity
{
    Guid Id { get; set; }

    DateTime CreatedAt { get; set; }
    Guid CreatedById { get; set; }
    User? CreatedBy { get; set; }

    DateTime? UpdatedAt { get; set; }
    Guid? UpdatedById { get; set; }
    User? UpdatedBy { get; set; }

    DateTime? DeletedAt { get; set; }
    Guid? DeletedById { get; set; }
    User? DeletedBy { get; set; }

    byte TenantId { get; set; }
    Tenant? Tenant { get; set; }

    bool IsDeleted { get; set; }
}
