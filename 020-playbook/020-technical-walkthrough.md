# How Claude Builds and Tests a Site From a Design Image

> Looking for the non-technical story first? Start with [010-business-overview.md](010-business-overview.md).

Claude starts from a flat design image plus a few files, writes a static site, serves it, looks at it in a browser, and repairs the differences it finds. This guide follows one run from the inputs to the score.

**Diagram: A build-and-look loop turns fixed inputs into a tested site**

```mermaid
---
title: "Inputs, Loop, and Tested Site"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    IN["Fixed Inputs<br/>━━━<br/>Image, copy, artwork, task"]:::c1
    LOOP["Build and Look Loop<br/>━━━<br/>Write, serve, screenshot, fix"]:::c2
    SITE["Tested Site<br/>━━━<br/>Static files in site/"]:::c3

    IN -->|"feed"| LOOP
    LOOP -->|"ends when checks pass"| SITE
```

## 1. Why a Closed Loop Beats a Single Reply

A single chat reply returns code that nobody has run. An agent runs its own output: it starts a server, opens the page, reads what the browser shows, and corrects mistakes before it reports. The "Done means" list in [../030-workspace/prompt.md](../030-workspace/prompt.md) turns that behavior on by asking for a screenshot comparison, a list of differences, a link and form test, and a console check.

**Diagram: An agent reads its own tool output before it reports**

```mermaid
---
title: "Single Reply vs Closed Loop"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    TASK["Design Task<br/>━━━<br/>Image to working page"]:::c1
    CHAT["Single Reply<br/>━━━<br/>Code nobody ran"]:::c5
    AGENT["Agent Loop<br/>━━━<br/>Writes and runs the page"]:::c2
    TOOLS["Tool Output<br/>━━━<br/>Screenshots, errors, test results"]:::c4
    DONE["Checked Page<br/>━━━<br/>Reported with evidence"]:::c3

    TASK -->|"chat mode"| CHAT
    TASK -->|"agent mode"| AGENT
    AGENT -->|"runs tools"| TOOLS
    TOOLS -->|"differences found"| AGENT
    TOOLS -->|"all checks pass"| DONE
```

## 2. What Claude Receives

Claude opens a standalone copy of [../030-workspace/](../030-workspace/README.md). Each file removes one kind of guesswork:

| File                        | What it fixes                                                                                                                 |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `inputs/design-desktop.png` | Layout, spacing, and the look of the page at 1440px wide.                                                                     |
| `inputs/copy.md`            | The exact text, so Claude does not retype or reword it. It also names the section ids `features`, `community`, and `contact`. |
| `inputs/assets/`            | The logo and the plant illustration as SVG files, so Claude does not trace artwork from pixels.                               |
| `prompt.md`                 | The task, the font (Arial, a system font), the primary color `#2F6F4E`, and the "Done means" checklist.                       |
| `AGENTS.md`                 | The guardrails: stay in the folder, install nothing, use no web fonts, serve with a tool already on the machine.              |

**Diagram: Each input removes one kind of guesswork from the build**

```mermaid
---
title: "What Each Input Pins Down"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    IMG["Design Image<br/>━━━<br/>Layout and spacing"]:::c1
    COPY["Copy File<br/>━━━<br/>Exact wording"]:::c1
    ART["Artwork Files<br/>━━━<br/>Logo and illustration"]:::c1
    TASK["Task and Rules<br/>━━━<br/>Font, color, checklist"]:::c1
    BUILD["Claude's Build<br/>━━━<br/>Static site in site/"]:::c2

    IMG -->|"fixes the look"| BUILD
    COPY -->|"fixes the text"| BUILD
    ART -->|"fixes the artwork"| BUILD
    TASK -->|"fixes the method"| BUILD
```

## 3. The Loop, Step by Step

Claude works in this order. The browser step is the one the audience can watch in the Browser pane of Claude desktop.

**Diagram: Claude builds first and then checks the page against the design before it reports**

```mermaid
---
title: "One Run From Task to Report"
---
sequenceDiagram
    actor Presenter
    participant Claude
    participant Browser
    participant Site as site folder
    participant Server as Local web server

    Presenter->>Claude: Follow prompt.md
    Claude->>Site: Read AGENTS.md, prompt.md, and inputs
    Claude->>Site: Write index.html, styles.css, script.js
    Claude->>Server: Start a static server for site
    Claude->>Browser: Open the page at 1440px and 390px
    Browser-->>Claude: Screenshots
    Claude->>Claude: Compare with design-desktop.png and list differences
    Claude->>Site: Fix the differences that matter
    Claude->>Browser: Click links, submit the form, read the console
    Browser-->>Claude: Results and errors
    Claude-->>Presenter: URL, start command, and what it checked
```

## 4. What the Inputs Pin Down and What Claude Decides

The inputs fix everything a reviewer would call "wrong if different": text, artwork, colors, font, and the desktop layout. Claude decides what the image cannot show. Across rehearsal runs, Claude chose a one-column mobile layout with a menu button, link targets for the buttons, hover and focus states, and the wording of form errors.

**Diagram: The inputs and Claude's choices together define the finished site**

```mermaid
---
title: "Pinned by Inputs, Decided by Claude"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    PIN["Pinned by Inputs<br/>━━━<br/>Text, artwork, colors, font<br/>Desktop layout"]:::c1
    SITE["Finished Site<br/>━━━<br/>One working page"]:::c3
    FREE["Decided by Claude<br/>━━━<br/>Mobile layout, link targets<br/>Hover states, error wording"]:::c2

    PIN -->|"fixes"| SITE
    FREE -->|"fills the gaps"| SITE
```

## 5. How a Run Is Scored

[../090-tests/probe.js](../090-tests/probe.js) runs in a real browser after Claude finishes. It measures content, layout, style, interaction, responsive behavior, and hygiene against [../090-tests/010-rubric.md](../090-tests/010-rubric.md). A side-by-side screenshot review comes next, because numbers cannot judge taste. Claude never sees the probe or the rubric, since they live outside the workspace.

**Diagram: A scripted probe and a visual review score the same finished site**

```mermaid
---
title: "Two Ways to Score a Run"
---
flowchart LR
    classDef default fill:#64748B1F,stroke:#64748B,stroke-width:1.5px;
    classDef c1 fill:#2563EB24,stroke:#3B82F6,stroke-width:2px;
    classDef c2 fill:#7C3AED24,stroke:#8B5CF6,stroke-width:1.5px;
    classDef c3 fill:#05966924,stroke:#10B981,stroke-width:1.5px;
    classDef c4 fill:#D9770624,stroke:#F59E0B,stroke-width:1.5px;
    classDef c5 fill:#DC262624,stroke:#EF4444,stroke-width:2px;

    SITE["Finished Site<br/>━━━<br/>Served locally"]:::c2
    PROBE["Browser Probe<br/>━━━<br/>Six check categories"]:::c4
    SHOT["Screenshot Review<br/>━━━<br/>Mockup beside the page"]:::c4
    VERDICT["Verdict<br/>━━━<br/>Pass or fix the inputs"]:::c3

    SITE -->|"measured by"| PROBE
    SITE -->|"compared by eye in"| SHOT
    PROBE -->|"counts"| VERDICT
    SHOT -->|"judges"| VERDICT
```
