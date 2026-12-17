# Copilot instructions: Project Tracker Dashboard

## Project
A small project-work tracker dashboard (tasks, statuses, simple charts). It exists to practise operating and governing AI agents in the SDLC (exam GH-600).

## Stack
- TypeScript, React (Vite) frontend, Node (Express) API, Vitest for tests.

## Conventions
- Small, focused PRs. One issue = one PR.
- Every behavior change includes or updates a test.
- Never commit secrets. Use environment variables and `.env.example`.
- Prefer small pure functions; keep UI components free of data-fetching logic.

## Working agreement for agents
- Plan first: for non-trivial tasks, output a structured plan (goal, files to change, risks, test plan) and wait for approval before editing.
- Do not modify `.github/workflows/`, rulesets, or dependency manifests unless the issue explicitly asks for it.
- Record significant decisions in `docs/decisions/` as short ADRs.
- Reference the issue number in every PR description and list how success criteria were verified.
