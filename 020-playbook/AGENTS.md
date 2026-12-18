# Playbook Instructions (`020-playbook/`)

Extends [../AGENTS.md](../AGENTS.md) for files inside `020-playbook/`.

## Scope Guard

- Keep only presenter-facing material here: audience guides, the runbook, and the design objective. Never place the live prompt here; [../030-workspace/prompt.md](../030-workspace/prompt.md) owns it, so link to it instead.
- Never copy playbook text into `030-workspace/`. The live agent must not see speaker notes.

## Local Rules

- Write [010-business-overview.md](010-business-overview.md) in plain language with none of the jargon that `090-tests/test_structure.py` bans. A leader with no web background must follow every sentence and every diagram label.
- Give every heading in the two audience guides one verified Mermaid diagram, with a `**Diagram: ...**` caption above each fence. Verify with the `mermaid-architect` helper in strict mode and inspect the rendered images.
- State measured numbers (run times, pass counts) only in commit notes, not in these documents, so the text stays true when the kit changes.
- **Articulation:** Write for presenters and for a mixed audience of leadership and engineers in short, direct active sentences (~Fog 10; everyday words over jargon) per root [AGENTS.md](../AGENTS.md).
