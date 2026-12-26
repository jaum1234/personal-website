#!/bin/sh
set -eu

npm ci --ignore-scripts
printf '%s\n' 'Pipeline checks 1/3: Node tests'
npm run test:unit

printf '%s\n' 'Pipeline checks 2/3: Playwright'
npm run test:docker

printf '%s\n' 'Pipeline checks 3/3: Lighthouse SEO (must score 100)'
npm run audit:seo:docker
