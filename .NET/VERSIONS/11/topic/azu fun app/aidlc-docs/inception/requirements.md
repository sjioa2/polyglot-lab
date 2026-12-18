# Requirements: run-application-fix

## Source

User-reported host error:

> Can't determine project language from files. Please use one of [--dotnet-isolated, --dotnet, --javascript, --typescript, --python, --powershell, --custom, --go]  
> Worker runtime cannot be 'None'.

## Functional requirements

- Build both Function projects in the solution.
- Start the producer host and discover its timer-triggered function.
- Start the consumer host and discover its Event Hubs-triggered function.
- Support the existing solution profile that starts both projects.
- When local Event Hubs and SQL Server prerequisites are available, publish and persist option-chain snapshots.

## Non-functional and security requirements

- Preserve existing producer and consumer behavior.
- Keep developer credentials in ignored local settings; never commit them.
- Identify local infrastructure prerequisites and distinguish local validation from Azure deployment.

## Assumptions

- The target is local development, not Azure deployment.
- The Event Hubs emulator, Azurite, and SQL Server are local prerequisites for end-to-end ingestion.

## Out of scope

- Provisioning or deploying Azure resources.
- Changing business logic or the database schema.
