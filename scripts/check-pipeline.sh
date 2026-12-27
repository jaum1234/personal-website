#!/bin/sh
set -eu

npm ci --ignore-scripts
printf '%s\n' 'Automation boundary tests'
npm run test:automation
printf '%s\n' 'Pipeline checks 1/2: Playwright'
npm run test:docker

printf '%s\n' 'Pipeline checks 2/2: Lighthouse SEO (must score 100)'
npm run audit:seo:docker
