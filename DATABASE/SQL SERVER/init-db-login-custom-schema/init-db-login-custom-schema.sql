USE [master];

-- 1. Create database if it does not exist
IF DB_ID(N'task_flow_db') IS NULL
BEGIN
    CREATE DATABASE [task_flow_db];
END;

-- 2. Create server login if it does not exist
IF NOT EXISTS (SELECT 1 FROM sys.sql_logins WHERE name = N'taskflowuser')
BEGIN
    CREATE LOGIN [taskflowuser]
    WITH PASSWORD = N'taskflowuser!', CHECK_POLICY = ON;
END;

-- 3. Configure user, [task_flow] schema, and permissions in a single run
DECLARE @setupDbSql NVARCHAR(MAX) = N'
USE [task_flow_db];

IF DATABASE_PRINCIPAL_ID(N''taskflowuser'') IS NULL
BEGIN
    CREATE USER [taskflowuser] FOR LOGIN [taskflowuser];
END;

IF SCHEMA_ID(N''task_flow'') IS NULL
BEGIN
    EXEC(N''CREATE SCHEMA [task_flow] AUTHORIZATION [taskflowuser];'');
END;

ALTER USER [taskflowuser] WITH DEFAULT_SCHEMA = [task_flow];

IF IS_ROLEMEMBER(N''db_owner'', N''taskflowuser'') = 0
BEGIN
    ALTER ROLE [db_owner] ADD MEMBER [taskflowuser];
END;

GRANT CONTROL ON SCHEMA::[task_flow] TO [taskflowuser];
';

EXEC sp_executesql @setupDbSql;