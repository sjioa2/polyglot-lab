using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Sjioa2.TaskFlow.Infrastructure.Persistence.Migrations
{
    /// <inheritdoc />
    public partial class ActiveUserUniqueIndexes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_users_Email",
                schema: "task_flow",
                table: "users");

            migrationBuilder.DropIndex(
                name: "IX_users_Username",
                schema: "task_flow",
                table: "users");

            migrationBuilder.CreateIndex(
                name: "IX_users_Email",
                schema: "task_flow",
                table: "users",
                column: "Email",
                unique: true,
                filter: "[Status] = 0");

            migrationBuilder.CreateIndex(
                name: "IX_users_Username",
                schema: "task_flow",
                table: "users",
                column: "Username",
                unique: true,
                filter: "[Status] = 0");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_users_Email",
                schema: "task_flow",
                table: "users");

            migrationBuilder.DropIndex(
                name: "IX_users_Username",
                schema: "task_flow",
                table: "users");

            migrationBuilder.CreateIndex(
                name: "IX_users_Email",
                schema: "task_flow",
                table: "users",
                column: "Email",
                unique: true,
                filter: "[status] <> 2");

            migrationBuilder.CreateIndex(
                name: "IX_users_Username",
                schema: "task_flow",
                table: "users",
                column: "Username",
                unique: true,
                filter: "[status] <> 2");
        }
    }
}
