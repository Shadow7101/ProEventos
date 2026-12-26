using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Business.BusinessTeamsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Business;

public interface IBusinessTeamsRepository : IGenericRepository<BusinessTeamRequest, BusinessTeamResponse, BusinessTeamShort>
{

}
