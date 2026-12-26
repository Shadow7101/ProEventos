using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Users.UserTokensDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Users;

public interface IUserTokensRepository : IGenericRepository<UserTokenRequest, UserTokenResponse, UserTokenShort>
{

}
