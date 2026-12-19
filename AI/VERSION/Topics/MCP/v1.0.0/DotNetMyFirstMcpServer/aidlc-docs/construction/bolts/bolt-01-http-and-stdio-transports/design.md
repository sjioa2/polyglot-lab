# Bolt Design: Local MCP HTTP and Package stdio

**Work Item(s):** `US-101`
**Parent Unit:** `unit-01-mcp-http-transport`
**Assignee:** Project Owner
**Related ADRs:** None
**Status:** Draft — calculator scope amendment awaiting human approval

## 1. Pre-Flight Stack & Dependency Compatibility Check

- **Verified runtime / SDK:** .NET SDK `11.0.101`; target framework `net11.0`.
- **MCP packages:** `ModelContextProtocol` and `ModelContextProtocol.AspNetCore` `2.5.0`.
- **New / updated dependencies:** None.
- **Shared files impacted:** Server registration, calculator tools, integration tests, and local docs.

## 2. Architecture & Component Flow
1. A local HTTP MCP client sends Streamable HTTP requests to `http://localhost:6274`.
2. The ASP.NET Core MCP endpoint handles the protocol request and dispatches registered random-number and calculator tools.
3. The server binds only to the loopback host; it is not intended to be a public service.
4. The packaged MCP server continues to support stdio so existing NuGet MCP clients can launch it as a child process.

## 3. Data Models & Contracts

There is no application persistence.

### Registered tool contracts
| MCP tool name | Arguments | Behavior |
| :--- | :--- | :--- |
| `get_random_number` | `min` (inclusive), `max` (exclusive) | Returns a random integer in the requested range. |
| `add` | `a`, `b` (numbers) | Returns the sum of the two arguments. |
| `get_server_time` | None | Returns ISO-8601 UTC text and structured JSON at `structuredContent.utcTime`. |

### HTTP MCP contract
- Transport: Streamable HTTP.
- Local endpoint: `http://localhost:6274` (MCP endpoint at the root route).
- Session mode: stateless.
- Protocol behavior: valid MCP initialization requests return an MCP initialization result; tool discovery and invocation remain available.

### Package contract
- Preserve stdio for the NuGet MCP tool invocation described in `.mcp/server.json` and the publishing instructions.
- The package's declared transport and launch arguments must agree with the executable's stdio mode.

## 4. Edge Cases & Error Handling
| Scenario | Expected Behavior |
| :--- | :--- |
| HTTP endpoint is not running | Local client reports a connection failure; no website UI is expected at the MCP endpoint. |
| Invalid MCP request | The MCP transport returns a protocol-level error; do not silently substitute a successful response. |
| Port 6274 is already occupied | Startup fails visibly with the bind error. |
| Tool call uses a C# class name or incorrect MCP name | `tools/list` is authoritative; clients call names such as `add` and `get_server_time`. |
| Package client launches the server over stdio | The process uses stdio and does not redirect protocol messages to HTTP or console logs. |
| Request comes through a non-loopback host | Do not expose this development server to external interfaces. |

## 5. Security & Non-Functional Notes
- Bind the development HTTP listener to loopback only.
- Do not add permissive CORS or wildcard host validation; neither is needed for local MCP clients.
- Keep stdio protocol output free of diagnostic logs.
- Do not add authentication or production hosting as part of this local-development Bolt.

## 6. Test Plan
- Add focused coverage for a successful HTTP MCP initialization at the configured route.
- Verify tool discovery remains available over HTTP.
- Verify HTTP tool discovery includes `add` and `get_server_time`.
- Call `add` with `a=2` and `b=3` and verify the result is `5`.
- Call `get_server_time` and verify `structuredContent.utcTime` is a parseable UTC ISO-8601 timestamp and the text fallback remains present.
- Verify package/stdio launch mode remains compatible with its declared package metadata.
- **Remaining:** Verify stdio tool discovery includes both calculator tools; existing stdio integration coverage verifies initialization only.
- Build and run the focused tests; perform a local HTTP smoke check if automated host testing cannot verify the actual listener binding.
