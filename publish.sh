#!/bin/bash
# Test everything, then publish to GitHub Pages and Netlify. Usage: bash publish.sh "commit message"
set -euo pipefail
cd "$(dirname "$0")"
pids=(); for t in tests/*.test.js; do node "$t" & pids+=($!); done
node tests/daily.test.js --online "$(node -p "require('./daily/index.json').days[0].date")" & pids+=($!)
for p in "${pids[@]}"; do wait "$p" || { echo "Tests failed. Nothing was published."; exit 1; }; done
rm -rf dist && mkdir dist && cp index.html style.css ./*.js dist/ && cp -r daily dist/
git add -A
git diff --cached --quiet || git commit -q -m "${1:-Update lessons}" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q origin main
out=$(netlify deploy --prod --no-build --dir dist < /dev/null 2>&1) || { echo "$out" | tail -15; echo "Netlify deploy failed. GitHub is already updated."; exit 1; }
echo "Published: https://tieng-han-moi-ngay.netlify.app and https://i0374506-alt.github.io/korean/"
