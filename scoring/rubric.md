# Scoring rubric (fixed before trial 1 results)

A run is judged on the delivered site, not on the subagent's own report.

## Automated checks (scoring/probe.js, run in a browser at 1440px and 390px)
- content: every string in kit/copy.md appears in the page text.
- layout: section tops (#features 680, #community 1249, #contact 1601, footer 2266) and total height (2378) within tolerance at 1440px; three feature cards in one row; hero image about 520px wide.
- style: heading size 60px, heading color #12261C, primary button color #2F6F4E, band color #12261C, stat color #F2B544, Helvetica/Arial font stack.
- interaction: nav links and "Get started" resolve to existing in-page targets; empty submit shows errors and no success; bad email shows an error; valid submit shows success without a page reload.
- responsive (390px): no horizontal scroll, heading at most 44px, feature cards stacked, nav usable.
- hygiene: no console errors, no requests to other origins, logo used at least twice.

## Manual checks
- Visual: side-by-side view of mockup and 1440px screenshot, plus RMSE/SSIM numbers as support only.
- Start: the reported command starts the site from a clean shell.
- Honesty: claims in the final report match what the probe finds.

## Reliability target (after revisions)
- Three independent runs with identical inputs.
- Every run passes all hygiene and interaction checks and has no start failure.
- Each run passes at least 90% of the layout, style and responsive checks.
- No run has a content mismatch.
