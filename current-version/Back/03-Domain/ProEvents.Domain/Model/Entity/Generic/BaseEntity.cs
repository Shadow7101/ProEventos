using ProEvents.Domain.Model.Entity.Security;

namespace ProEvents.Domain.Model.Entity.Generic;

public abstract class BaseEntity 
{
    public DateTime CreatedAt { get; set; }
    public Guid CreatedById { get; set; }
    public User? CreatedBy { get; set; }

    public DateTime? UpdatedAt { get; set; }
    public Guid? UpdatedById { get; set; }
    public User? UpdatedBy { get; set; }

    public DateTime? DeletedAt { get; set; }
    public Guid? DeletedById { get; set; }
    public User? DeletedBy { get; set; }

    public bool IsDeleted { get; set; } = false;
    public bool IsActive { get; set; } = true;
    public byte[] RowVersion { get; set; } = [];

    public byte TenantId { get; set; }
    public Tenant? Tenant { get; set; }
}
