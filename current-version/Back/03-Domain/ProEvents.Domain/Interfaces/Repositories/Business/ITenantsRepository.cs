using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Business.TenantsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Business;

public interface ITenantsRepository : IGenericRepository<TenantRequest, TenantResponse, TenantShort, byte>
{

}
