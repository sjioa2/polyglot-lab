# Bolt Design: Local MCP HTTP and Package stdio

**Parent Unit:** `unit-01-mcp-http-transport`
**Related ADRs:** None
**Status:** Draft — calculator scope amendment awaiting human approval

## 1. Architecture & Component Flow
1. A local HTTP MCP client sends Streamable HTTP requests to `http://localhost:6274`.
2. The ASP.NET Core MCP endpoint handles the protocol request and dispatches registered random-number and calculator tools.
3. The server binds only to the loopback host; it is not intended to be a public service.
4. The packaged MCP server continues to support stdio so existing NuGet MCP clients can launch it as a child process.

## 2. Data Models & Contracts
There is no application persistence or custom business DTO in this Bolt.

### Registered tool contracts
| MCP tool name | Arguments | Behavior |
| :--- | :--- | :--- |
| `get_random_number` | `min` (inclusive), `max` (exclusive) | Returns a random integer in the requested range. |
| `add` | `a`, `b` (numbers) | Returns the sum of the two arguments. |
| `get_server_time` | None | Returns the current UTC time in ISO-8601 format. |

### HTTP MCP contract
- Transport: Streamable HTTP.
- Local endpoint: `http://localhost:6274` (MCP endpoint at the root route).
- Session mode: stateless.
- Protocol behavior: valid MCP initialization requests return an MCP initialization result; tool discovery and invocation remain available.

### Package contract
- Preserve stdio for the NuGet MCP tool invocation described in `.mcp/server.json` and the publishing instructions.
- The package's declared transport and launch arguments must agree with the executable's stdio mode.

## 3. Edge Cases & Error Handling
| Scenario | Expected Behavior |
| :--- | :--- |
| HTTP endpoint is not running | Local client reports a connection failure; no website UI is expected at the MCP endpoint. |
| Invalid MCP request | The MCP transport returns a protocol-level error; do not silently substitute a successful response. |
| Port 6274 is already occupied | Startup fails visibly with the bind error. |
| Package client launches the server over stdio | The process uses stdio and does not redirect protocol messages to HTTP or console logs. |
| Request comes through a non-loopback host | Do not expose this development server to external interfaces. |

## 4. Security & Non-Functional Notes
- Bind the development HTTP listener to loopback only.
- Do not add permissive CORS or wildcard host validation; neither is needed for local MCP clients.
- Keep stdio protocol output free of diagnostic logs.
- Do not add authentication or production hosting as part of this local-development Bolt.

## 5. Test Plan
- Add focused coverage for a successful HTTP MCP initialization at the configured route.
- Verify tool discovery remains available over HTTP.
- Verify HTTP tool discovery includes `add` and `get_server_time`.
- Call `add` with `a=2` and `b=3` and verify the result is `5`.
- Call `get_server_time` and verify it returns a parseable UTC ISO-8601 timestamp.
- Verify package/stdio launch mode remains compatible with its declared package metadata.
- Verify stdio tool discovery includes both calculator tools.
- Build and run the focused tests; perform a local HTTP smoke check if automated host testing cannot verify the actual listener binding.
