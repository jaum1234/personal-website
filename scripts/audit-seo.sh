#!/bin/sh
set -eu

url=${SEO_URL:-http://localhost:8000/}
html_path=${SEO_HTML_PATH:-./lighthouse-seo.html}
json_path=${SEO_JSON_PATH:-/tmp/lighthouse-seo.json}
chrome_flags=${SEO_CHROME_FLAGS:---headless}
report_dir=$(mktemp -d "${TMPDIR:-/tmp}/lighthouse-seo.XXXXXX")
trap 'rm -rf "$report_dir"' EXIT HUP INT TERM

mkdir -p "$(dirname "$html_path")" "$(dirname "$json_path")"
lighthouse "$url" \
  --only-categories=seo \
  --chrome-flags="$chrome_flags" \
  --output=html \
  --output=json \
  --output-path="$report_dir/report" \
  --no-enable-error-reporting
mv "$report_dir/report.report.html" "$html_path"
mv "$report_dir/report.report.json" "$json_path"

node scripts/assert-lighthouse-seo.js "$json_path"
