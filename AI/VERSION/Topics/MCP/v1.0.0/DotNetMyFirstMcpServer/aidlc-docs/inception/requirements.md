# Requirements: Local MCP Server

**Status:** Draft — pending human review

## Functional requirements

- The server supports local Streamable HTTP at `http://localhost:6274`.
- The server supports stdio when launched with `--stdio`.
- MCP clients can discover `add`, `get_server_time`, and `get_random_number`.
- `add` returns the sum of its numeric inputs.
- `get_server_time` provides an ISO-8601 UTC value in `structuredContent.utcTime` and a text fallback.

## Non-functional requirements

- HTTP remains bound to loopback for local development.
- Stdio protocol messages use standard input/output; diagnostics use standard error.
- Tool calls and transport initialization have integration-test coverage.
- Package and runtime version changes follow the approved upgrade workflow.
