# Project State

## Decisions

No project-level architecture decisions recorded.

## Testing

The user approved automated browser tests and static content checks. The project has no existing test framework or test commands. Each acceptance criterion needs a test named after its requirement ID. Browser tests cover navigation, language selection, command behavior, responsive layout, keyboard interaction, and the no-JavaScript fallback. The proposed tests live in `tests/` and run with Playwright in the version-matched Docker image; the exact slice command is in the task plan.

An isolated probe on Ubuntu 20.04 with Node 22.23.4 ran Playwright 1.47.2 and its downloaded Chromium successfully: `playwright test probe.spec.js --reporter=list` printed the passing test name. The current Playwright 1.66.1 browser installer rejected Ubuntu 20.04. The older runner is a compatibility experiment, not an approved long-term dependency; decide the supported test environment before installing project dependencies. The project has no build, lint, or test command yet.

The user selected a newer test environment. An isolated probe using Playwright 1.66.1 in the matching `mcr.microsoft.com/playwright:v1.66.1-noble` Docker image passed a Chromium browser test and printed its name with `playwright test --reporter=list`. The image and package versions matched. The probe used temporary files; no project dependencies or tests have been installed. The Docker command still needs adaptation and verification against the actual project when its tests exist.

## Handoff

The personal website specification and slice plan are approved under the revised `tlc-spec-driven` workflow. No implementation or commits exist. The Docker command passed in a probe, but the actual project tests and dependencies do not exist yet.
