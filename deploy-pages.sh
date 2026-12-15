#!/usr/bin/env bash
# Pravi statički pregled za GitHub Pages i objavljuje ga na granu gh-pages.
set -euo pipefail
cd "$(dirname "$0")"
mv src/pages/api .api_tmp
trap 'mv .api_tmp src/pages/api' EXIT
rm -rf dist
GITHUB_PAGES=1 npx astro build
touch dist/.nojekyll
cd dist
git init -q -b gh-pages
git add -A
git commit -q -m "Pregled sajta"
git push -q -f "$(git -C .. remote get-url origin)" gh-pages
rm -rf .git
echo "Objavljeno: https://zeljko012.github.io/portfolio/"
