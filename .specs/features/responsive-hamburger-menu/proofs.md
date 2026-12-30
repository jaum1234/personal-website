# responsive-hamburger-menu proofs

**HEAD**: 0b35da5
**Tree**: clean
**Shell**: /bin/sh
**Result**: 15 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `run menu / ✓ responsive menu preserves the requested header at 320, 768, and 1024px` | pass |
| C2 | `run menu / ✓ menu toggle opens the ordered Portuguese links and closes on a second activation` | pass |
| C3 | `run menu / ✓ selecting a section navigates and closes the menu` | pass |
| C4 | `run menu / ✓ outside click closes the menu` | pass |
| C5 | `run menu / ✓ Escape closes the menu and returns focus to its toggle` | pass |
| C6 | `run menu / ✓ mode switching closes the menu and terminal retains separate controls` | pass |
| C7 | `run menu / ✓ crossing the desktop breakpoint resets the menu and restores desktop navigation` | pass |
| C8 | `run menu / ✓ responsive header controls remain visible without horizontal overflow` | pass |
| C9 | `run menu / ✓ section navigation remains visible and works without JavaScript` | pass |
| C10 | `run menu / ✓ language changes update open and closed responsive navigation` | pass |
| C11 | `run menu / ✓ keyboard activation toggles the menu with a localized accessible name` | pass |
| C12 | `run menu / ✓ narrow mode switching preserves the selected mode preference` | pass |
| C13 | `run menu / ✓ all five open-menu links fit at 320px without horizontal overflow` | pass |
| C14 | `run menu / ✓ dropdown opens below header without expanding the header at 320, 768, and 1024px` | pass |
| Build | `npm run check:pipeline` | pass |

## Output

`Run menu` - exit 0

```
  ✓   2 e2e/responsive-hamburger-menu.spec.js:28:1 › menu toggle opens the ordered Portuguese links and closes on a second activation (236ms)
  ✓   3 e2e/responsive-hamburger-menu.spec.js:43:1 › selecting a section navigates and closes the menu (466ms)
  ✓   4 e2e/responsive-hamburger-menu.spec.js:53:1 › outside click closes the menu (219ms)
  ✓   5 e2e/responsive-hamburger-menu.spec.js:61:1 › Escape closes the menu and returns focus to its toggle (191ms)
  ✓   6 e2e/responsive-hamburger-menu.spec.js:72:1 › mode switching closes the menu and terminal retains separate controls (268ms)
  ✓   7 e2e/responsive-hamburger-menu.spec.js:87:1 › crossing the desktop breakpoint resets the menu and restores desktop navigation (227ms)
  ✓   8 e2e/responsive-hamburger-menu.spec.js:100:1 › responsive header controls remain visible without horizontal overflow (458ms)
  ✓   9 e2e/responsive-hamburger-menu.spec.js:127:1 › section navigation remains visible and works without JavaScript (510ms)
  ✓  10 e2e/responsive-hamburger-menu.spec.js:147:1 › language changes update open and closed responsive navigation (272ms)
  ✓  11 e2e/responsive-hamburger-menu.spec.js:161:1 › keyboard activation toggles the menu with a localized accessible name (199ms)
  ✓  12 e2e/responsive-hamburger-menu.spec.js:175:1 › narrow mode switching preserves the selected mode preference (315ms)
  ✓  13 e2e/responsive-hamburger-menu.spec.js:189:1 › all five open-menu links fit at 320px without horizontal overflow (227ms)
  ✓  14 e2e/responsive-hamburger-menu.spec.js:203:1 › dropdown opens below header without expanding the header at 320, 768, and 1024px (426ms)

  14 passed (5.4s)
```
