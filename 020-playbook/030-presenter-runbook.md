# Presenter Runbook (Launch First, Cue by Events)

A run varies in length, so cues follow what Claude does on screen, not the clock. Rehearse on the presenter machine and note your own timings.

## Pre-Flight

1. **Make a fresh copy of the workspace.** Copy the `030-workspace` folder from this repository to a folder outside the repository, such as `C:\demo\fernly`. In File Explorer, copy the folder, paste it into `C:\demo`, and rename it. To reset, delete the copy and copy again. On macOS or Linux, run `./040-scripts/copy_workspace.sh ~/demo/fernly`.
2. **Open the copy in Claude desktop.** Choose the Code tab, select the copied folder, and keep the **Worktree** option off. A worktree would copy this whole repository into the session ([ADR-010](../010-docs/020-decisions.md)).
3. **Arrange three views:**
   - **Window A (Claude):** Claude desktop with the copied folder open and the Browser pane available. Find where the pane opens in your app version during rehearsal.
   - **Window B (Playbook):** Rendered Markdown with two tabs: [010-business-overview.md](010-business-overview.md) and [020-technical-walkthrough.md](020-technical-walkthrough.md).
   - **Window C (Design):** `inputs\design-desktop.png` from the copy, full screen on the second display.
4. **Check the machine once.** Run the demo once before the audience arrives. If Claude cannot start a web server, install Python or Node first, because the workspace rules forbid installing during the run.
5. **Match the permission mode.** Approve prompts the same way in rehearsal and live, so no unexpected approval dialog interrupts the flow.

## Choreography

The trigger sentence is: `Follow prompt.md. The design and inputs are in inputs/.` The task itself lives in [../030-workspace/prompt.md](../030-workspace/prompt.md). Show that file if the audience asks what Claude was told.

| Cue on screen                                   | Active window        | What to show and say                                                                                                                                                                                                                                        |
| :---------------------------------------------- | :------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Start**                                       | **C, then A**        | Show the design image. Name the sections: header, hero, three cards, numbers band, contact form. Open the `inputs` folder to show the text file and artwork. Type the trigger sentence in **A**.                                                            |
| **Claude reads files, then writes the page**    | **B, tab 1**         | Walk through the business overview: why the handoff is slow, what you will see, what stays human. Keep talking until Claude starts a web server.                                                                                                            |
| **Claude opens the page and takes screenshots** | **B, tab 2, then A** | Show the closed loop and the one-run sequence diagram, then switch to **A** and let the audience see the Browser pane. Say: "It is looking at its own work."                                                                                                |
| **Claude lists differences and fixes them**     | **A**                | Read one difference aloud, such as a button width or a spacing gap. Say: "This is the comparison with the image."                                                                                                                                           |
| **Claude tests links and the form**             | **B, tab 1, then A** | Show the two sets of checks. Say: "Claude tests it, and we test it separately."                                                                                                                                                                             |
| **Claude reports the address**                  | **C beside A**       | Put the design image and the live page side by side. Click "Get started" and the nav links. Submit the empty form, then a valid one. Switch the Browser pane to the mobile view from its Viewport menu to show the layout Claude designed without a mockup. |

If time allows, run the independent probe from [../090-tests/README.md](../090-tests/README.md) on the finished site and show the result.

## Questions the Audience Asks

- **Does this replace designers or engineers?** No. The designer owns the image, wording, and colors. The engineer reviews and approves. Claude removes the first rebuild and comparison.
- **Is the result pixel-exact?** No. It is close. Text, artwork, colors, and the font are pinned, and Claude estimates spacing from the image. Show the side-by-side image and the differences.
- **Why Arial?** Arial ships with Windows and macOS, so text wraps the same way on every machine ([ADR-030](../010-docs/020-decisions.md)).
- **What stops Claude from copying the answer?** The folder Claude opens holds no mockup source and no scoring files ([ADR-010](../010-docs/020-decisions.md)).
- **Did it download anything?** The workspace rules forbid downloads, CDN links, and web fonts, and the scoring probe checks for outside requests.
- **Who decides the mobile layout?** Claude does, because no mobile mockup exists ([ADR-040](../010-docs/020-decisions.md)).
- **How reliable is it?** Each rehearsal run is scored against the rubric in [../090-tests/010-rubric.md](../090-tests/010-rubric.md). A model can still vary between runs, which is why you rehearse.

## Demo-Day Recovery

- **If the first port is busy:** Claude picks another free port and reports it. Use the reported address.
- **If the Browser pane stays empty:** Open it from the app, then ask Claude for the address it reported.
- **If Claude stalls or an approval dialog hangs:** Answer the dialog. If the run is lost, delete the copied folder, copy `030-workspace` again, and restart with the trigger sentence while you take questions.
- **If the result misses the design:** Say "Compare the page with the design again and fix the differences." Then show that Claude repairs its own work.
