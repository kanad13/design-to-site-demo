# Design-to-Site Demo

A demo kit that shows a mixed audience of front-end engineers and senior leadership how Claude turns a design image into a working, tested website. Claude builds the "Fernly" landing page from a mockup, serves it locally, and checks its own work in the browser.

## Scope Boundaries

| Owned                                                                               | Out of Scope                                                      |
| :---------------------------------------------------------------------------------- | :---------------------------------------------------------------- |
| The design inputs, the live prompt, and the folder Claude opens (`030-workspace/`)  | Production deployment, hosting, or a backend for the contact form |
| The presenter playbook with Mermaid diagrams                                        | Other design tools or design-token pipelines such as Figma        |
| The mockup source and the script that renders it                                    | A mobile mockup (Claude designs the mobile layout)                |
| The rubric and probe that score a run, and the structure checks for this repository | Pixel-exact reproduction of the mockup                            |

## Start Here

- **Present the story to the whole room:** [020-playbook/010-business-overview.md](020-playbook/010-business-overview.md)
- **Go under the hood for engineers:** [020-playbook/020-technical-walkthrough.md](020-playbook/020-technical-walkthrough.md)
- **Run the live demo:** [020-playbook/030-presenter-runbook.md](020-playbook/030-presenter-runbook.md)
- **See what Claude receives:** [030-workspace/README.md](030-workspace/README.md)
- **Change the design:** [050-design-source/README.md](050-design-source/README.md)
- **Check plan and decisions:** [010-docs/010-plan.md](010-docs/010-plan.md) and [010-docs/020-decisions.md](010-docs/020-decisions.md)
- **Verify the repository and score a run:** [090-tests/README.md](090-tests/README.md)

## Repository Map

| Path                                              | Purpose                                                                         |
| :------------------------------------------------ | :------------------------------------------------------------------------------ |
| [010-docs/](010-docs/README.md)                   | Active plan and architectural decisions.                                        |
| [020-playbook/](020-playbook/README.md)           | Audience guides with Mermaid diagrams, presenter runbook, and design objective. |
| [030-workspace/](030-workspace/README.md)         | The only folder Claude opens; presenters copy it outside this repository.       |
| [040-scripts/](040-scripts/README.md)             | Script that prepares the show copy of the workspace.                            |
| [050-design-source/](050-design-source/README.md) | Mockup HTML and the script that renders it into the workspace.                  |
| `060-`–`080-`                                     | Reserved for future domain folders.                                             |
| [090-tests/](090-tests/README.md)                 | Structure checks, scoring rubric, browser probe, and screenshot comparison.     |

## Setup and Run

```bash
# Verify repository structure, links, workspace isolation, and kit consistency
./090-tests/run_all.sh

# Prepare a fresh show copy outside the repository (re-run to reset between rehearsals)
./040-scripts/copy_workspace.sh ~/demo/fernly

# Re-render the mockup image after editing 050-design-source/mockup.html
./050-design-source/render_mockup.sh
```

On Windows, copy the `030-workspace` folder to a location outside the repository in File Explorer, and delete the copy to reset.

See [090-tests/README.md](090-tests/README.md) for the full verification gates.

## License

MIT. See [LICENSE](LICENSE).
