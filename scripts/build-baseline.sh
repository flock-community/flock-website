#!/usr/bin/env bash
# Builds a git ref (default: origin/main) into .baseline/_site: the reference that
# `npm run test:visual` compares the current build with.
#   npm run baseline              # origin/main
#   npm run baseline -- HEAD~3    # any commit, branch or tag
set -euo pipefail
ref="${1:-origin/main}"
root=$(git rev-parse --show-toplevel)
work="$root/.baseline/worktree"

cd "$root"
rm -rf .baseline
git worktree prune
git worktree add --quiet --detach "$work" "$ref"
trap 'git -C "$root" worktree remove --force "$work"' EXIT

ln -s "$root/node_modules" "$work/node_modules"
[ -d .cache ] && cp -R .cache "$work/" # optimized images, so they aren't rebuilt
(cd "$work" && SITE_ENV=production npx astro build --silent)
mv "$work/_site" .baseline/_site
echo "Baseline: $(git rev-parse --short "$ref") ($ref) in .baseline/_site"
