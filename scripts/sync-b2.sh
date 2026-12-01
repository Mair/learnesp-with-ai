#!/usr/bin/env bash
# Back up out/ (all rendered videos, stems and scratch renders) to Backblaze B2
# with Cyberduck CLI (duck).
#
#   scripts/sync-b2.sh            sync now (progress in the terminal)
#   scripts/sync-b2.sh status     last sync result + next scheduled run
#   scripts/sync-b2.sh install    install/refresh the nightly systemd user timer (02:00)
#   scripts/sync-b2.sh uninstall  remove the timer
#
# The timer is Persistent: if the PC is off at 02:00 the sync runs at the next boot.
# Run it by hand any time; a lock stops a manual run and the timer overlapping.
#
# Only changed files go up: duck compares each file's SHA-1 with the one B2
# stored and skips matches. scripts/b2-sync.cyberduckprofile makes files up to
# 4 GB upload in one piece, because B2 stores no SHA-1 for split uploads and
# those would be re-sent every run.
#
# Direction is upload only: new and changed files in out/ go up; nothing is
# downloaded and nothing in the bucket is deleted (a file removed from out/
# stays in B2).
#
# PULLING FROM B2 (no pull command yet): download only the files that are missing
# locally, never the whole bucket.
#   - List the bucket first, compare it with out/, then download just the missing
#     files, each to its own path in out/.
#   - Do NOT run `duck --download b2:/<bucket>/ out/`: duck saves into a nested
#     out/<bucket>/ folder, so it doesn't see the local copies and `--existing skip`
#     skips nothing. On 1 Dec 2026 this re-downloaded ~3.4 GB of files we already
#     had, used up the B2 daily download cap ("download bandwidth or transaction
#     (Class B) cap exceeded") and cut off the two files we actually needed.
#     The cap resets daily at 00:00 GMT.
#   - Check each downloaded video is complete (ffprobe / `ffmpeg -v error -i f
#     -c copy -f null -`) before keeping it; a run that hits the cap leaves
#     partial files.
#
# Credentials: ~/.config/learnesp32/b2.env (chmod 600, never in the repo):
#   B2_KEY_ID=...        application key ID
#   B2_APP_KEY=...       application key
#   B2_BUCKET=learnesp32-ai
#
# duck: ~/.local/bin/duck (unpacked from the Cyberduck CLI rpm, repo.cyberduck.io).
set -euo pipefail

REPO="$(cd "$(dirname "$(readlink -f "$0")")/.." && pwd)"
SRC="$REPO/out"
ENV_FILE="${B2_ENV_FILE:-$HOME/.config/learnesp32/b2.env}"
LOG="$HOME/.local/state/learnesp32-b2.log"
LOCK="${XDG_RUNTIME_DIR:-/tmp}/learnesp32-b2.lock"
UNIT=learnesp32-b2-sync
UNIT_DIR="$HOME/.config/systemd/user"
DUCK="$(command -v duck || echo "$HOME/.local/bin/duck")"

mkdir -p "$(dirname "$LOG")"

log() { printf '%s %s\n' "$(date '+%F %T')" "$*" | tee -a "$LOG"; }

cmd_sync() {
  [ -x "$DUCK" ] || { log "ERROR duck not found ($DUCK)"; exit 1; }
  [ -r "$ENV_FILE" ] || { log "ERROR missing $ENV_FILE"; exit 1; }
  # shellcheck disable=SC1090
  . "$ENV_FILE"
  : "${B2_KEY_ID:?B2_KEY_ID not set in $ENV_FILE}"
  : "${B2_APP_KEY:?B2_APP_KEY not set in $ENV_FILE}"
  B2_BUCKET="${B2_BUCKET:-learnesp32-ai}"

  exec 9>"$LOCK"
  if ! flock -n 9; then
    log "SKIP another sync is already running"
    exit 0
  fi

  local quiet=()
  [ -t 1 ] || quiet=(--quiet)   # progress bars only when run in a terminal
  # (expanded below as ${quiet[@]+…}: an empty array is "unbound" in macOS bash 3.2 with set -u)

  log "START $SRC -> b2:/$B2_BUCKET/ ($(du -sh "$SRC" | cut -f1))"
  local t0=$SECONDS rc=0
  cd "$HOME"   # duck (Java) refuses to start if the cwd has been deleted
  "$DUCK" --profile "$REPO/scripts/b2-sync.cyberduckprofile" \
    --synchronize "b2:/$B2_BUCKET/" "$SRC/" \
    --existing upload \
    --username "$B2_KEY_ID" --password "$B2_APP_KEY" \
    --nokeychain --assumeyes --retry 3 --parallel 4 \
    ${quiet[@]+"${quiet[@]}"} 2>&1 \
    | tee >(sed -u 's/\x1b\[[0-9;]*[A-Za-z]//g; s/\x1b[78]//g; s/.*\r//' >>"$LOG") \
    || rc=$?   # pipefail: rc is duck's exit code. Log copy: no cursor codes or progress redraws
  local dt=$((SECONDS - t0))
  if [ "$rc" -eq 0 ]; then
    log "OK in $((dt / 60))m$((dt % 60))s"
  else
    log "FAILED (exit $rc) after $((dt / 60))m$((dt % 60))s"
  fi
  exit "$rc"
}

cmd_status() {
  echo "Last results ($LOG):"
  grep -E ' (START|OK|FAILED|SKIP|ERROR) ' "$LOG" 2>/dev/null | tail -6 || echo "  (no runs yet)"
  echo
  systemctl --user list-timers "$UNIT.timer" --all 2>/dev/null || true
}

cmd_install() {
  mkdir -p "$UNIT_DIR"
  cat >"$UNIT_DIR/$UNIT.service" <<EOF
[Unit]
Description=Back up learnesp32 out/ to Backblaze B2 (Cyberduck CLI)
Wants=network-online.target
After=network-online.target

[Service]
Type=oneshot
ExecStart=$REPO/scripts/sync-b2.sh
Nice=10
IOSchedulingClass=idle
EOF
  cat >"$UNIT_DIR/$UNIT.timer" <<EOF
[Unit]
Description=Nightly learnesp32 B2 backup (02:00; catches up at boot if missed)

[Timer]
OnCalendar=*-*-* 02:00:00
Persistent=true
RandomizedDelaySec=5min

[Install]
WantedBy=timers.target
EOF
  systemctl --user daemon-reload
  systemctl --user enable --now "$UNIT.timer"
  systemctl --user list-timers "$UNIT.timer"
}

cmd_uninstall() {
  systemctl --user disable --now "$UNIT.timer" 2>/dev/null || true
  rm -f "$UNIT_DIR/$UNIT.service" "$UNIT_DIR/$UNIT.timer"
  systemctl --user daemon-reload
  echo "Timer removed. Manual sync still works: scripts/sync-b2.sh"
}

case "${1:-sync}" in
  sync) cmd_sync ;;
  status) cmd_status ;;
  install) cmd_install ;;
  uninstall) cmd_uninstall ;;
  -h|--help|help) sed -n '2,/^set -euo/p' "$0" | sed '$d; s/^# \{0,1\}//' ;;
  *) echo "unknown command: $1 (sync|status|install|uninstall)" >&2; exit 2 ;;
esac
