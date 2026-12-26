# Dual-Mode Portfolio Tasks

**Approved**: 2026-12-26 - user: "approved. use luna 6 subagent so implement."

**Slice gate**: `docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`
**Run all**: `docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`
**Build**: `docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`

## Slices

- [x] **S1** Add terminal-first view, explicit mode switching, and retained web layout and fallback - MODE-01, MODE-02, MODE-05, MODE-10.
  Where: `index.html`, `styles.css`, `script.js`, `tests/`.
- [x] **S2** Persist the chosen mode and handle unavailable storage - MODE-03, MODE-04.
  Where: `script.js`, `tests/`.
- [x] **S3** Display translated portfolio content through safe local commands and finish accessibility and responsive coverage - MODE-06, MODE-07, MODE-08, MODE-09.
  Where: `index.html`, `styles.css`, `script.js`, `tests/`.

## Checks

**C1** - Walk both modes, keyboard controls, and terminal output at representative widths (MODE-02, MODE-07, MODE-09).
Proof: browser walk recorded in Handoff.

## Handoff

**Settled mid-build:** none.
**Dispatched:** none.
**Walked:** Playwright Chromium opened `/` in terminal mode, submitted help and each profile command, followed the mode controls by keyboard, switched PT to EN and back, checked the contact link, and navigated the web experience section. Both modes were exercised at 320, 768, and 1440 CSS pixels; the no-JavaScript web view was checked separately.
