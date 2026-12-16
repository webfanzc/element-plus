#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

PACKAGE_NAME="${PACKAGE_NAME:-@webfanzc/element-plus}"
TAG_VERSION="${TAG_VERSION:?Set TAG_VERSION, for example v2.13.7-webfanzc.1}"
VERSION="${TAG_VERSION#v}"
GIT_HEAD="${GIT_HEAD:-$(git rev-parse HEAD)}"

if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+-webfanzc\.[0-9]+$ ]]; then
  echo "Invalid version: $VERSION" >&2
  echo "Expected: <upstream-version>-webfanzc.<revision>" >&2
  exit 1
fi

export TAG_VERSION="$VERSION"
export GIT_HEAD

MANIFEST_BACKUP="$(mktemp)"
cp packages/element-plus/package.json "$MANIFEST_BACKUP"
restore_manifest() {
  cp "$MANIFEST_BACKUP" "$ROOT_DIR/packages/element-plus/package.json"
  rm -f "$MANIFEST_BACKUP"
}
trap restore_manifest EXIT

(
  cd packages/element-plus
  npm pkg set version="$VERSION" gitHead="$GIT_HEAD"
)

pnpm gen:version
pnpm build

cd dist/element-plus
npm pkg set name="$PACKAGE_NAME"
npm pkg set repository.url="git+https://github.com/webfanzc/element-plus.git"
npm pkg set bugs.url="https://github.com/webfanzc/element-plus/issues"

PACKAGE_NAME="$PACKAGE_NAME" VERSION="$VERSION" node -e '
const pkg = require("./package.json")
if (pkg.name !== process.env.PACKAGE_NAME || pkg.version !== process.env.VERSION) {
  throw new Error(`Unexpected package identity: ${pkg.name}@${pkg.version}`)
}
console.log(`Built ${pkg.name}@${pkg.version}`)
'
