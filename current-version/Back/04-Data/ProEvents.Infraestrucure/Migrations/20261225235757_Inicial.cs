using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ProEvents.Infraestrucure.Migrations;

/// <inheritdoc />
public partial class _20261225235757_Inicial : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Scopes",
            columns: table => new
            {
                ScopeId = table.Column<int>(type: "int", nullable: false),
                Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                Description = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Scopes", x => x.ScopeId);
            });

        migrationBuilder.CreateTable(
            name: "SecurityActions",
            columns: table => new
            {
                SecurityActionId = table.Column<int>(type: "int", nullable: false),
                Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                Description = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_SecurityActions", x => x.SecurityActionId);
            });

        migrationBuilder.CreateTable(
            name: "Tenants",
            columns: table => new
            {
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
                    .Annotation("SqlServer:Identity", "1, 1"),
                Name = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                TradeName = table.Column<string>(type: "nvarchar(200)", maxLength: 200, nullable: false),
                Document = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                LogoUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                PrimaryColor = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                SecondaryColor = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
                IsActive = table.Column<bool>(type: "bit", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Tenants", x => x.TenantId);
            });

        migrationBuilder.CreateTable(
            name: "Users",
            columns: table => new
            {
                UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                FirstName = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                LastName = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                Email = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                PasswordHash = table.Column<string>(type: "nvarchar(512)", maxLength: 512, nullable: false),
                MustChangePassword = table.Column<bool>(type: "bit", nullable: false, defaultValue: false),
                Position = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                FailedLoginAttempts = table.Column<int>(type: "int", nullable: false, defaultValue: 0),
                LockoutEnd = table.Column<DateTime>(type: "datetime2", nullable: true),
                LastLoginAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                SecurityStamp = table.Column<Guid>(type: "uniqueidentifier", nullable: false, defaultValueSql: "NEWID()"),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Users", x => x.UserId);
                table.ForeignKey(
                    name: "FK_Users_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Users_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Users_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Users_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "BusinessUnits",
            columns: table => new
            {
                BusinessUnitId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                Name = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_BusinessUnits", x => x.BusinessUnitId);
                table.ForeignKey(
                    name: "FK_BusinessUnits_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessUnits_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessUnits_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessUnits_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Modules",
            columns: table => new
            {
                ModuleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                Name = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                Icon = table.Column<string>(type: "nvarchar(50)", maxLength: 50, nullable: false),
                DisplayOrder = table.Column<int>(type: "int", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Modules", x => x.ModuleId);
                table.ForeignKey(
                    name: "FK_Modules_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Modules_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Modules_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Modules_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Roles",
            columns: table => new
            {
                RoleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                Name = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                IsSystem = table.Column<bool>(type: "bit", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Roles", x => x.RoleId);
                table.ForeignKey(
                    name: "FK_Roles_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Roles_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Roles_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Roles_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "UserTokens",
            columns: table => new
            {
                UserTokenId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                Type = table.Column<byte>(type: "tinyint", nullable: false),
                TokenHash = table.Column<string>(type: "varchar(64)", unicode: false, maxLength: 64, nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                ExpiresAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                RevokedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                FailedAttempts = table.Column<int>(type: "int", nullable: false, defaultValue: 0),
                CreatedByIp = table.Column<string>(type: "nvarchar(45)", maxLength: 45, nullable: true)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UserTokens", x => x.UserTokenId);
                table.ForeignKey(
                    name: "FK_UserTokens_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Cascade);
            });

        migrationBuilder.CreateTable(
            name: "BusinessTeams",
            columns: table => new
            {
                BusinessTeamId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                Name = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                Description = table.Column<string>(type: "nvarchar(255)", maxLength: 255, nullable: false),
                UnitId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_BusinessTeams", x => x.BusinessTeamId);
                table.ForeignKey(
                    name: "FK_BusinessTeams_BusinessUnits_UnitId",
                    column: x => x.UnitId,
                    principalTable: "BusinessUnits",
                    principalColumn: "BusinessUnitId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessTeams_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessTeams_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessTeams_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_BusinessTeams_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "UserUnits",
            columns: table => new
            {
                UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UnitId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UserUnits", x => new { x.UserId, x.UnitId });
                table.ForeignKey(
                    name: "FK_UserUnits_BusinessUnits_UnitId",
                    column: x => x.UnitId,
                    principalTable: "BusinessUnits",
                    principalColumn: "BusinessUnitId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserUnits_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserUnits_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Resources",
            columns: table => new
            {
                ResourceId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                ModuleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                ParentId = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                Name = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: false),
                Url = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: false),
                Icon = table.Column<string>(type: "nvarchar(256)", maxLength: 256, nullable: true),
                DisplayOrder = table.Column<int>(type: "int", nullable: false),
                IsMenu = table.Column<bool>(type: "bit", nullable: false),
                IsFeatureEnabled = table.Column<bool>(type: "bit", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Resources", x => x.ResourceId);
                table.ForeignKey(
                    name: "FK_Resources_Modules_ModuleId",
                    column: x => x.ModuleId,
                    principalTable: "Modules",
                    principalColumn: "ModuleId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Resources_Resources_ParentId",
                    column: x => x.ParentId,
                    principalTable: "Resources",
                    principalColumn: "ResourceId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Resources_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Resources_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Resources_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Resources_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "UserRoles",
            columns: table => new
            {
                UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                RoleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UserRoles", x => new { x.UserId, x.RoleId });
                table.ForeignKey(
                    name: "FK_UserRoles_Roles_RoleId",
                    column: x => x.RoleId,
                    principalTable: "Roles",
                    principalColumn: "RoleId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserRoles_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserRoles_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "UserTeams",
            columns: table => new
            {
                UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                BusinessTeamId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_UserTeams", x => new { x.UserId, x.BusinessTeamId });
                table.ForeignKey(
                    name: "FK_UserTeams_BusinessTeams_BusinessTeamId",
                    column: x => x.BusinessTeamId,
                    principalTable: "BusinessTeams",
                    principalColumn: "BusinessTeamId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserTeams_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_UserTeams_Users_UserId",
                    column: x => x.UserId,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.CreateTable(
            name: "Privileges",
            columns: table => new
            {
                PrivilegeId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                RoleId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                ResourceId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                SecurityActionId = table.Column<int>(type: "int", nullable: false),
                ScopeId = table.Column<int>(type: "int", nullable: false),
                CreatedAt = table.Column<DateTime>(type: "datetime2", nullable: false),
                CreatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                UpdatedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                UpdatedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                DeletedAt = table.Column<DateTime>(type: "datetime2", nullable: true),
                DeletedById = table.Column<Guid>(type: "uniqueidentifier", nullable: true),
                IsDeleted = table.Column<bool>(type: "BIT", nullable: false),
                IsActive = table.Column<bool>(type: "BIT", nullable: false),
                RowVersion = table.Column<byte[]>(type: "rowversion", rowVersion: true, nullable: false),
                TenantId = table.Column<byte>(type: "tinyint", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_Privileges", x => x.PrivilegeId);
                table.ForeignKey(
                    name: "FK_Privileges_Resources_ResourceId",
                    column: x => x.ResourceId,
                    principalTable: "Resources",
                    principalColumn: "ResourceId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_Roles_RoleId",
                    column: x => x.RoleId,
                    principalTable: "Roles",
                    principalColumn: "RoleId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_Scopes_ScopeId",
                    column: x => x.ScopeId,
                    principalTable: "Scopes",
                    principalColumn: "ScopeId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_SecurityActions_SecurityActionId",
                    column: x => x.SecurityActionId,
                    principalTable: "SecurityActions",
                    principalColumn: "SecurityActionId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Privileges_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.InsertData(
            table: "Scopes",
            columns: new[] { "ScopeId", "Description", "Name" },
            values: new object[,]
            {
                { 1, "Apenas registros criados pelo usuário", "Own" },
                { 2, "Registros do mesmo time", "Team" },
                { 3, "Registros da mesma unidade", "Unit" },
                { 4, "Todos os registros da empresa", "Tenant" }
            });

        migrationBuilder.InsertData(
            table: "SecurityActions",
            columns: new[] { "SecurityActionId", "Description", "Name" },
            values: new object[,]
            {
                { 1, "Listar registros", "List" },
                { 2, "Consultar um registro", "Read" },
                { 3, "Criar registros", "Create" },
                { 4, "Alterar registros", "Update" },
                { 5, "Excluir registros", "Delete" }
            });

        migrationBuilder.InsertData(
            table: "Tenants",
            columns: new[] { "TenantId", "Document", "IsActive", "LogoUrl", "Name", "PrimaryColor", "SecondaryColor", "TradeName" },
            values: new object[] { (byte)1, "00000000000100", true, null, "Empresa Teste", null, null, "Empresa Teste" });

        migrationBuilder.InsertData(
            table: "Users",
            columns: new[] { "UserId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "Email", "FirstName", "IsActive", "IsDeleted", "LastLoginAt", "LastName", "LockoutEnd", "PasswordHash", "Position", "SecurityStamp", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[] { new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "admin@br.zurich.com", "Administrador", true, false, null, "do Sistema", null, "!", "Administrador do Sistema", new Guid("5b0c2e0b-3e86-4b0b-9f51-6c8d1a2f7e10"), (byte)1, null, null });

        migrationBuilder.InsertData(
            table: "BusinessUnits",
            columns: new[] { "BusinessUnitId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "Description", "IsActive", "IsDeleted", "Name", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1b01"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Unidade inicial do sistema.", true, false, "Unidade Administrativa", (byte)1, null, null });

        migrationBuilder.InsertData(
            table: "Modules",
            columns: new[] { "ModuleId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "Description", "DisplayOrder", "Icon", "IsActive", "IsDeleted", "Name", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[,]
            {
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Usuários e estrutura da empresa.", 1, "settings", true, false, "Administração", (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Perfis, permissões e menu.", 2, "shield", true, false, "Segurança", (byte)1, null, null }
            });

        migrationBuilder.InsertData(
            table: "Roles",
            columns: new[] { "RoleId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "Description", "IsActive", "IsDeleted", "IsSystem", "Name", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[,]
            {
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a01"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Acesso total ao sistema.", true, false, true, "Administrador", (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Acesso padrão ao sistema.", true, false, false, "Usuário", (byte)1, null, null }
            });

        migrationBuilder.InsertData(
            table: "BusinessTeams",
            columns: new[] { "BusinessTeamId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "Description", "IsActive", "IsDeleted", "Name", "TenantId", "UnitId", "UpdatedAt", "UpdatedById" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1c01"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Time inicial do sistema.", true, false, "Equipe Administrativa", (byte)1, new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1b01"), null, null });

        migrationBuilder.InsertData(
            table: "Resources",
            columns: new[] { "ResourceId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "DisplayOrder", "Icon", "IsActive", "IsDeleted", "IsFeatureEnabled", "IsMenu", "ModuleId", "Name", "ParentId", "TenantId", "UpdatedAt", "UpdatedById", "Url" },
            values: new object[,]
            {
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 1, "users", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Usuários", null, (byte)1, null, null, "/users" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000002"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 1, "shield-check", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), "Perfis", null, (byte)1, null, null, "/roles" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000003"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 2, "building-2", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Unidades", null, (byte)1, null, null, "/units" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 3, "users-round", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Times", null, (byte)1, null, null, "/teams" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000005"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 3, "blocks", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), "Módulos", null, (byte)1, null, null, "/modules" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000006"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 4, "list-tree", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), "Recursos", null, (byte)1, null, null, "/resources" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000007"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 2, "lock-keyhole", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), "Permissões", null, (byte)1, null, null, "/privileges" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000008"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 4, "building", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Empresas", null, (byte)1, null, null, "/tenants" }
            });

        migrationBuilder.InsertData(
            table: "UserRoles",
            columns: new[] { "RoleId", "UserId", "CreatedAt", "CreatedById" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a01"), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45") });

        migrationBuilder.InsertData(
            table: "UserUnits",
            columns: new[] { "UnitId", "UserId", "CreatedAt", "CreatedById" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1b01"), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45") });

        migrationBuilder.InsertData(
            table: "Privileges",
            columns: new[] { "PrivilegeId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "IsActive", "IsDeleted", "ResourceId", "RoleId", "ScopeId", "SecurityActionId", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[,]
            {
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000001"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 2, 1, (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000002"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 2, 2, (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000003"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000003"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 3, 1, (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000004"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000003"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 3, 2, (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000005"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 2, 1, (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000006"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 2, 2, (byte)1, null, null }
            });

        migrationBuilder.InsertData(
            table: "Resources",
            columns: new[] { "ResourceId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "DisplayOrder", "Icon", "IsActive", "IsDeleted", "IsFeatureEnabled", "IsMenu", "ModuleId", "Name", "ParentId", "TenantId", "UpdatedAt", "UpdatedById", "Url" },
            values: new object[,]
            {
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000009"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 1, "target", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), "Escopos", new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000007"), (byte)1, null, null, "/scopes" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000010"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 2, "zap", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"), "Ações", new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000007"), (byte)1, null, null, "/security-actions" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000011"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 1, "user-check", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Perfis do usuário", new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), (byte)1, null, null, "/user-roles" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000012"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 3, "user-plus", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Times do usuário", new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), (byte)1, null, null, "/user-teams" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000013"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 2, "map-pin", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Unidades do usuário", new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), (byte)1, null, null, "/user-units" },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000014"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 4, "key-round", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"), "Tokens do usuário", new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"), (byte)1, null, null, "/user-tokens" }
            });

        migrationBuilder.InsertData(
            table: "UserTeams",
            columns: new[] { "BusinessTeamId", "UserId", "CreatedAt", "CreatedById" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1c01"), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45") });

        migrationBuilder.CreateIndex(
            name: "IX_BusinessTeams_CreatedById",
            table: "BusinessTeams",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessTeams_DeletedById",
            table: "BusinessTeams",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessTeams_TenantId",
            table: "BusinessTeams",
            column: "TenantId");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessTeams_UnitId_Name",
            table: "BusinessTeams",
            columns: new[] { "UnitId", "Name" },
            unique: true,
            filter: "[IsDeleted] = 0");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessTeams_UpdatedById",
            table: "BusinessTeams",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessUnits_CreatedById",
            table: "BusinessUnits",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessUnits_DeletedById",
            table: "BusinessUnits",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessUnits_TenantId_Name",
            table: "BusinessUnits",
            columns: new[] { "TenantId", "Name" },
            unique: true,
            filter: "[IsDeleted] = 0");

        migrationBuilder.CreateIndex(
            name: "IX_BusinessUnits_UpdatedById",
            table: "BusinessUnits",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Modules_CreatedById",
            table: "Modules",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Modules_DeletedById",
            table: "Modules",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_Modules_TenantId",
            table: "Modules",
            column: "TenantId");

        migrationBuilder.CreateIndex(
            name: "IX_Modules_UpdatedById",
            table: "Modules",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_CreatedById",
            table: "Privileges",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_DeletedById",
            table: "Privileges",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_ResourceId",
            table: "Privileges",
            column: "ResourceId");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_RoleId_ResourceId_SecurityActionId",
            table: "Privileges",
            columns: new[] { "RoleId", "ResourceId", "SecurityActionId" },
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_ScopeId",
            table: "Privileges",
            column: "ScopeId");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_SecurityActionId",
            table: "Privileges",
            column: "SecurityActionId");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_TenantId",
            table: "Privileges",
            column: "TenantId");

        migrationBuilder.CreateIndex(
            name: "IX_Privileges_UpdatedById",
            table: "Privileges",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_CreatedById",
            table: "Resources",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_DeletedById",
            table: "Resources",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_ModuleId",
            table: "Resources",
            column: "ModuleId");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_ParentId",
            table: "Resources",
            column: "ParentId");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_TenantId",
            table: "Resources",
            column: "TenantId");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_UpdatedById",
            table: "Resources",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Resources_Url",
            table: "Resources",
            column: "Url",
            unique: true,
            filter: "[IsDeleted] = 0");

        migrationBuilder.CreateIndex(
            name: "IX_Roles_CreatedById",
            table: "Roles",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Roles_DeletedById",
            table: "Roles",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_Roles_TenantId_Name",
            table: "Roles",
            columns: new[] { "TenantId", "Name" },
            unique: true,
            filter: "[IsDeleted] = 0");

        migrationBuilder.CreateIndex(
            name: "IX_Roles_UpdatedById",
            table: "Roles",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Tenants_Document",
            table: "Tenants",
            column: "Document",
            unique: true);

        migrationBuilder.CreateIndex(
            name: "IX_UserRoles_CreatedById",
            table: "UserRoles",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_UserRoles_RoleId",
            table: "UserRoles",
            column: "RoleId");

        migrationBuilder.CreateIndex(
            name: "IX_Users_CreatedById",
            table: "Users",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Users_DeletedById",
            table: "Users",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_Users_Email",
            table: "Users",
            column: "Email",
            unique: true,
            filter: "[IsDeleted] = 0");

        migrationBuilder.CreateIndex(
            name: "IX_Users_TenantId",
            table: "Users",
            column: "TenantId");

        migrationBuilder.CreateIndex(
            name: "IX_Users_UpdatedById",
            table: "Users",
            column: "UpdatedById");

        migrationBuilder.CreateIndex(
            name: "IX_UserTeams_BusinessTeamId",
            table: "UserTeams",
            column: "BusinessTeamId");

        migrationBuilder.CreateIndex(
            name: "IX_UserTeams_CreatedById",
            table: "UserTeams",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_UserTokens_TokenHash",
            table: "UserTokens",
            column: "TokenHash");

        migrationBuilder.CreateIndex(
            name: "IX_UserTokens_UserId_Type_RevokedAt",
            table: "UserTokens",
            columns: new[] { "UserId", "Type", "RevokedAt" });

        migrationBuilder.CreateIndex(
            name: "IX_UserUnits_CreatedById",
            table: "UserUnits",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_UserUnits_UnitId",
            table: "UserUnits",
            column: "UnitId");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Privileges");

        migrationBuilder.DropTable(
            name: "UserRoles");

        migrationBuilder.DropTable(
            name: "UserTeams");

        migrationBuilder.DropTable(
            name: "UserTokens");

        migrationBuilder.DropTable(
            name: "UserUnits");

        migrationBuilder.DropTable(
            name: "Resources");

        migrationBuilder.DropTable(
            name: "Scopes");

        migrationBuilder.DropTable(
            name: "SecurityActions");

        migrationBuilder.DropTable(
            name: "Roles");

        migrationBuilder.DropTable(
            name: "BusinessTeams");

        migrationBuilder.DropTable(
            name: "Modules");

        migrationBuilder.DropTable(
            name: "BusinessUnits");

        migrationBuilder.DropTable(
            name: "Users");

        migrationBuilder.DropTable(
            name: "Tenants");
    }
}
