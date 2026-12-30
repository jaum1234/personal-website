# responsive-hamburger-menu proofs

**HEAD**: 3b54a27
**Tree**: clean
**Shell**: /bin/sh
**Result**: 14 pass, 0 fail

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
| Build | `npm run check:pipeline` | pass |

## Output

`Run menu` - exit 0

```
  ✓   1 e2e/responsive-hamburger-menu.spec.js:4:1 › responsive menu preserves the requested header at 320, 768, and 1024px (622ms)
  ✓   2 e2e/responsive-hamburger-menu.spec.js:28:1 › menu toggle opens the ordered Portuguese links and closes on a second activation (266ms)
  ✓   3 e2e/responsive-hamburger-menu.spec.js:43:1 › selecting a section navigates and closes the menu (476ms)
  ✓   4 e2e/responsive-hamburger-menu.spec.js:53:1 › outside click closes the menu (217ms)
  ✓   5 e2e/responsive-hamburger-menu.spec.js:61:1 › Escape closes the menu and returns focus to its toggle (195ms)
  ✓   6 e2e/responsive-hamburger-menu.spec.js:72:1 › mode switching closes the menu and terminal retains separate controls (269ms)
  ✓   7 e2e/responsive-hamburger-menu.spec.js:87:1 › crossing the desktop breakpoint resets the menu and restores desktop navigation (210ms)
  ✓   8 e2e/responsive-hamburger-menu.spec.js:100:1 › responsive header controls remain visible without horizontal overflow (477ms)
  ✓   9 e2e/responsive-hamburger-menu.spec.js:127:1 › section navigation remains visible and works without JavaScript (489ms)
  ✓  10 e2e/responsive-hamburger-menu.spec.js:141:1 › language changes update open and closed responsive navigation (259ms)
  ✓  11 e2e/responsive-hamburger-menu.spec.js:155:1 › keyboard activation toggles the menu with a localized accessible name (196ms)
  ✓  12 e2e/responsive-hamburger-menu.spec.js:169:1 › narrow mode switching preserves the selected mode preference (266ms)
  ✓  13 e2e/responsive-hamburger-menu.spec.js:183:1 › all five open-menu links fit at 320px without horizontal overflow (235ms)

  13 passed (5.1s)
```
