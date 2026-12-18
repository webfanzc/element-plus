#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

TAG_VERSION="${TAG_VERSION:?Set TAG_VERSION, for example v2.13.7-webfanzc.3}"
DIST_TAG="${DIST_TAG:?Set DIST_TAG, for example v2.13.7-dist.3}"
VERSION="${TAG_VERSION#v}"
GIT_DIR="$(git rev-parse --absolute-git-dir)"
WORK_DIR="$(mktemp -d)"
EXTRACT_DIR="$WORK_DIR/package"
INDEX_FILE="$WORK_DIR/index"
mkdir -p "$EXTRACT_DIR"

cleanup() {
  rm -rf "$WORK_DIR"
}
trap cleanup EXIT

if git rev-parse -q --verify "refs/tags/$DIST_TAG" >/dev/null; then
  echo "Dist tag already exists: $DIST_TAG" >&2
  exit 1
fi

(
  cd dist/element-plus
  NPM_CONFIG_WORKSPACE_DIR="$(pwd)/../.." pnpm pack --pack-destination "$WORK_DIR"
)

tar -xzf "$WORK_DIR/element-plus-$VERSION.tgz" \
  -C "$EXTRACT_DIR" --strip-components=1

node -e '
const pkg = require(process.argv[1])
if (pkg.name !== "element-plus") throw new Error(`Unexpected package name: ${pkg.name}`)
const unresolved = Object.entries(pkg.dependencies || {})
  .filter(([, version]) => version.includes("catalog:"))
if (unresolved.length) throw new Error(`Unresolved catalogs: ${JSON.stringify(unresolved)}`)
' "$EXTRACT_DIR/package.json"

GIT_INDEX_FILE="$INDEX_FILE" git --git-dir="$GIT_DIR" \
  --work-tree="$EXTRACT_DIR" add -fA
TREE="$(GIT_INDEX_FILE="$INDEX_FILE" git --git-dir="$GIT_DIR" write-tree)"
COMMIT="$(git --git-dir="$GIT_DIR" \
  -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit-tree "$TREE" -m "chore: release $VERSION")"

git --git-dir="$GIT_DIR" tag "$DIST_TAG" "$COMMIT"
echo "Created $DIST_TAG for element-plus@$VERSION"
