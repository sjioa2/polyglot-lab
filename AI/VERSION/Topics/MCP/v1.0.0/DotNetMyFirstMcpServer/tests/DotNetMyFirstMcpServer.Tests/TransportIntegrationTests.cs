using System.Collections.Concurrent;
using System.Diagnostics;
using System.Net;
using System.Net.Http.Headers;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using Xunit;

namespace DotNetMyFirstMcpServer.Tests;

public class TransportIntegrationTests
{
    private const string InitializeRequest = """
        {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"transport-test","version":"1.0"}}}
        """;
    private const string ToolsListRequest = """{"jsonrpc":"2.0","id":2,"method":"tools/list"}""";
    private const string AddToolCallRequest = """
        {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"add","arguments":{"a":2,"b":3}}}
        """;
    private const string ServerTimeToolCallRequest = """
        {"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_server_time","arguments":{}}}
        """;

    [Fact]
    public async Task HttpMode_InitializesAtConfiguredEndpoint()
    {
        using var server = McpServerProcess.Start();
        using var client = new HttpClient();

        using var response = await PostInitializeWhenReadyAsync(client, server);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var content = await response.Content.ReadAsStringAsync();
        var dataLine = content.Split('\n', StringSplitOptions.RemoveEmptyEntries)
            .First(line => line.StartsWith("data: ", StringComparison.Ordinal));
        using var document = JsonDocument.Parse(dataLine["data: ".Length..]);

        Assert.Equal(
            "2025-11-25",
            document.RootElement.GetProperty("result").GetProperty("protocolVersion").GetString());
        Assert.True(
            document.RootElement.GetProperty("result").GetProperty("capabilities").TryGetProperty("tools", out _));

        using var toolsResponse = await SendMcpRequestAsync(client, ToolsListRequest, CancellationToken.None);
        Assert.Equal(HttpStatusCode.OK, toolsResponse.StatusCode);

        var toolsContent = await toolsResponse.Content.ReadAsStringAsync();
        var toolsDataLine = toolsContent.Split('\n', StringSplitOptions.RemoveEmptyEntries)
            .First(line => line.StartsWith("data: ", StringComparison.Ordinal));
        using var toolsDocument = JsonDocument.Parse(toolsDataLine["data: ".Length..]);
        var tools = toolsDocument.RootElement.GetProperty("result").GetProperty("tools");
        Assert.Contains(
            tools.EnumerateArray(),
            tool => tool.GetProperty("name").GetString() == "get_random_number");
        Assert.Contains(
            tools.EnumerateArray(),
            tool => tool.GetProperty("name").GetString() == "add");

        using var toolCallResponse = await SendMcpRequestAsync(client, AddToolCallRequest, CancellationToken.None);
        Assert.Equal(HttpStatusCode.OK, toolCallResponse.StatusCode);

        var toolCallContent = await toolCallResponse.Content.ReadAsStringAsync();
        var toolCallDataLine = toolCallContent.Split('\n', StringSplitOptions.RemoveEmptyEntries)
            .First(line => line.StartsWith("data: ", StringComparison.Ordinal));
        using var toolCallDocument = JsonDocument.Parse(toolCallDataLine["data: ".Length..]);
        var toolCallResult = toolCallDocument.RootElement.GetProperty("result");
        Assert.False(toolCallResult.TryGetProperty("isError", out var isError) && isError.GetBoolean());
        Assert.Equal(
            "5",
            toolCallResult.GetProperty("content")[0].GetProperty("text").GetString());

        using var serverTimeResponse = await SendMcpRequestAsync(
            client,
            ServerTimeToolCallRequest,
            CancellationToken.None);
        Assert.Equal(HttpStatusCode.OK, serverTimeResponse.StatusCode);

        var serverTimeContent = await serverTimeResponse.Content.ReadAsStringAsync();
        var serverTimeDataLine = serverTimeContent.Split('\n', StringSplitOptions.RemoveEmptyEntries)
            .First(line => line.StartsWith("data: ", StringComparison.Ordinal));
        using var serverTimeDocument = JsonDocument.Parse(serverTimeDataLine["data: ".Length..]);
        var utcTime = serverTimeDocument.RootElement.GetProperty("result")
            .GetProperty("structuredContent")
            .GetProperty("utcTime")
            .GetDateTime();
        Assert.Equal(DateTimeKind.Utc, utcTime.Kind);
    }

    [Fact]
    public async Task StdioMode_InitializesOverStandardInputAndOutput()
    {
        using var server = McpServerProcess.Start("--stdio");
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(15));

