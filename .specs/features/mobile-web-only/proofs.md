# mobile-web-only proofs

**HEAD**: ec4eeea
**Tree**: clean
**Shell**: /bin/sh
**Result**: 8 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| C1 | `run e2e / ✓ MODE-10 selects the initial mode at each viewport and preference boundary` | pass |
| C2 | `run e2e / ✓ MODE-10 selects the initial mode at each viewport and preference boundary` | pass |
| C3 | `run e2e / ✓ MODE-11 switches and restores either mode at a narrow viewport` | pass |
| C4 | `run e2e / ✓ MODE-12 stacks narrow terminal controls and keeps the page within the viewport` | pass |
| C5 | `run e2e / ✓ MODE-12 stacks narrow terminal controls and keeps the page within the viewport` | pass |
| C6 | `run e2e / ✓ MODE-13 changes language in either mode at a narrow viewport` | pass |
| C7 | `run e2e / ✓ MODE-14 uses the narrow default when storage is unavailable and permits switching` | pass |
| C8 | `run e2e / ✓ MODE-15 retains the selected mode while resizing` | pass |

## Output

`Run e2e` - exit 0

```
  ✓  34 e2e/terminal-commands.spec.js:46:1 › clear empties terminal output and remains cleared after changing language (287ms)
  ✓  36 e2e/display-modes.spec.js:120:1 › MODE-13 changes language in either mode at a narrow viewport (344ms)
  ✓  38 e2e/display-modes.spec.js:135:1 › MODE-14 uses the narrow default when storage is unavailable and permits switching (183ms)
  ✓  37 e2e/terminal-commands.spec.js:66:1 › SITE-13 displays each corresponding section for supported terminal commands (625ms)
  ✓  35 e2e/responsive-accessibility.spec.js:73:1 › MODE-09 supports both languages, keyboard focus, motion preference, and responsive widths (730ms)
  ✓  39 e2e/display-modes.spec.js:148:1 › MODE-15 retains the selected mode while resizing (261ms)
  ✓  40 e2e/terminal-commands.spec.js:84:1 › SITE-14 reports an unknown command and suggests help (271ms)
  ✓  41 e2e/terminal-commands.spec.js:94:1 › SITE-15 handles command text locally without a server request or command execution (252ms)
  ✓  42 e2e/terminal-commands.spec.js:110:1 › SITE-16 leaves the current section unchanged for an empty command (267ms)
  ✓  43 e2e/terminal-commands.spec.js:123:1 › MODE-06 lists the supported commands when help is submitted (113ms)
  ✓  44 e2e/terminal-commands.spec.js:132:1 › MODE-07 displays each translated profile section and working contact links (333ms)
  ✓  45 e2e/terminal-commands.spec.js:161:1 › MODE-11 clears the previous terminal output before showing the next result (142ms)
  ✓  46 e2e/terminal-commands.spec.js:175:1 › MODE-08 rejects unknown input locally without execution or requests (125ms)

  46 passed (7.5s)
```
