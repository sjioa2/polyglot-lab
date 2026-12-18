CREATE TABLE dbo.OptionChainSnapshots
(
    SnapshotId bigint IDENTITY(1, 1) NOT NULL
        CONSTRAINT PK_OptionChainSnapshots PRIMARY KEY CLUSTERED,
    Symbol nvarchar(32) NOT NULL,
    ExpiryDate date NOT NULL,
    StrikePrice decimal(18, 4) NOT NULL,
    FetchedAtUtc datetimeoffset(7) NOT NULL,
    RecordJson nvarchar(max) NOT NULL,
    IngestedAtUtc datetime2(7) NOT NULL
        CONSTRAINT DF_OptionChainSnapshots_IngestedAtUtc DEFAULT SYSUTCDATETIME(),
    CONSTRAINT CK_OptionChainSnapshots_RecordJson CHECK (ISJSON(RecordJson) = 1)
);
GO

CREATE UNIQUE INDEX UX_OptionChainSnapshots_NaturalKey
    ON dbo.OptionChainSnapshots (Symbol, ExpiryDate, StrikePrice, FetchedAtUtc);
GO
