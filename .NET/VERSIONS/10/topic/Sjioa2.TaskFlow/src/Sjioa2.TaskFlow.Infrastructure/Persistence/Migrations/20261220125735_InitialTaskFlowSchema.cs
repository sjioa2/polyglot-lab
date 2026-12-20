using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Sjioa2.TaskFlow.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class InitialTaskFlowSchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "task_flow");

            migrationBuilder.CreateTable(
                name: "users",
                schema: "task_flow",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Email = table.Column<string>(type: "nvarchar(320)", maxLength: 320, nullable: false),
                    Username = table.Column<string>(type: "nvarchar(100)", maxLength: 100, nullable: false),
                    PasswordHash = table.Column<string>(type: "nvarchar(512)", maxLength: 512, nullable: false),
                    Role = table.Column<int>(type: "int", nullable: false),
                    Status = table.Column<int>(type: "int", nullable: false),
                    CreatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset(7)", nullable: false),
                    UpdatedAt = table.Column<DateTimeOffset>(type: "datetimeoffset(7)", nullable: false),
                    DeletedAt = table.Column<DateTimeOffset>(type: "datetimeoffset(7)", nullable: true),
                    metadata = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    notification_settings = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    preferences = table.Column<string>(type: "nvarchar(max)", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_users", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_users_Email",
                schema: "task_flow",
                table: "users",
                column: "Email",
                unique: true,
                filter: "[status] <> 2");

            migrationBuilder.CreateIndex(
                name: "IX_users_Status",
                schema: "task_flow",
                table: "users",
                column: "Status")
                .Annotation("SqlServer:Include", new[] { "CreatedAt" });

            migrationBuilder.CreateIndex(
                name: "IX_users_Username",
                schema: "task_flow",
                table: "users",
                column: "Username",
                unique: true,
                filter: "[status] <> 2");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "users",
                schema: "task_flow");
        }
    }
}
