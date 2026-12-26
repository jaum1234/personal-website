# Personal Website Tasks

**Approved**: 2026-12-26 - user: "ok, approved."
**Status**: Approved.

The first slice installs the matching Playwright package and creates the tests. The container command was verified with a temporary browser test; it cannot run project tests until those files exist. The image is pinned to the package version. The repository currently has no build, lint, or test commands.

**Slice gate**: `docker run --rm --init --ipc=host -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`
**Run all**: `docker run --rm --init --ipc=host -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`
**Build**: `docker run --rm --init --ipc=host -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`

## Slices

- [x] **S1** Show a usable Portuguese profile and section navigation - SITE-01, SITE-04, SITE-05, SITE-09
- [x] **S2** Present biography, experience, education and Siscollab - SITE-02, SITE-03, SITE-18, SITE-19
- [x] **S3** Provide contact links and the no-JavaScript fallback - SITE-11, SITE-17
- [x] **S4** Support accessible interaction and responsive presentation - SITE-06, SITE-07, SITE-08
- [x] **S5** Switch between Portuguese and English - SITE-10
- [x] **S6** Provide the local command prompt - SITE-12, SITE-13, SITE-14, SITE-15, SITE-16

Each slice includes its own requirement-named tests and a local commit. The first slice also establishes the test infrastructure, verifies the project command, updates the Build line to run the full suite, and proves the thin end-to-end path.

## Handoff

**Settled mid-build:** none.
**Dispatched:** Verifier at 4f32eb67ff14b3a8fe7302c204b71711ddab4b9c; returned.
**Walked:** Chromium at the local static server. Profile story: opened `/`, inspected About, Skills, Experience, Education and Contact. Navigation story: activated a section link with the keyboard and repeated at 320, 768 and 1440 CSS px; opened with JavaScript disabled and followed the Education link and GitHub contact link. Language/contact story: switched PT → EN → PT and checked translated sections, command guidance, and supplied contact destinations. Command story: submitted `help`, all five section commands, an unknown command, and whitespace-only input; verified command navigation and no request on submission.