        await server.Process.StandardInput.WriteLineAsync(InitializeRequest.AsMemory(), timeout.Token);
        var line = await server.Process.StandardOutput.ReadLineAsync(timeout.Token);
        if (line is null)
        {
            throw new InvalidOperationException("The stdio MCP server exited without a response. " +
                server.StandardErrorOutput);
        }

        Assert.True(
            line.StartsWith("{", StringComparison.Ordinal),
            server.StandardErrorOutput);

        using var document = JsonDocument.Parse(line);
        Assert.Equal(
            "2025-11-25",
            document.RootElement.GetProperty("result").GetProperty("protocolVersion").GetString());
        Assert.True(
            document.RootElement.GetProperty("result").GetProperty("capabilities").TryGetProperty("tools", out _));
    }

    private static async Task<HttpResponseMessage> PostInitializeWhenReadyAsync(
        HttpClient client,
        McpServerProcess server)
    {
        using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(15));

        while (!timeout.IsCancellationRequested)
        {
            if (server.Process.HasExited)
            {
                throw new InvalidOperationException(
                    $"The HTTP MCP server exited with code {server.Process.ExitCode} before becoming ready. " +
                    server.StandardErrorOutput);
            }

            try
            {
                return await SendMcpRequestAsync(client, InitializeRequest, timeout.Token);
            }
            catch (HttpRequestException) when (!timeout.IsCancellationRequested)
            {
                await Task.Delay(100, timeout.Token);
            }
        }

        throw new TimeoutException("The HTTP MCP server did not start listening within 15 seconds.");
    }

    private static async Task<HttpResponseMessage> SendMcpRequestAsync(
        HttpClient client,
        string body,
        CancellationToken cancellationToken)
    {
        using var request = new HttpRequestMessage(HttpMethod.Post, "http://localhost:6274/")
        {
            Content = new StringContent(body, Encoding.UTF8, "application/json")
        };
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        request.Headers.Accept.Add(new MediaTypeWithQualityHeaderValue("text/event-stream"));
        return await client.SendAsync(request, cancellationToken);
    }

    private sealed class McpServerProcess : IDisposable
    {
        private McpServerProcess(Process process)
        {
            Process = process;
            Process.ErrorDataReceived += (_, eventArgs) =>
            {
                if (eventArgs.Data is not null)
                {
                    StandardError.Enqueue(eventArgs.Data);
                }
            };
            Process.BeginErrorReadLine();
        }

        public Process Process { get; }
        private ConcurrentQueue<string> StandardError { get; } = new();
        public string StandardErrorOutput => string.Join(Environment.NewLine, StandardError);

        public static McpServerProcess Start(params string[] serverArguments)
        {
            var outputDirectory = new DirectoryInfo(AppContext.BaseDirectory);
            var configuration = outputDirectory.Parent?.Name
                ?? throw new InvalidOperationException("Could not determine the test build configuration.");
            DirectoryInfo? projectDirectory = outputDirectory;
            while (projectDirectory is not null &&
                   !File.Exists(Path.Combine(projectDirectory.FullName, "DotNetMyFirstMcpServer.csproj")))
            {
                projectDirectory = projectDirectory.Parent;
            }

            var projectRoot = projectDirectory?.FullName
                ?? throw new DirectoryNotFoundException("Could not locate DotNetMyFirstMcpServer.csproj.");
            var executableName = "DotNetMyFirstMcpServer" + (OperatingSystem.IsWindows() ? ".exe" : string.Empty);
            var serverExecutable = Path.Combine(
                projectRoot,
                "bin",
                configuration,
                "net11.0",
                RuntimeInformation.RuntimeIdentifier,
                executableName);
            if (!File.Exists(serverExecutable))
            {
                throw new FileNotFoundException("The MCP server executable was not found.", serverExecutable);
            }

            var startInfo = new ProcessStartInfo(serverExecutable)
            {
                WorkingDirectory = AppContext.BaseDirectory,
                RedirectStandardInput = true,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                UseShellExecute = false
            };

            if (serverArguments.Length > 0)
            {
                foreach (var argument in serverArguments)
                {
                    startInfo.ArgumentList.Add(argument);
                }
            }

            var process = System.Diagnostics.Process.Start(startInfo)
                ?? throw new InvalidOperationException("Failed to start the MCP server process.");
            return new McpServerProcess(process);
        }

        public void Dispose()
        {
            if (!Process.HasExited)
            {
                Process.Kill(entireProcessTree: true);
                Process.WaitForExit();
            }

            Process.Dispose();
        }
    }
}
