# Responsive hamburger menu checks

Build: `npm run check:pipeline`
Run menu: `npm run test:docker -- e2e/responsive-hamburger-menu.spec.js`
Plan: `.specs/features/responsive-hamburger-menu/plan.md`

16 checks in 1 slice · 0 one-way doors · 0 open, of which 0 block

## Checks

### S1 - Responsive web navigation

**C1** - At widths 320, 768 and 1024px the web header exposes an accessible hamburger while hiding desktop navigation, and the menu button reflects closed/open state (AC 1, 19, 24).
Proof: run menu | ✓ responsive menu preserves the requested header at 320, 768, and 1024px

**C2** - Opening the menu shows exactly the five Portuguese section links in existing order; activating the toggle closes it (AC 2, 3, 16).
Proof: run menu | ✓ menu toggle opens the ordered Portuguese links and closes on a second activation

**C3** - Selecting a section link navigates to its existing target and closes the menu (AC 4).
Proof: run menu | ✓ selecting a section navigates and closes the menu

**C4** - Outside click closes the open menu (AC 5).
Proof: run menu | ✓ outside click closes the menu

**C5** - Escape closes the open menu and restores focus to the hamburger (AC 6, 21).
Proof: run menu | ✓ Escape closes the menu and returns focus to its toggle

**C6** - Switching to terminal mode while the menu is open closes it; terminal shows its separate language and web-mode controls with no hamburger (AC 7, 10).
Proof: run menu | ✓ mode switching closes the menu and terminal retains separate controls

**C7** - Resizing from an open menu above 1024px and back leaves the menu closed and desktop navigation restored above the breakpoint (AC 8, 11).
Proof: run menu | ✓ crossing the desktop breakpoint resets the menu and restores desktop navigation

**C8** - At 320, 768 and 1024px, brand and visible controls do not overflow; language and mode controls remain on the right with menu closed and open (AC 9, 12, 13).
Proof: run menu | ✓ responsive header controls remain visible without horizontal overflow

**C9** - With JavaScript disabled at 320px, the hamburger is hidden, all five existing section links remain visible in the header's normal flow and a link navigates to its target (AC 14, 15).
Proof: run menu | ✓ section navigation remains visible and works without JavaScript

**C10** - English mode shows the five translated links in order; changing language with menu open updates labels, and changing while closed preserves selected language and visible controls (AC 16, 17, 18).
Proof: run menu | ✓ language changes update open and closed responsive navigation

**C11** - Keyboard activation toggles the menu and the accessible name follows the selected language (AC 20, 24).
Proof: run menu | ✓ keyboard activation toggles the menu with a localized accessible name

**C12** - At 320px, switching modes preserves the selected mode and existing mode preference behavior (AC 22).
Proof: run menu | ✓ narrow mode switching preserves the selected mode preference

**C13** - At 320px, opening the menu shows all five links without horizontal overflow (AC 23).
Proof: run menu | ✓ all five open-menu links fit at 320px without horizontal overflow

**C14** - At 320, 768 and 1024px, opening the dropdown places it below the header without changing header height or pushing main content down (AC 2).
Proof: run menu | ✓ dropdown opens below header without expanding the header at 320, 768, and 1024px

**C15** - At 768×200px, the open dropdown fits within the available viewport height, scrolls internally, and allows the visitor to activate the last section link (AC 2, 4).
Proof: run menu | ✓ last section link is reachable in the internally scrolling dropdown at 768x200

**C16** - At 768×200px with the page text enlarged to 200%, the open dropdown ends within the viewport after the actual header height and allows the visitor to scroll to and activate the last section link (AC 2, 4).
Proof: run menu | ✓ last section link remains reachable with enlarged text in a short viewport

## Coverage

| Set (size) | Member -> proof | Unproven |
| --- | --- | --- |
| viewport widths (3) | 320 C1, C8, C13 · 768 C1, C8 · 1024 C1, C8 | - |
| dropdown placement widths (3) | 320 C14 · 768 C14 · 1024 C14 | - |
| short dropdown viewport (1) | 768×200 C15 | - |
| enlarged-text short viewport (1) | 768×200 at 200% text C16 | - |
| Portuguese section links/order (5) | Sobre C2 · Habilidades C2 · Experiência C2 · Formação C2 · Contato C2 | - |
| English section links/order (5) | About C10 · Skills C10 · Experience C10 · Education C10 · Contact C10 | - |
| header controls/modes (3) | brand C8 · language controls C8 · mode control C8 | - |
| close triggers (5) | toggle C2 · selection C3 · outside click C4 · Escape C5 · mode switch C6 | - |
| no-JavaScript fallback (4) | hidden hamburger C9 · visible links C9 · links remain in normal flow C9 · existing target navigation C9 | - |
| responsive states (2) | closed C1, C8 · open C1, C8 | - |

## Swept

- validation: n/a - no user input accepted
- failure modes: C9 - JavaScript-disabled fallback
- idempotency: n/a - no persistent operation
- authorization: n/a - static public site
- concurrency: n/a - local transient UI state
- data lifecycle: C12 - existing preference behavior remains unchanged
- dependency failure: n/a - no external dependency in menu behavior
- state transitions: C1-C7, C10-C12
- observability: n/a - no new backend or operational behavior

## Handoff

- **Settled mid-build:** none
- **Dispatched:** independent GPT-6 Luna verifier, reviewing `9df0547`, returned FAIL; review at `44309f3` found C10/C16 gaps; review at `fdfc8ea` closed C10 and found C16's header-alignment assertion missing; final review at `8141b7b` passed C1-C16 with no remaining findings
- **Boundary:** `703ed28` positions the dropdown; `8b4a0ba` preserves no-JavaScript in-flow navigation; `142f85d` caps height and adds internal scrolling; `44309f3` measures actual header height; `fdfc8ea` closes C10; `8141b7b` proves C16 top/bottom and last-link usability; proofs passed at `8141b7b` (17 pass, 0 fail)
- **Abandoned:** none
- **Walked:** `e2e/responsive-hamburger-menu.spec.js` exercised narrow web header, open/closed menu, desktop breakpoint, language changes, terminal mode, and the no-JavaScript fallback; users reach the states via the hamburger, language buttons, mode switch, section links, and viewport resize.
