# personal-website proofs

**HEAD**: e1f7938
**Tree**: clean
**Shell**: /usr/bin/bash -o pipefail
**Result**: 20 pass, 0 fail

| Check | Proof | Result |
| --- | --- | --- |
| SITE-01 | `run all` | pass |
| SITE-02 | `run all` | pass |
| SITE-03 | `run all` | pass |
| SITE-18 | `run all` | pass |
| SITE-19 | `run all` | pass |
| SITE-04 | `run all` | pass |
| SITE-05 | `run all` | pass |
| SITE-06 | `run all` | pass |
| SITE-07 | `run all` | pass |
| SITE-08 | `run all` | pass |
| SITE-17 | `run all` | pass |
| SITE-09 | `run all` | pass |
| SITE-10 | `run all` | pass |
| SITE-11 | `run all` | pass |
| SITE-12 | `run all` | pass |
| SITE-13 | `run all` | pass |
| SITE-14 | `run all` | pass |
| SITE-15 | `run all` | pass |
| SITE-16 | `run all` | pass |
| Build | `docker run --rm --init --ipc=host -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node` | pass |

## Output

`Run all` - exit 0

```
  ✓   9 tests/profile.spec.js:118:1 › SITE-11 provides the supplied LinkedIn, GitHub, GitLab, and email destinations (139ms)
  ✓  10 tests/profile.spec.js:141:1 › SITE-17 keeps Portuguese profile and working section and contact links without JavaScript (517ms)
  ✓  11 tests/profile.spec.js:157:1 › SITE-06 lets visitors focus and activate section navigation by keyboard (206ms)
  ✓  12 tests/profile.spec.js:169:1 › SITE-07 fits the page within 320, 768, and 1440 pixel viewports (115ms)
  ✓  13 tests/profile.spec.js:183:1 › SITE-08 disables nonessential smooth scrolling for reduced-motion visitors (126ms)
  ✓  14 tests/profile.spec.js:191:1 › SITE-10 switches profile content, guidance, and contact labels between English and Portuguese (239ms)
  ✓  15 tests/profile.spec.js:214:1 › SITE-06 lets visitors switch languages with keyboard focus and visible focus (160ms)
  ✓  16 tests/profile.spec.js:232:1 › SITE-06 lets visitors focus and submit the command input by keyboard (523ms)
  ✓  17 tests/profile.spec.js:246:1 › SITE-12 displays the available local commands when help is submitted (176ms)
  ✓  18 tests/profile.spec.js:255:1 › SITE-13 navigates to each corresponding section for supported commands (4.5s)
  ✓  19 tests/profile.spec.js:272:1 › SITE-14 reports an unknown command and suggests help (175ms)
  ✓  20 tests/profile.spec.js:281:1 › SITE-15 handles command text locally without a server request or command execution (167ms)
  ✓  21 tests/profile.spec.js:296:1 › SITE-16 leaves the current section unchanged for an empty command (177ms)

  21 passed (9.6s)
```
