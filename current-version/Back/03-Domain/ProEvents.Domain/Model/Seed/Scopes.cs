using ProEvents.Domain.Model.Entity.Acesso;

namespace ProEvents.Domain.Model.Seed;

public static class Scopes
{
    public static Scope[] SeedScopes = new Scope[]
    {
        new Scope
        {
            Id = 0,
            Name = "None",
            Description = "Sem acesso"
        },
        new Scope
        {
            Id = 1,
            Name = "Own",
            Description = "Apenas os próprios registros"
        },
        new Scope
        {
            Id = 2,
            Name = "Team",
            Description = "Registros da equipe"
        },
        new Scope
        {
            Id = 3,
            Name = "Unit",
            Description = "Registros da unidade"
        },
        new Scope
        {
            Id = 4,
            Name = "Tenant",
            Description = "Todos os registros do tenant"
        }
    };
}