#!/bin/bash
# Refreshes the UI/UX Pro Max design skill at the start of each session.
# The committed copy in .claude/skills/ is the reliable fallback and is
# already available immediately, so this refresh runs in ASYNC mode: the
# session starts instantly and the "is there a newer version?" check happens
# in the background. Safe to fail — the committed skill files are always there.
set -uo pipefail

# Async directive MUST be the first line of stdout.
echo '{"async": true, "asyncTimeout": 300000}'

if command -v npx >/dev/null 2>&1; then
  npx --yes ui-ux-pro-max-cli init --ai claude >/dev/null 2>&1 || true
fi

exit 0
