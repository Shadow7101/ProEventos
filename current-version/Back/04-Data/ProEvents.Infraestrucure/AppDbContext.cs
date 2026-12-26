using ProEvents.Domain.Models.Entities.Business;
using ProEvents.Domain.Models.Entities.Events;
using ProEvents.Domain.Models.Entities.Security;
using ProEvents.Domain.Models.Entities.Users;
using Microsoft.EntityFrameworkCore;

namespace ProEvents.Infraestrucure;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder modelBuilder)
        => modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);

    #region [Business]
    public DbSet<BusinessTeam> BusinessTeams => Set<BusinessTeam>();
    public DbSet<BusinessUnit> BusinessUnits => Set<BusinessUnit>();
    public DbSet<Tenant> Tenants => Set<Tenant>();
    #endregion 

    #region [Security]
    public DbSet<Module> Modules => Set<Module>();
    public DbSet<Resource> Resources => Set<Resource>();
    public DbSet<Privilege> Privileges => Set<Privilege>();
    public DbSet<Scope> Scopes => Set<Scope>();
    public DbSet<SecurityAction> SecurityActions => Set<SecurityAction>();
    #endregion 

    #region [Events]
    public DbSet<Event> Events => Set<Event>();
    #endregion

    #region [Users]
    public DbSet<Role> Roles => Set<Role>();
    public DbSet<User> Users => Set<User>();
    public DbSet<UserRole> UserRoles => Set<UserRole>();
    public DbSet<UserTeam> UserTeams => Set<UserTeam>();
    public DbSet<UserToken> UserTokens => Set<UserToken>();
    public DbSet<UserUnit> UserUnits => Set<UserUnit>();

    #endregion 


}
