namespace ProEvents.Domain.Models.DTO.Users.UserTeamsDTO;

/// <summary>Chave composta de UserTeam.</summary>
public readonly record struct UserTeamKey(Guid UserId, Guid BusinessTeamId);
