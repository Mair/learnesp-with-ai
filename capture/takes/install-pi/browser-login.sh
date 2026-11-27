#!/bin/sh
# Opens the install-pi take's browser (Playwright's Chromium in the distrobox
# container, profile capture/.browser-claude) on your desktop, at claude.ai.
# Sign in, then close the window: the take reuses the profile on its hidden display.
cd "$(dirname "$0")/../../.."
C=$(ls -d /home/mairs/distrobox/ubuntu/.cache/ms-playwright/chromium-* | sort -t- -k2 -n | tail -1)/chrome-linux64/chrome
mkdir -p capture/.browser-claude
exec distrobox enter ubuntu -- "$C" --user-data-dir="$PWD/capture/.browser-claude" --no-first-run \
  --no-default-browser-check --disable-search-engine-choice-screen --password-store=basic https://claude.ai/login
