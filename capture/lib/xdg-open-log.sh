#!/bin/sh
# Stands in for xdg-open inside a take's sandbox: a URL an app opens (Pi's /login)
# is written to $TAKE_URL_FILE for the take to load in its own browser, instead of
# reaching the real desktop.
printf '%s\n' "$1" >> "${TAKE_URL_FILE:-/dev/null}"
