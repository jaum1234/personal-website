# Mobile web-only checks

Build: none - the site has no build, type-check, or lint command
Run e2e: `npm run test:docker`
Plan: `.specs/features/mobile-web-only/plan.md`

## Checks

### S1 - Responsive terminal and default mode

**C1** - With no saved preference, widths 320, 768, and 1024 show web mode, while 1025 shows terminal mode (AC 1, 2)
Proof: run e2e | ✓ MODE-10 selects the initial mode at each viewport and preference boundary
Status: closed at `6e7012e`

**C2** - Saved `terminal` at 320 and 1024 and saved `web` at 1025 override the default (AC 3, 4)
Proof: run e2e | ✓ MODE-10 selects the initial mode at each viewport and preference boundary
Status: closed at `6e7012e`

**C3** - Visitors can switch either way in narrow mode and the selected mode persists after reload at 320px (AC 5-7)
Proof: run e2e | ✓ MODE-11 switches and restores either mode at a narrow viewport
Status: closed at `6e7012e`

**C4** - At 320, 768, and 1024px the execute button is below the command input and the page has no horizontal overflow (AC 8, 9)
Proof: run e2e | ✓ MODE-12 stacks narrow terminal controls and keeps the page within the viewport
Status: closed at `6e7012e`

**C5** - Running `help` from the execute button in narrow terminal mode displays the existing command results (AC 10)
Proof: run e2e | ✓ MODE-12 stacks narrow terminal controls and keeps the page within the viewport
Status: closed at `d9b2f6c`

**C6** - At 320px visitors can change language in both modes and see the selected language (AC 11)
Proof: run e2e | ✓ MODE-13 changes language in either mode at a narrow viewport
Status: closed at `d9b2f6c`

**C7** - With storage unavailable at 1024px, web mode opens and switching to terminal remains possible (AC 12)
Proof: run e2e | ✓ MODE-14 uses the narrow default when storage is unavailable and permits switching
Status: closed at `6e7012e`

**C8** - Resizing during a visit retains the currently selected mode (AC 13)
Proof: run e2e | ✓ MODE-15 retains the selected mode while resizing
Status: closed at `6e7012e`

## Coverage

| Set (size) | Member -> proof | Unproven |
| --- | --- | --- |
| no-preference viewport widths (4) | 320 C1 · 768 C1 · 1024 C1 · 1025 C1 | - |
| saved preference and viewport combinations (3) | terminal at 320 C2 · terminal at 1024 C2 · web at 1025 C2 | - |
| explicit mode switches (2) | web to terminal C3 · terminal to web C3 | - |
| narrow terminal layout widths (3) | 320 C4 · 768 C4 · 1024 C4 | - |
| language and mode (2) | web C6 · terminal C6 | - |
| storage unavailable default and switch (2) | web initial C7 · terminal switch C7 | - |
| resize-retained mode (2) | web C8 · terminal C8 | - |

## Swept

- validation: n/a - no user-supplied data validation changed
- failure modes: C7
- idempotency: n/a - no retried operation or request
- authorization: n/a - no protected operation
- concurrency: n/a - no concurrent state mutation
- data lifecycle: C2, C3
- dependency failure: C7
- state transitions: C1, C2, C3, C8
- observability: n/a - no logging or metrics requirement

## Handoff

- **Settled mid-build:** none
- **Dispatched:** Verifier round 1 at `a14565e`, returned
- **Boundary:** C1-C8 closed at `d9b2f6c`
- **Abandoned:** none
- **Walked:** none - no capture-backed criteria
