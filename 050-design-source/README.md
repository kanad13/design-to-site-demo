# Design Source (`050-design-source/`)

## Purpose

Holds the HTML source of the Fernly mockup and the script that renders it into the image Claude receives. This folder never ships inside the workspace.

## Start Here

Edit `mockup.html`, then run `./050-design-source/render_mockup.sh`. The script writes `030-workspace/inputs/design-desktop.png` and `090-tests/expected_layout.js`.

## Contents

- [AGENTS.md](AGENTS.md) — Local rules for design source files.
- `mockup.html` — The 1440px desktop design, with section ids that match `copy.md`.
- `render_mockup.sh` — Renders the PNG with headless Chrome and exports section offsets for the probe.

## Navigation

- Parent: [../README.md](../README.md)
- Workspace inputs: [../030-workspace/README.md](../030-workspace/README.md)
- Verification: [../090-tests/README.md](../090-tests/README.md)
