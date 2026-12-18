using System;
using Microsoft.Azure.Functions.Worker;
using Microsoft.Azure.Functions.Worker.Http;
using Microsoft.Azure.Functions.Worker.Extensions.Sql;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;

namespace NotifyAnyDeletion;

public class NotifyAnyDeletionFn
{
    private readonly ILogger _logger;

    public NotifyAnyDeletionFn(ILoggerFactory loggerFactory)
    {
        _logger = loggerFactory.CreateLogger<NotifyAnyDeletionFn>();
    }

    // Visit https://aka.ms/sqltrigger to learn how to use this trigger binding
    [Function("NotifyAnyDeletionFn")]
    public void Run(
        [SqlTrigger("[nse_options_db].[dbo].[OptionChainSnapshots]", "ConnectionStrings:DatabaseConnection")] IReadOnlyList<SqlChange<ToDoItem>> changes,
            FunctionContext context)
    {
        _logger.LogInformation("SQL Changes: " + JsonConvert.SerializeObject(changes));

    }
}

public class ToDoItem
{
    public string Id { get; set; }
    public int Priority { get; set; }
    public string Description { get; set; }
}