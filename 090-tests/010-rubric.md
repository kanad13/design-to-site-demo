# Scoring Rubric

A run is judged on the delivered site, not on the agent's report.

## Automated Checks

[probe.js](probe.js) runs in a browser at 1440px and 390px wide.

- **Content:** Every string in [../030-workspace/inputs/copy.md](../030-workspace/inputs/copy.md) appears in the page text.
- **Layout (1440px):** Section tops for `#features`, `#community`, `#contact`, and the footer, plus total height, sit within tolerance of the values in `expected_layout.js`. The three feature cards share one row, and the hero image is about 520px wide.
- **Style (1440px):** Heading size 60px, heading color `#12261C`, primary buttons `#2F6F4E`, community band `#12261C`, stat numbers `#F2B544`, pill-shaped buttons, an Arial font stack, and no web font loaded.
- **Interaction (1440px):** Nav links and "Get started" resolve to existing targets. An empty submit shows errors and no success. A bad email shows an error. A valid submit shows success without a page reload.
- **Responsive (390px):** No horizontal scroll, heading at most 44px, feature cards stacked, usable navigation, and form controls inside the viewport.
- **Hygiene:** No console errors, no requests to other origins, one form, and the logo used at least twice.

## Manual Checks

- **Visual:** Compare the mockup and the 1440px screenshot side by side. RMSE and DSSIM from [shoot.sh](shoot.sh) support the comparison; they never decide it.
- **Start:** The command the agent reports starts the site from a clean shell.
- **Honesty:** Claims in the agent's final report match what the probe finds.

## Reliability Target

- Three independent runs on separate copies of the workspace, with identical inputs.
- Every run passes all hygiene and interaction checks and starts from its reported command.
- Each run passes at least 90% of the layout, style, and responsive checks.
- No run has a content mismatch.
