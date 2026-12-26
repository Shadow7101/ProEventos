using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProEvents.Infraestrucure.Migrations;

/// <inheritdoc />
public partial class _20261226013329_IconesDoMenu : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"),
            column: "Icon",
            value: "security");

        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550003"),
            column: "Icon",
            value: "event");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"),
            column: "Icon",
            value: "group");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000002"),
            column: "Icon",
            value: "admin_panel_settings");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000003"),
            column: "Icon",
            value: "domain");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"),
            column: "Icon",
            value: "groups");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000005"),
            column: "Icon",
            value: "widgets");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000006"),
            column: "Icon",
            value: "account_tree");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000007"),
            column: "Icon",
            value: "lock");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000008"),
            column: "Icon",
            value: "apartment");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000010"),
            column: "Icon",
            value: "bolt");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000011"),
            column: "Icon",
            value: "how_to_reg");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000012"),
            column: "Icon",
            value: "group_add");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000013"),
            column: "Icon",
            value: "location_on");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000014"),
            column: "Icon",
            value: "key");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000015"),
            column: "Icon",
            value: "calendar_month");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550002"),
            column: "Icon",
            value: "shield");

        migrationBuilder.UpdateData(
            table: "Modules",
            keyColumn: "ModuleId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-4d4f44550003"),
            column: "Icon",
            value: "calendar");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000001"),
            column: "Icon",
            value: "users");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000002"),
            column: "Icon",
            value: "shield-check");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000003"),
            column: "Icon",
            value: "building-2");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"),
            column: "Icon",
            value: "users-round");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000005"),
            column: "Icon",
            value: "blocks");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000006"),
            column: "Icon",
            value: "list-tree");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000007"),
            column: "Icon",
            value: "lock-keyhole");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000008"),
            column: "Icon",
            value: "building");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000010"),
            column: "Icon",
            value: "zap");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000011"),
            column: "Icon",
            value: "user-check");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000012"),
            column: "Icon",
            value: "user-plus");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000013"),
            column: "Icon",
            value: "map-pin");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000014"),
            column: "Icon",
            value: "key-round");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000015"),
            column: "Icon",
            value: "calendar-days");
    }
}
