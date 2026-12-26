using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Business.BusinessUnitsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Business;

public interface IBusinessUnitsRepository : IGenericRepository<BusinessUnitRequest, BusinessUnitResponse, BusinessUnitShort>
{

}
