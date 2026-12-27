# João Coura's personal website

[Visit the website](https://www.jotacoura.app/)

I'm João Vítor de Souza Coura, a backend developer. This is my personal
portfolio, where I share my skills, professional experience, education, and
contact information.

## Features

- **Two ways to explore:** switch between a conventional website and an
  interactive terminal. Type `help` for commands and use Tab for completion.
- **Portuguese and English:** switch languages throughout the interface.
- **Responsive and accessible design:** layouts adapt to different screen
  sizes, with keyboard navigation and support for reduced-motion preferences.
- **Professional profile:** browse my skills, experience, education,
  projects, and contact links.

## Engineering overview

- **Frontend:** a static site built with semantic HTML, CSS, and vanilla
  JavaScript, without a frontend framework.
- **Local development:** a small Node.js HTTP server serves the site.
- **Automated testing:** Playwright end-to-end tests cover navigation, terminal
  commands, language switching, display modes, responsive behavior, and
  accessibility-related interactions.
- **Quality gates:** Docker provides a consistent environment for browser
  tests and Lighthouse SEO audits. Git hooks can check the staged snapshot
  before a commit.
- **CI/CD:** GitHub Actions runs tests and SEO checks on pushes and pull
  requests. Eligible changes to the main branch deploy to Vercel after the
  checks pass.

My portfolio also describes my experience with backend development,
including PHP, Laravel, Node.js, NestJS, PostgreSQL, APIs, job queues, and
contract testing. These are part of my broader experience, not dependencies
of this website.

## Running locally

The website is built with HTML, CSS, and vanilla JavaScript. To run it locally,
you'll need Node.js 22 or later:

```sh
npm ci
./start-server.sh
```

Open [http://localhost:4173](http://localhost:4173).

## Tests and quality checks

With Docker running, execute the browser tests with:

```sh
npm run test:docker
```

To run the full local quality pipeline, including the Lighthouse SEO audit:

```sh
npm run check:pipeline
```

You can also run the SEO audit against the local server separately. Start the
server first, install Chrome or Chromium, and run `npm run audit:seo`. The
HTML report is saved as `lighthouse-seo.html`. Set `CHROME_PATH` if Chrome
isn't detected automatically.

To install the local Git hooks, run `npm run hooks:install`. The pre-commit
checks can also be run manually with `npm run check:precommit`; they check the
staged snapshot using Docker.

The pre-push hook runs Playwright when the committed changes being pushed
modify `src/`, `e2e/`, `server.js`, `playwright.config.js`, `test-support/`,
`package.json`, or `package-lock.json`. It runs the Lighthouse SEO audit when
those changes modify `src/index.html` or `src/script.js`. CI runs both checks
on every push and pull request regardless of which files changed.
