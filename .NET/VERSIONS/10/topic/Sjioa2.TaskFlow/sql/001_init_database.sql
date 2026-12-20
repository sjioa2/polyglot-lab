:setvar TaskFlowDatabase task_flow_db
:setvar TaskFlowLogin taskflowuser

IF DB_ID('$(TaskFlowDatabase)') IS NULL
BEGIN
    DECLARE @createDatabase nvarchar(max) =
        N'CREATE DATABASE ' + QUOTENAME(N'$(TaskFlowDatabase)');
    EXEC(@createDatabase);
END;
GO

USE [master];
GO

IF NOT EXISTS (SELECT 1 FROM sys.sql_logins WHERE name = N'$(TaskFlowLogin)')
BEGIN
    DECLARE @createLogin nvarchar(max) =
        N'CREATE LOGIN [' + N'$(TaskFlowLogin)' +
        N'] WITH PASSWORD = N''$(TaskFlowPassword)'', CHECK_POLICY = ON';
    EXEC(@createLogin);
END;
GO

USE [$(TaskFlowDatabase)];
GO

IF DATABASE_PRINCIPAL_ID(N'$(TaskFlowLogin)') IS NULL
BEGIN
    CREATE USER [$(TaskFlowLogin)] FOR LOGIN [$(TaskFlowLogin)];
END;
GO

IF SCHEMA_ID(N'task_flow') IS NULL
BEGIN
    EXEC(N'CREATE SCHEMA [task_flow] AUTHORIZATION [$(TaskFlowLogin)]');
END;
GO

ALTER USER [$(TaskFlowLogin)] WITH DEFAULT_SCHEMA = [task_flow];
GRANT CONTROL ON SCHEMA::[task_flow] TO [$(TaskFlowLogin)];
GO

IF IS_ROLEMEMBER(N'db_owner', N'$(TaskFlowLogin)') = 1
BEGIN
    ALTER ROLE [db_owner] DROP MEMBER [$(TaskFlowLogin)];
END;
GO

IF IS_ROLEMEMBER(N'db_datareader', N'$(TaskFlowLogin)') = 0
BEGIN
    ALTER ROLE [db_datareader] ADD MEMBER [$(TaskFlowLogin)];
END;
GO

IF IS_ROLEMEMBER(N'db_datawriter', N'$(TaskFlowLogin)') = 0
BEGIN
    ALTER ROLE [db_datawriter] ADD MEMBER [$(TaskFlowLogin)];
END;
GO

IF IS_ROLEMEMBER(N'db_ddladmin', N'$(TaskFlowLogin)') = 0
BEGIN
    ALTER ROLE [db_ddladmin] ADD MEMBER [$(TaskFlowLogin)];
END;
GO
