#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DIST_DIR="${SCRIPT_DIR}/dist"
PKG_NAME="netmirror-extension-v1.1.0.zip"

mkdir -p "${DIST_DIR}"

echo "Packaging NetMirror extension into ${DIST_DIR}/${PKG_NAME}..."

cd "${SCRIPT_DIR}"
zip -r "${DIST_DIR}/${PKG_NAME}" \
  manifest.json \
  rules.json \
  content.js \
  ua-override.js \
  popup.html \
  popup.css \
  popup.js \
  icons/ \
  README.md \
  LICENSE \
  -x "*.git*" "_metadata/*"

echo "Done! Package created at: ${DIST_DIR}/${PKG_NAME}"
