# dual-mode proofs

**HEAD**: f3add50
**Tree**: clean
**Shell**: /usr/bin/bash -o pipefail
**Result**: 11 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| MODE-01 | `run all` | pass |
| MODE-02 | `run all` | pass |
| MODE-03 | `run all` | pass |
| MODE-04 | `run all` | pass |
| MODE-05 | `run all` | pass |
| MODE-06 | `run all` | pass |
| MODE-07 | `run all` | pass |
| MODE-08 | `run all` | pass |
| MODE-09 | `run all` | pass |
| MODE-10 | `run all` | pass |
| Build | `docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" -v "$(pwd):/work" -w /work mcr.microsoft.com/play` | pass |

## Output

`Run all` - exit 0

```
  ✓  19 tests/profile.spec.js:202:1 › SITE-10 switches profile content, guidance, and contact labels between English and Portuguese (327ms)
  ✓  21 tests/profile.spec.js:225:1 › SITE-06 lets visitors switch languages with keyboard focus and visible focus (205ms)
  ✓  22 tests/profile.spec.js:243:1 › SITE-06 lets visitors focus and submit the command input by keyboard (601ms)
  ✓  20 tests/modes.spec.js:46:1 › MODE-04 switches modes when browser storage is unavailable (1.1s)
  ✓  24 tests/modes.spec.js:59:1 › MODE-06 lists the supported commands when help is submitted (161ms)
  ✓  23 tests/profile.spec.js:257:1 › SITE-12 displays the available local commands when help is submitted (247ms)
  ✓  25 tests/modes.spec.js:68:1 › MODE-07 displays each translated profile section and working contact links (1.2s)
  ✓  27 tests/modes.spec.js:92:1 › MODE-08 rejects unknown input locally without execution or requests (145ms)
  ✓  28 tests/modes.spec.js:104:1 › MODE-09 supports both languages, keyboard focus, motion preference, and responsive widths (561ms)
  ✓  26 tests/profile.spec.js:266:1 › SITE-13 navigates to each corresponding section for supported commands (4.4s)
  ✓  29 tests/profile.spec.js:283:1 › SITE-14 reports an unknown command and suggests help (193ms)
  ✓  30 tests/profile.spec.js:292:1 › SITE-15 handles command text locally without a server request or command execution (215ms)
  ✓  31 tests/profile.spec.js:307:1 › SITE-16 leaves the current section unchanged for an empty command (212ms)

  31 passed (10.9s)
```
