using Microsoft.EntityFrameworkCore;
using ProEvents.Domain.Model.Entity.Acesso;
using ProEvents.Domain.Model.Entity.Generic;
using ProEvents.Domain.Model.Entity.Security;

namespace ProEvents.Infraestrucure;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder modelBuilder)
        => modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);


    #region [Acesso]
    public DbSet<Module> Modules => Set<Module>();
    public DbSet<Privilege> Privileges => Set<Privilege>();
    public DbSet<Resource> Resources => Set<Resource>();
    public DbSet<Role> Roles => Set<Role>();
    public DbSet<Scope> Scopes => Set<Scope>();
    public DbSet<SecurityAction> SecurityActions => Set<SecurityAction>();
    #endregion



    #region [Security]
    public DbSet<Tenant> Tenants => Set<Tenant>();
    public DbSet<Team> Teams => Set<Team>();
    public DbSet<User> Users => Set<User>();
    public DbSet<Unit> Units => Set<Unit>();
    public DbSet<UserTeam> UserTeams => Set<UserTeam>();
    public DbSet<UserRole> UserRoles => Set<UserRole>();
    public DbSet<UserUnit> UserUnits => Set<UserUnit>();
    public DbSet<UserToken> UserTokens => Set<UserToken>();
    #endregion 
}
