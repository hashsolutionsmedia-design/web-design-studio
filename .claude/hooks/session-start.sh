#!/bin/bash
# Refreshes the UI/UX Pro Max design skill at the start of each session.
# The committed copy in .claude/skills/ is the reliable fallback; this hook
# pulls the latest version when npm is reachable. Safe to fail — the session
# still has the committed skill files if this can't run.
set -uo pipefail

echo "[session-start] Refreshing UI/UX Pro Max design skill..."

if command -v npx >/dev/null 2>&1; then
  npx --yes ui-ux-pro-max-cli init --ai claude >/dev/null 2>&1 \
    && echo "[session-start] UI/UX Pro Max skill up to date." \
    || echo "[session-start] Skill refresh skipped (using committed copy)."
else
  echo "[session-start] npx not available; using committed skill copy."
fi

exit 0
