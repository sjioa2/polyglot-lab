# TaskFlow

TaskFlow is a .NET 10 Clean Architecture API using SQL Server and EF Core migrations.

## Run

1. Start SQL Server locally.
2. Replace the password placeholder in `database/scripts/001_init_task_flow_db.sql` with a strong local password, then run that script once.
3. Configure `DefaultConnection` using .NET user secrets (do not commit credentials):

   ```powershell
   dotnet user-secrets init --project src/TaskFlow.Api/TaskFlow.Api.csproj
   dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=localhost;Database=task_flow_db;User Id=taskflowuser;Password=<your-password>;Encrypt=false;TrustServerCertificate=true" --project src/TaskFlow.Api/TaskFlow.Api.csproj
   ```

4. Run `dotnet run --project src/TaskFlow.Api/TaskFlow.Api.csproj`. In Development, the API applies pending EF Core migrations at startup. The initial migration preserves an existing `task_flow.users` table and records it in `task_flow.__EFMigrationsHistory`; do not drop the table.
5. Open Scalar at `http://localhost:8080/scalar/v1`.

## Run the API with Podman Compose

This compose stack contains only the API and connects to SQL Server on the Windows host.
Run the database bootstrap once as a SQL Server administrator; the API applies
pending EF Core migrations automatically at startup in Development.

```powershell
Copy-Item .env.example .env
```

Edit `.env` and replace `CHANGE_ME` with the SQL Server password, then start the API:

```powershell
podman compose up --build
```

The API is available at `http://localhost:8080`; Scalar is at
`http://localhost:8080/scalar/v1`. The container uses
`host.containers.internal,1433` to reach the Windows-hosted SQL Server. Update
the connection string in `.env` if your SQL Server listens on a different port.
Do not commit `.env`.

## Create EF Core migrations

```powershell
dotnet tool install --global dotnet-ef --version 10.0.16
dotnet ef migrations add AddExampleFeature --project src/TaskFlow.Infrastructure/TaskFlow.Infrastructure.csproj --startup-project src/TaskFlow.Api/TaskFlow.Api.csproj --output-dir Persistence/Migrations
```

## Development

```powershell
dotnet restore TaskFlow.sln
dotnet build TaskFlow.sln
dotnet test TaskFlow.sln
```
