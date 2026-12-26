# Project guidance

## Overview

This is João Vítor de Souza Coura's terminal-inspired personal portfolio. It is a static site built with plain HTML, CSS, and browser JavaScript; there is no frontend build step or application backend.

- `index.html`: Portuguese default content, semantic structure, and section links.
- `styles.css`: layout, visual design, responsive styles, and reduced-motion handling.
- `script.js`: Portuguese and English translations, language switching, and local terminal-style navigation.
- `server.js`: minimal Node.js static server used for local development and tests.
- `tests/profile.spec.js`: Playwright browser tests; `playwright.config.js` starts the server automatically.
- `.specs/features/personal-website/`: approved requirements and associated project records.

## Run and verify

- Install dependencies: `npm ci`.
- Start the local server: `node server.js` (port 4173).
- Run browser tests with the project's version-matched Playwright image:
  `docker run --rm --init --ipc=host --user "$(id -u):$(id -g)" -v "$(pwd):/work" -w /work mcr.microsoft.com/playwright:v1.66.1-noble ./node_modules/.bin/playwright test --reporter=list`.
  Running as the current user avoids root-owned test artifacts. Alternatively, `npm test` works when the matching Playwright Chromium is installed locally.
- There are no configured build or lint scripts. Add or update browser tests when changing observable behavior.

## Project conventions

- Keep the site deployable as static files and avoid introducing a framework or backend without a specific need.
- Preserve readable Portuguese content and working section and contact links when JavaScript is disabled.
- For translatable content, keep the default Portuguese HTML and both `pt` and `en` entries in `script.js` consistent. Use the existing `data-i18n` and `data-i18n-aria` conventions.
- Keep ordinary navigation usable without terminal knowledge. Terminal commands are local, predefined navigation helpers: never execute visitor input or send it to a server.
- Preserve keyboard access, visible focus, reduced-motion support, and layouts without horizontal overflow at 320, 768, and 1440 CSS pixels.
- Do not invent biographical claims; use supplied information and consult the approved specification when changing profile content.
- Follow existing `SITE-` requirement IDs in relevant test names when extending coverage of specified behavior.
