# Intent: Local MCP Server

**Owner:** Project Owner
**Date (UTC):** 2026-12-19
**Status:** Draft — confirm scope and sign-off through the AI-DLC workflow

## 1. Business problem

Provide a small .NET MCP server that client developers can run locally and use to learn and verify MCP tool discovery and invocation across HTTP and stdio transports.

## 2. Target outcome and success metrics

- **Primary outcome:** MCP clients initialize the server, discover its tools, and invoke them through the supported local transports.
- **Quality outcome:** Focused integration tests verify transport initialization and representative tool responses; server-time output carries a parseable UTC value.

## 3. Scope

### In scope

- Loopback Streamable HTTP at `http://localhost:6274`.
- Stdio operation for MCP clients that launch the server.
- Calculator, server-time, and random-number tools.
- Integration tests and local operation documentation.

### Out of scope

- Public internet hosting, authentication, deployment infrastructure, databases, and production operations.
- Changing the .NET target or MCP SDK versions without an approved upgrade task.

## 4. Constraints and non-functional requirements

- **Runtime:** .NET `net11.0`, SDK pinned through `global.json`.
- **MCP SDK:** `2.5.0`.
- **Security:** Keep the development HTTP listener on loopback; do not expose secrets in logs.
- **Protocol:** Preserve clean stdio protocol output and return server timestamps in UTC.

## 5. Proposed units

1. **Unit 01:** Local MCP HTTP and stdio transports with discoverable sample tools.
