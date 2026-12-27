# AI Coding Agent Workspace (`agentic-lab`)

Dedicated workspace for prototyping and testing AI coding agents in TypeScript/Node.

## Folder Layout
- `src/` — Agent logic and typed modules
- `tests/` — Unit tests using Node's built-in test runner (`node:test`)
- `scripts/` — Helper and automation scripts
- `.cursor/rules/` — Project-scoped agent guardrails

## Commands
- `npm install` — Install dependencies (`typescript`, `@types/node`)
- `npm run typecheck` — Run strict TypeScript typechecking
- `npm run build` — Compile TypeScript to `dist/`
- `npm test` — Build and run unit tests
- `npm run start:dry-run` — Execute the dry-run agent stub
