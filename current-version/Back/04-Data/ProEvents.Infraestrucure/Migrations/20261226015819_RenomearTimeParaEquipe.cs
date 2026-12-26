using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ProEvents.Infraestrucure.Migrations;

/// <inheritdoc />
public partial class _20261226015819_RenomearTimeParaEquipe : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.UpdateData(
            table: "BusinessTeams",
            keyColumn: "BusinessTeamId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1c01"),
            column: "Description",
            value: "Equipe inicial do sistema.");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"),
            column: "Name",
            value: "Equipes");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000012"),
            column: "Name",
            value: "Equipes do usuário");

        migrationBuilder.UpdateData(
            table: "Scopes",
            keyColumn: "ScopeId",
            keyValue: 2,
            column: "Description",
            value: "Registros da mesma equipe");
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.UpdateData(
            table: "BusinessTeams",
            keyColumn: "BusinessTeamId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-2d5e9b7f1c01"),
            column: "Description",
            value: "Time inicial do sistema.");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000004"),
            column: "Name",
            value: "Times");

        migrationBuilder.UpdateData(
            table: "Resources",
            keyColumn: "ResourceId",
            keyValue: new Guid("7a1f0c52-3b9d-4e6a-8c41-524500000012"),
            column: "Name",
            value: "Times do usuário");

        migrationBuilder.UpdateData(
            table: "Scopes",
            keyColumn: "ScopeId",
            keyValue: 2,
            column: "Description",
            value: "Registros do mesmo time");
    }
}
