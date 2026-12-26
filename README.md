# Personal website

## Lighthouse SEO audit

Install dependencies with Node.js 22 or later:

```sh
npm ci
```

Install Chrome or Chromium, then start the static server in one terminal:

```sh
python3 -m http.server 8000
```

In another terminal, run:

```sh
npm run audit:seo
```

Open `lighthouse-seo.html` to see the SEO score and individual audit findings.
The report is generated locally and is ignored by Git. The command also saves
its machine-readable report under `/tmp` and fails unless SEO scores 100 with
no Lighthouse audit errors. Lighthouse uses mobile emulation by default. If
Chrome is not automatically detected, set `CHROME_PATH` to its executable
before running the audit.

For a different local URL or report location, set `SEO_URL` and/or
`SEO_HTML_PATH` before `npm run audit:seo`. The pre-commit job supplies these
settings to audit the staged snapshot on port 4173 and writes reports only
inside its temporary container.

This audits the local site; also audit the deployed URL to check production
responses and indexing configuration. Lighthouse SEO checks are not a
comprehensive SEO assessment.

## Local pre-commit checks

Install the Git hook once after `npm ci`:

```sh
npm run hooks:install
```

Every commit then runs two checks against an export of the exact staged Git
index: the complete Playwright suite, and a Lighthouse SEO audit that requires
a score of 100 and rejects Lighthouse errors. Unstaged edits are not included.
The checks use Docker and the pinned Playwright image, so Docker must be
available and the image/dependencies must be downloadable. You can run the
same gate manually with `npm run check:precommit`.

Git hooks are local convenience checks, not a security boundary: a user can
bypass them with `git -c core.hooksPath=/dev/null commit` (or disable the hook).
This project does not enforce the checks remotely.
