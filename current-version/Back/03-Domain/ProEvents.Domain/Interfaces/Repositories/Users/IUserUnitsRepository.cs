using ProEvents.Domain.Interfaces.Repositories.Generic;
using ProEvents.Domain.Models.DTO.Users.UserUnitsDTO;

namespace ProEvents.Domain.Interfaces.Repositories.Users;

public interface IUserUnitsRepository : IGenericRepository<UserUnitRequest, UserUnitResponse, UserUnitShort, UserUnitKey>
{

}
