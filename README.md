# web-design-studio

A workspace for building website and interface designs with Claude Code,
powered by the **UI/UX Pro Max** design skill.

## What's set up here

This repo comes pre-loaded with UI/UX design intelligence so Claude Code
produces higher-quality designs out of the box:

- **`.claude/skills/`** — the UI/UX Pro Max skill bundle (styles, color
  palettes, font pairings, chart types, and per-stack UX guidelines). These
  are committed so they always work, even with no network.
- **`.claude/hooks/session-start.sh`** — refreshes the skill to the latest
  version at the start of each session (falls back to the committed copy if
  npm isn't reachable).
- **`.claude/settings.json`** — registers the session-start hook.

## How to use

Just start a Claude Code session on this repo and describe what you want —
e.g. *"Build a landing page for a coffee brand"* or *"Design a dashboard
for a fitness app"*. The design skill activates automatically.

## Requirements

- Node.js (for the session-start refresh hook)
- Python 3 (used by the skill's search scripts)
