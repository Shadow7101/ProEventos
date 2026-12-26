using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Security.ResourcesDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Security;

public interface IResourcesRepository : IGenericRepository<ResourceRequest, ResourceResponse, ResourceShort>
{

}
