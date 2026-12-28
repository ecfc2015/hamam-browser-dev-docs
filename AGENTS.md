# AGENTS.md: Using Hamam Browser v1.1.3 MCP with OpenAI Codex, Claude Code, Antigravity & Cursor

This repository provides the official **`hamam-browser-mcp`** zero-dependency MIT stdio MCP bridge and Agent Skill for **Hamam Browser v1.1.3** (under 1 MB on Windows, 0.09 MB on Linux, 19 native MCP tools: 14 unlimited free core tools + 5 Pro Turbo tools with 15 free calls/day).

## 1-Line Setup
- **OpenAI Codex CLI:** `codex mcp add hamam-browser -- npx -y hamam-browser-mcp --headless --turbo`
- **Claude Code (Anthropic):** `claude mcp add hamam-browser -- npx -y hamam-browser-mcp --headless --turbo`
- **Claude Code Plugin Marketplace:** `/plugin marketplace add ecfc2015/hamam-browser-dev-docs` then `/plugin install hamam-browser@hamam-browser-dev-docs`
- **Isolated Profile Option:** Append `--profile=agent --visible --no-auto-install` to run completely isolated from signed-in browsing profiles.
- **Antigravity Plugin:** See [`plugins/antigravity/hamam-browser/`](./plugins/antigravity/hamam-browser/)

## Agent Guidelines
1. Use `browser_navigate` with `turbo: true`, `include_markdown: true`, and optional `cache_ttl_sec` for fast, low-RAM text/API/DOM tasks.
2. Prefer `browser_get_markdown` (-97.7% BPE tokens vs raw HTML, ~85% vs accessibility snapshots) and compact `@id` `browser_get_dom_map` before requesting screenshots.
3. Always call `browser_pause_for_human` whenever authentication, 2FA, CAPTCHA, or checkout is required, and check `browser_get_user_messages` when receiving live human steering instructions. Never ask for passwords in chat.
