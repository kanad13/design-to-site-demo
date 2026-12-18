# Design Source Instructions (`050-design-source/`)

Extends [../AGENTS.md](../AGENTS.md) for files inside `050-design-source/`.

## Scope Guard

- Keep only the mockup source and its render script here. Never copy this folder, or text from `mockup.html`, into `030-workspace/`; the workspace receives only the rendered PNG, `copy.md`, and `assets/`.

## Local Rules

- Use the font stack `Arial, "Liberation Sans", Helvetica, sans-serif` and no web fonts ([ADR-030](../010-docs/020-decisions.md)).
- Keep every string in `mockup.html` identical to `030-workspace/inputs/copy.md`; the structure tests compare them.
- Reference artwork from `030-workspace/inputs/assets/` so the mockup and the workspace share one copy.
- Re-render and commit the PNG together with any change to `mockup.html`.
- **Articulation:** Write for maintainers in short, direct active sentences (~Fog 10; everyday words over jargon) per root [AGENTS.md](../AGENTS.md).
