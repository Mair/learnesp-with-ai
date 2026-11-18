#!/usr/bin/env bash
# Download PocketBase into site/ (the binary isn't in git).
#
# PocketBase moved its releases off GitHub after v0.40.6: newer versions come only through the
# binary's own `update` command (from the author's host, ganigeorgiev.com). So: fetch v0.40.6
# from GitHub, then let it update itself to the current release.
# Tested with v0.42.3 (18 Nov 2026).
set -euo pipefail
cd "$(dirname "$0")"
TESTED=0.42.3
BOOT=0.40.6

os=$(uname -s | tr '[:upper:]' '[:lower:]')          # linux | darwin
arch=$(uname -m)
case "$arch" in x86_64) arch=amd64 ;; aarch64|arm64) arch=arm64 ;; esac

if [ ! -x ./pocketbase ]; then
  zip="pocketbase_${BOOT}_${os}_${arch}.zip"
  echo "Downloading PocketBase v$BOOT ($os/$arch) from GitHub…"
  curl -fsSL -o "/tmp/$zip" "https://github.com/pocketbase/pocketbase/releases/download/v${BOOT}/${zip}"
  unzip -o -q "/tmp/$zip" pocketbase -d .
  rm -f "/tmp/$zip"
fi

echo "Updating to the current release…"
# answer the update's confirmation prompt (a pipe from `yes` would trip pipefail)
./pocketbase update --backup=false < <(yes y) >/dev/null
v=$(./pocketbase --version | awk '{print $3}')
rm -rf pb_data/backups 2>/dev/null || true
echo "PocketBase v$v ready (tested with v$TESTED)."
[ "$v" = "$TESTED" ] || echo "Note: this isn't the tested version; check the release notes before going live."
