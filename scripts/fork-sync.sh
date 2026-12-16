#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

UPSTREAM_TAG="${1:-}"
UPSTREAM_REMOTE="${UPSTREAM_REMOTE:-element-origin}"
CUSTOM_BRANCH="${CUSTOM_BRANCH:-custom-main}"

if [[ ! "$UPSTREAM_TAG" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Usage: pnpm fork:sync <upstream-stable-version>" >&2
  echo "Example: pnpm fork:sync 2.13.8" >&2
  exit 1
fi

if [[ "$(git branch --show-current)" != "$CUSTOM_BRANCH" ]]; then
  echo "Switch to $CUSTOM_BRANCH before syncing upstream." >&2
  exit 1
fi

if [[ -n "$(git status --porcelain)" ]]; then
  echo "The worktree must be clean before syncing upstream." >&2
  exit 1
fi

git fetch "$UPSTREAM_REMOTE" --tags
git rev-parse --verify "refs/tags/$UPSTREAM_TAG" >/dev/null

if git merge-base --is-ancestor "$UPSTREAM_TAG" HEAD; then
  echo "Upstream $UPSTREAM_TAG is already merged."
  exit 0
fi

git merge --no-ff "$UPSTREAM_TAG" -m "chore: sync upstream $UPSTREAM_TAG"

pnpm install --frozen-lockfile
pnpm exec vitest run packages/components/slider/__tests__/slider.test.tsx
pnpm build

echo "Upstream $UPSTREAM_TAG merged and verified."
echo "Push $CUSTOM_BRANCH, then tag v$UPSTREAM_TAG-webfanzc.1 to release."
