# Design-to-site demo playbook

Shows a coworker audience that Claude Code turns a design image into a working, tested site.

## What to prepare
- One mockup image at 1440px width (`kit/design-desktop.png`).
- `kit/copy.md`: the exact text, so Claude does not invent wording.
- `kit/assets/`: logo and illustration files, so Claude does not trace artwork.
- Prompt: `prompts/prompt-v1.md`.

## Demo order
1. Show `kit/design-desktop.png` full screen. Walk through header, hero, cards, stats band, form.
2. Open an empty session folder. Copy in the contents of `kit/`.
3. Paste `prompts/prompt-v1.md`. Attach the image with the + button, or paste it.
4. Let Claude build. In the desktop app, open the Browser pane to watch the screenshots and fixes.
5. End with the mockup and the live site side by side.

## Why the prompt works
- The brief names exact values (font, primary color, widths), so Claude does not estimate them from pixels.
- The "Done means" list turns the request into a checkable target: serve, screenshot, compare, fix, check console, report the URL.
- Text and artwork arrive as files, so the only open question is layout.

## Evidence (design: Fernly landing page, prompt v1, no changes between runs)
| Run | Desktop checks | Mobile checks | Console | Screenshot RMSE vs mockup |
|---|---|---|---|---|
| Trial 1 | 37/37 | 14/14 | clean | 0.055 |
| Trial 2a | 37/37 | 14/14 | clean | 0.050 |
| Trial 2b | 37/37 | 14/14 | clean | 0.046 |
| Trial 2c | 37/37 | 14/14 | clean | 0.028 |

Each run used a fresh subagent that saw only the kit and the prompt. Scoring used `scoring/probe.js` and `scoring/shoot.sh`, with criteria fixed in `scoring/rubric.md` before the first result.

## Known limits
- One design, four runs, one model. Passing here does not prove the process holds for complex designs.
- The probe passed every run, so it cannot rank them. It would not catch a visual flaw it does not test.
- The mockup has no mobile view. Claude chose the mobile layout, and the four choices differ (for example, whether "Get started" stays in the mobile header).
- Each run took 4 to 6.5 minutes and about 100k to 120k tokens. Run the demo once beforehand.
- Claude adds things the mockup does not show: a sticky header, hover and focus states, form error messages.
- Port 8101 was already in use on this machine. Tell Claude to pick a free port.

## Re-running the scoring
1. Serve `scoring/` on a free port: `python3 -m http.server 9090 --bind 127.0.0.1 --directory scoring`
2. Open the built site in a browser at 1440px (then 390px) and load `probe.js` through a script tag; read `window.__probeResult`.
3. `scoring/shoot.sh URL OUTDIR` writes screenshots, a side-by-side image and RMSE.
