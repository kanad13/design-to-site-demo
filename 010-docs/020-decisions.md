# Context and Architectural Decisions

## Project Context

- **Audience:** Front-end engineers and senior leadership in one room.
- **Surface:** Claude desktop on Windows runs the live session; the repository is maintained on macOS.
- **Design:** One desktop mockup of the fictional "Fernly" landing page. No mobile mockup exists.
- **Environment:** The presenter machine has no guaranteed Python or Node install, so the site uses no build step and no downloaded packages.

**Revisit context when:** The audience, the presenter machine, or the demo design changes.

---

## ADR-010 - Open a standalone copy of the workspace, not the repository

### Selected approach

Claude opens a copy of `030-workspace/` that lives outside this repository. The copy holds only the task, the inputs, and an empty `site/` folder. Presenters create it with [040-scripts/copy_workspace.sh](../040-scripts/copy_workspace.sh) or by copying the folder in File Explorer, and reset by deleting it and copying again. Presenters keep the Worktree option off in Claude desktop.

### Rejected approaches

- `Open 030-workspace/ inside the repository`: Claude Code loads `CLAUDE.md` and `AGENTS.md` from parent folders, so the repository rules would load into the live session; a worktree session would copy the whole repository, including the mockup source.
- `Deny rules for answer-key folders`: Read deny rules do not block every Bash path.

### Revisit when

- Claude Code stops loading parent-folder instruction files, or desktop sessions stop offering worktree isolation.

---

## ADR-020 - Supply the design as a flat image with copy and assets as files

### Selected approach

The design arrives as `design-desktop.png`. Exact text lives in `copy.md`, and the logo and illustration live in `assets/`. The prompt names the font and the primary color. Claude decides layout details from pixels, while text, artwork, and the two pinned values leave no room for guessing.

### Rejected approaches

- `HTML or Figma source`: Hands Claude the answer or adds account setup, which changes what the demo shows.
- `Image only`: Forces Claude to read text and trace artwork from pixels, which adds typos and drift.

### Revisit when

- The audience wants to see a design tool integration instead of an image.

---

## ADR-030 - Use the Arial system font and no web fonts

### Selected approach

The mockup and the prompt both use `Arial, "Liberation Sans", Helvetica, sans-serif`. Windows and macOS ship Arial, and Liberation Sans matches its metrics on Linux, so text wraps the same way on every presenter machine. The prompt forbids web fonts and downloads.

### Rejected approaches

- `Helvetica Neue`: Windows lacks it, so text widths and line wraps differ from the mockup.
- `system-ui`: Resolves to a different font on each operating system, which shifts layout between machines.
- `Bundled web font`: Adds a file Claude must load and a download path the workspace rules forbid.

### Revisit when

- The mockup needs a typeface that Arial cannot represent.

---

## ADR-040 - Leave the mobile layout to Claude

### Selected approach

The prompt states that no mobile mockup exists and asks for a clean mobile layout in the same style. The rubric checks mobile behavior (no horizontal scroll, stacked cards, usable navigation) and never compares it to an image.

### Rejected approaches

- `Supply a mobile mockup`: Doubles the design work and removes the audience's chance to see Claude make a design decision.

### Revisit when

- Audience feedback asks for a pixel-matched mobile view.

---

## ADR-050 - Score a run with a fixed rubric, a browser probe, and a visual check

### Selected approach

[090-tests/010-rubric.md](../090-tests/010-rubric.md) defines pass criteria before any run. [090-tests/probe.js](../090-tests/probe.js) measures content, layout, style, interaction, responsive behavior, and hygiene in a real browser. Screenshot metrics from [090-tests/shoot.sh](../090-tests/shoot.sh) support, and never replace, a side-by-side visual check.

### Rejected approaches

- `Pixel-diff threshold as the pass test`: Anti-aliasing noise and legitimate font rendering differences produce false failures.
- `Trust the agent's own report`: The agent grades its own work.

### Revisit when

- The probe passes every run and stops separating good builds from weak ones.

---

## ADR-060 - Exempt the workspace internals from numbering and pairing

### Selected approach

`030-workspace/` contains `inputs/`, `inputs/assets/`, `site/`, `prompt.md`, and `CLAUDE.md` with plain names, and only its root carries `README.md` and `AGENTS.md`. The prompt names these paths, so plain names read naturally, and one rules file keeps the live agent's context short. `CLAUDE.md` holds a one-line import of `AGENTS.md` because older Claude Code versions read only `CLAUDE.md`. [090-tests/test_structure.py](../090-tests/test_structure.py) encodes the exemption.

### Rejected approaches

- `Numbered workspace folders`: The live prompt would read "inputs in 020-inputs", which distracts the audience.
- `README.md and AGENTS.md in every workspace subfolder`: Adds files the live agent reads for no benefit.

### Revisit when

- Claude Code reads `AGENTS.md` in every supported version, which makes `CLAUDE.md` unnecessary.
