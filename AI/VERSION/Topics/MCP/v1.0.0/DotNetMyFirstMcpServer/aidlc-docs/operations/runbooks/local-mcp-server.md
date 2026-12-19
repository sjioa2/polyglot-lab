# Runbook: Local MCP Server

## Purpose and scope

Use this runbook to start, test, and troubleshoot the local .NET MCP server. The HTTP transport is for local development at `http://localhost:6274`; the stdio transport is for MCP clients that launch the server as a child process. This runbook does not cover public hosting or production operations.

## Prerequisites

- .NET SDK matching the project's target framework (`net11.0`).
- PowerShell opened in the `DotNetMyFirstMcpServer` project directory.

Check the installed SDKs:

```powershell
dotnet --list-sdks
```

## Start the server over HTTP

From the project directory:

```powershell
dotnet run
```

Connect an MCP client to the root endpoint:

```json
{
  "servers": {
    "DotNetMyFirstMcpServer": {
      "type": "http",
      "url": "http://localhost:6274"
    }
  }
}
```

The endpoint speaks MCP over Streamable HTTP; it is not a browser UI. Stop the local server with `Ctrl+C`.

## Start the server over stdio

For a direct local run:

```powershell
dotnet run -- --stdio
```

For an MCP client, use `dotnet` as the command and pass the project path and stdio switch as arguments:

```json
{
  "type": "stdio",
  "command": "dotnet",
  "args": [
    "run",
    "--project",
    "C:\\path\\to\\DotNetMyFirstMcpServer.csproj",
    "--",
    "--stdio"
  ]
}
```

Replace the project path with its absolute path on your machine. Keep protocol traffic on standard input and standard output; diagnostics are written to standard error.

## Verify the server and tools

Run the transport integration tests:

```powershell
dotnet test .\tests\DotNetMyFirstMcpServer.Tests\DotNetMyFirstMcpServer.Tests.csproj
```

Stop any running instance of this project before the full suite; the HTTP integration test starts a server on port `6274`.

Use the MCP `tools/list` request to discover the exact tool names. Current tools are:

| Tool name | Arguments | Expected result |
| :--- | :--- | :--- |
| `add` | `a`, `b` | Their sum |
| `get_server_time` | None | UTC timestamp in `result.structuredContent.utcTime`, with a text fallback |
| `get_random_number` | Optional `min`, `max` | Random integer |

Example `tools/call` request for addition:

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "add",
    "arguments": {
      "a": 2,
      "b": 3
    }
  }
}
```

## Troubleshooting

| Symptom | Action |
| :--- | :--- |
| `Unknown tool` | Call `tools/list` and use the exact returned name, including underscores (for example, `get_server_time`, not `getservertime` or `CalculatorTools`). Restart the server after code changes. |
| Browser shows an error or no page | Connect with an MCP client; the HTTP root is an MCP endpoint, not a website. |
| HTTP server cannot bind to port 6274 | Stop the server instance started for this project with `Ctrl+C`, then retry. If it is running elsewhere, identify the listener before taking action; do not terminate an unverified process. |
| Stdio client receives non-JSON protocol output | Launch with `--stdio`; ensure diagnostic output is not redirected to standard output. |
| Build reports the server executable is locked | Stop only the confirmed server process using this project's executable, then rerun the build or tests. |
| Server-time response appears as text | Read `result.structuredContent.utcTime` for the machine-readable value. MCP clients may also show the text fallback. |

## Version and audit notes

When a fix changes this runbook or server behavior, record the change and current package/framework/SDK versions in `aidlc-docs/audit.md`. Do not bump package versions unless requested.
