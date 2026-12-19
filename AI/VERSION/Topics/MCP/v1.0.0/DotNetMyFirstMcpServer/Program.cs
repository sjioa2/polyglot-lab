using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using DotNetMyFirstMcpServer.Tools;

if (args.Contains("--stdio", StringComparer.Ordinal))
{
    var builder = Host.CreateApplicationBuilder(
        args.Where(argument => !string.Equals(argument, "--stdio", StringComparison.Ordinal)).ToArray());

    builder.Logging.AddConsole(options => options.LogToStandardErrorThreshold = LogLevel.Trace);
    builder.Services
        .AddMcpServer()
        .WithStdioServerTransport()
        .WithTools<CalculatorTools>()
        .WithTools<RandomNumberTools>();

    await builder.Build().RunAsync();
}
else
{
    var builder = WebApplication.CreateBuilder(args);
    builder.Services
        .AddMcpServer()
        .WithHttpTransport(options => options.Stateless = true)
        .WithTools<CalculatorTools>()
        .WithTools<RandomNumberTools>();

    var app = builder.Build();
    app.MapMcp();
    await app.RunAsync("http://localhost:6274");
}
