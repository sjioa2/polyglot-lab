using System.ComponentModel;
using System.Text.Json;
using ModelContextProtocol.Server;
using ModelContextProtocol.Protocol;

namespace DotNetMyFirstMcpServer.Tools;

[McpServerToolType]
public class CalculatorTools
{
    [McpServerTool, Description("Adds two numbers and returns the sum.")]
    public static double Add(
        [Description("The first number to add")] double a,
        [Description("The second number to add")] double b)
    {
        return a + b;
    }

    [McpServerTool, Description("Returns the current server time in ISO-8601 UTC format.")]
    public static CallToolResult GetServerTime()
    {
        var utcTime = DateTime.UtcNow;
        return new CallToolResult
        {
            Content = [new TextContentBlock { Text = utcTime.ToString("O") }],
            StructuredContent = JsonSerializer.SerializeToElement(new { utcTime })
        };
    }
}