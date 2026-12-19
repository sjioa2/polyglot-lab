# User Story: US-101 — Register MCP Tools and Return Structured Server-Time JSON

**External Link:** None — no external tracker is configured
**Parent Unit:** `unit-01-mcp-http-transport`
**Assignee:** Project Owner
**Priority:** Medium
**Status:** Awaiting Approval

## User Story

As a client using the .NET Model Context Protocol (MCP) server, I want to discover and call the calculator and server-time tools over HTTP or stdio, so I can perform calculations and consume the UTC timestamp as structured JSON.

## Acceptance Criteria

- [ ] **Given** an initialized server over HTTP or stdio, **When** an MCP client calls `tools/list`, **Then** the advertised tools include `add` and `get_server_time`.
- [ ] **Given** `add` is called with `a: 2` and `b: 3`, **When** the tool completes, **Then** the result is `5`.
- [ ] **Given** `get_server_time` is called, **When** the tool completes, **Then** `result.structuredContent.utcTime` contains a parseable UTC timestamp and a text fallback is present.
- [ ] **Given** this development server starts its HTTP transport, **When** it binds, **Then** it listens only at `http://localhost:6274`.
- [ ] **Given** the work is ready for review, **When** the required checks run, **Then** build, format, tests, and dependency audit results are recorded.

## Implementation Notes

The current working tree contains implementation and HTTP integration-test changes, but the AI-DLC plan/design approval is still pending. The stdio test currently verifies initialization; stdio tool-list coverage remains to be reviewed.

## Linked Bolts and Tasks

- `aidlc-docs/construction/bolts/bolt-01-http-and-stdio-transports/plan.md`
- No upgrade task is currently open.
