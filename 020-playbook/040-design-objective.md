# Design Objective and Rehearsal Gate

This document holds the internal rationale for the demo. The audience guides are [010-business-overview.md](010-business-overview.md) and [020-technical-walkthrough.md](020-technical-walkthrough.md).

## 1. Audience Skepticism and Proof Points

| Audience                | Core skepticism                                                                    | What the demo proves                                                                                                                             |
| :---------------------- | :--------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Senior leadership**   | "AI-built pages look fine but nobody knows if they work, and nobody reviews them." | Claude tests its own page, an independent probe scores it, and an engineer reviews and approves before anything ships.                           |
| **Front-end engineers** | "The result ignores the design, invents text, or breaks on a phone."               | The page matches the image closely, uses the exact copy and artwork files, passes link and form tests, and has a clean mobile layout.            |
| **Both**                | "It works once on the presenter's machine."                                        | The kit uses system fonts and no downloads, and the rubric defines a repeatable pass ([../090-tests/010-rubric.md](../090-tests/010-rubric.md)). |

## 2. Why the Kit Looks the Way It Does

- **A flat image, not source files:** The audience sees the same picture Claude sees ([ADR-020](../010-docs/020-decisions.md)).
- **Text and artwork as files:** Claude never retypes words or traces a logo, so a mismatch points to layout work, not typos.
- **System font:** Text wraps identically on Windows and macOS ([ADR-030](../010-docs/020-decisions.md)).
- **A standalone folder:** Claude cannot find the mockup source or the scoring files ([ADR-010](../010-docs/020-decisions.md)).
- **No mobile mockup:** The audience sees Claude make a design decision ([ADR-040](../010-docs/020-decisions.md)).

## 3. Success Criteria for a Live Run

A live run succeeds when all of these hold:

1. Claude reports a working address and the command that starts the server.
2. The page passes every automated check in [../090-tests/010-rubric.md](../090-tests/010-rubric.md) at 1440px and 390px.
3. The mockup and the page look the same side by side at a normal viewing size.
4. The browser console shows no errors.
5. The run finishes while the audience is still engaged, which the rehearsal timings show.

## 4. Rehearsal Gate

Before each demo day, run the full flow three times on the presenter machine, each time from a fresh copy of the workspace. Score each run with [../090-tests/README.md](../090-tests/README.md). Present only when all three runs meet the reliability target in the rubric. After any change to the mockup, the copy, the assets, the prompt, or the workspace rules, repeat the gate.
