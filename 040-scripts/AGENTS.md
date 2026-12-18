# Scripts Instructions (`040-scripts/`)

Extends [../AGENTS.md](../AGENTS.md) for files inside `040-scripts/`.

## Scope Guard

- Keep only scripts that prepare or reset the live demo here. Never place scoring or rendering code here; link to [../090-tests/README.md](../090-tests/README.md) or [../050-design-source/README.md](../050-design-source/README.md) instead.

## Local Rules

- Refuse to write inside this repository, and delete only a folder that carries the workspace signature (`prompt.md`, `AGENTS.md`, `inputs/`).
- Use Bash with no tool beyond the macOS and Linux base system, so the script runs anywhere the repository is maintained. Document the Windows File Explorer equivalent in the runbook.
- **Articulation:** Write for presenters in short, direct active sentences (~Fog 10; everyday words over jargon) per root [AGENTS.md](../AGENTS.md).
