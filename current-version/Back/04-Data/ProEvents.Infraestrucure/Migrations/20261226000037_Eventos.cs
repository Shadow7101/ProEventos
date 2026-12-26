using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace ProEvents.Infraestrucure.Migrations;

/// <inheritdoc />
public partial class _20261226000037_Eventos : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "Events",
            columns: table => new
            {
                EventId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                Name = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                Description = table.Column<string>(type: "nvarchar(1000)", maxLength: 1000, nullable: true),
                Location = table.Column<string>(type: "nvarchar(150)", maxLength: 150, nullable: false),
                StartDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                EndDate = table.Column<DateTime>(type: "datetime2", nullable: true),
                Capacity = table.Column<int>(type: "int", nullable: false),
                ImageUrl = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                ContactEmail = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: true),
                ContactPhone = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: true),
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
                table.PrimaryKey("PK_Events", x => x.EventId);
                table.ForeignKey(
                    name: "FK_Events_Tenants_TenantId",
                    column: x => x.TenantId,
                    principalTable: "Tenants",
                    principalColumn: "TenantId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Events_Users_CreatedById",
                    column: x => x.CreatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Events_Users_DeletedById",
                    column: x => x.DeletedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
                table.ForeignKey(
                    name: "FK_Events_Users_UpdatedById",
                    column: x => x.UpdatedById,
                    principalTable: "Users",
                    principalColumn: "UserId",
                    onDelete: ReferentialAction.Restrict);
            });

        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"),
            column: "DisplayOrder",
            value: 2);

        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"),
            column: "DisplayOrder",
            value: 3);

        migrationBuilder.InsertData(
            table: "Modules",
            columns: new[] { "ModuleId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "Description", "DisplayOrder", "Icon", "IsActive", "IsDeleted", "Name", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550003"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, "Cadastro de eventos.", 1, "calendar", true, false, "Eventos", (byte)1, null, null });

        migrationBuilder.InsertData(
            table: "Resources",
            columns: new[] { "ResourceId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "DisplayOrder", "Icon", "IsActive", "IsDeleted", "IsFeatureEnabled", "IsMenu", "ModuleId", "Name", "ParentId", "TenantId", "UpdatedAt", "UpdatedById", "Url" },
            values: new object[] { new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000015"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, 1, "calendar-days", true, false, true, true, new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550003"), "Eventos", null, (byte)1, null, null, "/events" });

        migrationBuilder.InsertData(
            table: "Privileges",
            columns: new[] { "PrivilegeId", "CreatedAt", "CreatedById", "DeletedAt", "DeletedById", "IsActive", "IsDeleted", "ResourceId", "RoleId", "ScopeId", "SecurityActionId", "TenantId", "UpdatedAt", "UpdatedById" },
            values: new object[,]
            {
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000007"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000015"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 3, 1, (byte)1, null, null },
                { new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000008"), new DateTime(2026, 11, 22, 0, 0, 0, 0, DateTimeKind.Utc), new Guid("da304dc7-e3fd-49e2-81c6-697a414ede45"), null, null, true, false, new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000015"), new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1a02"), 3, 2, (byte)1, null, null }
            });

        migrationBuilder.CreateIndex(
            name: "IX_Events_CreatedById",
            table: "Events",
            column: "CreatedById");

        migrationBuilder.CreateIndex(
            name: "IX_Events_DeletedById",
            table: "Events",
            column: "DeletedById");

        migrationBuilder.CreateIndex(
            name: "IX_Events_TenantId_StartDate",
            table: "Events",
            columns: new[] { "TenantId", "StartDate" });

        migrationBuilder.CreateIndex(
            name: "IX_Events_UpdatedById",
            table: "Events",
            column: "UpdatedById");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "Events");

        migrationBuilder.DeleteData(
            table: "Privileges",
            keyColumn: "PrivilegeId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000007"));

        migrationBuilder.DeleteData(
            table: "Privileges",
            keyColumn: "PrivilegeId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-505200000008"));

        migrationBuilder.DeleteData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000015"));

        migrationBuilder.DeleteData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550003"));

        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550001"),
            column: "DisplayOrder",
            value: 1);

        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"),
            column: "DisplayOrder",
            value: 2);
    }
}
