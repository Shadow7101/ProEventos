using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Users;

public interface IUserTeamsRepository : IGenericRepository<UserTeamRequest, UserTeamResponse, UserTeamShort, UserTeamKey>
{

}
