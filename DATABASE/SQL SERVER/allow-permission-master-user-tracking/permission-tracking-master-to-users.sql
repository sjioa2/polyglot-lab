USE [master];
GO

IF DB_ID(N'nse_options_db') IS NULL
BEGIN
    THROW 50001, 'Database nse_options_db does not exist.', 1;
END;
GO

IF NOT EXISTS (
    SELECT 1
    FROM sys.change_tracking_databases
    WHERE database_id = DB_ID(N'nse_options_db')
)
BEGIN
    ALTER DATABASE [nse_options_db]
    SET CHANGE_TRACKING = ON
    (CHANGE_RETENTION = 2 DAYS, AUTO_CLEANUP = ON);
END;
GO

USE [nse_options_db];
GO

IF OBJECT_ID(N'dbo.OptionChainSnapshots', N'U') IS NULL
BEGIN
    THROW 50002, 'Table dbo.OptionChainSnapshots does not exist.', 1;
END;
GO

IF NOT EXISTS (
    SELECT 1
    FROM sys.change_tracking_tables
    WHERE object_id = OBJECT_ID(N'dbo.OptionChainSnapshots', N'U')
)
BEGIN
    ALTER TABLE [dbo].[OptionChainSnapshots]
    ENABLE CHANGE_TRACKING
    WITH (TRACK_COLUMNS_UPDATED = OFF);
END;
GO

-- Verify configuration.
SELECT DB_NAME(database_id) AS database_name,
       retention_period,
       retention_period_units_desc,
       is_auto_cleanup_on
FROM sys.change_tracking_databases
WHERE database_id = DB_ID(N'nse_options_db');

SELECT OBJECT_SCHEMA_NAME(object_id) AS schema_name,
       OBJECT_NAME(object_id) AS table_name,
       is_track_columns_updated_on
FROM sys.change_tracking_tables
WHERE object_id = OBJECT_ID(N'dbo.OptionChainSnapshots', N'U');
GO