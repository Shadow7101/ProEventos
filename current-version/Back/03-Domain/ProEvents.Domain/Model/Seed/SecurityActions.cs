using ProEvents.Domain.Model.Entity.Acesso;

namespace ProEvents.Domain.Model.Seed;

public static class SecurityActions
{
    public static SecurityAction[] SeedSecurityActions = new SecurityAction[]
    {
        new SecurityAction
        {
            Id = 1,
            Name = "List",
            Description = "Listar registros"
        },
        new SecurityAction
        {
            Id = 2,
            Name = "Read",
            Description = "Ler registro"
        },
        new SecurityAction
        {
            Id = 3,
            Name = "Create",
            Description = "Criar registro"
        },
        new SecurityAction
        {
            Id = 4,
            Name = "Update",
            Description = "Atualizar registro"
        },
        new SecurityAction
        {
            Id = 5,
            Name = "Delete",
            Description = "Excluir registro"
        }
    };
}
