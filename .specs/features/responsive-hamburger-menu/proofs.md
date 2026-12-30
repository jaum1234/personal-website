# responsive-hamburger-menu proofs

**HEAD**: 8141b7b
**Tree**: clean
**Shell**: /bin/sh
**Result**: 17 pass, 0 fail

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
| C15 | `run menu / ✓ last section link is reachable in the internally scrolling dropdown at 768x200` | pass |
| C16 | `run menu / ✓ last section link remains reachable with enlarged text in a short viewport` | pass |
| Build | `npm run check:pipeline` | pass |

## Output

`Run menu` - exit 0

```
  ✓   4 e2e/responsive-hamburger-menu.spec.js:53:1 › outside click closes the menu (215ms)
  ✓   5 e2e/responsive-hamburger-menu.spec.js:61:1 › Escape closes the menu and returns focus to its toggle (212ms)
  ✓   6 e2e/responsive-hamburger-menu.spec.js:72:1 › mode switching closes the menu and terminal retains separate controls (282ms)
  ✓   7 e2e/responsive-hamburger-menu.spec.js:87:1 › crossing the desktop breakpoint resets the menu and restores desktop navigation (234ms)
  ✓   8 e2e/responsive-hamburger-menu.spec.js:100:1 › responsive header controls remain visible without horizontal overflow (533ms)
  ✓   9 e2e/responsive-hamburger-menu.spec.js:127:1 › section navigation remains visible and works without JavaScript (522ms)
  ✓  10 e2e/responsive-hamburger-menu.spec.js:147:1 › language changes update open and closed responsive navigation (373ms)
  ✓  11 e2e/responsive-hamburger-menu.spec.js:170:1 › keyboard activation toggles the menu with a localized accessible name (231ms)
  ✓  12 e2e/responsive-hamburger-menu.spec.js:184:1 › narrow mode switching preserves the selected mode preference (283ms)
  ✓  13 e2e/responsive-hamburger-menu.spec.js:198:1 › all five open-menu links fit at 320px without horizontal overflow (255ms)
  ✓  14 e2e/responsive-hamburger-menu.spec.js:212:1 › dropdown opens below header without expanding the header at 320, 768, and 1024px (463ms)
  ✓  15 e2e/responsive-hamburger-menu.spec.js:233:1 › last section link is reachable in the internally scrolling dropdown at 768x200 (332ms)
  ✓  16 e2e/responsive-hamburger-menu.spec.js:257:1 › last section link remains reachable with enlarged text in a short viewport (313ms)

  16 passed (6.8s)
```
