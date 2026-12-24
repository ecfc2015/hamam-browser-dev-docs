# AGENTS.md — Using Hamam Browser MCP with OpenAI Codex, Claude Code, Antigravity & Cursor

This repository provides the official **`hamam-browser-mcp`** zero-dependency stdio MCP bridge and Agent Skill for **Hamam Browser v0.9.5** (`0.91 MB` on Windows, `0.09 MB` on Linux).

## 1-Line Setup
- **OpenAI Codex CLI:** `codex mcp add hamam-browser -- npx -y hamam-browser-mcp`
- **Claude Code (Anthropic):** `claude mcp add hamam-browser -- npx -y hamam-browser-mcp`
- **Claude Code Plugin Marketplace:** `/plugin marketplace add ecfc2015/hamam-browser-dev-docs` then `/plugin install hamam-browser@hamam-browser-dev-docs`
- **Antigravity Plugin:** See [`plugins/antigravity/hamam-browser/`](./plugins/antigravity/hamam-browser/)

## Agent Guidelines
1. Use `browser_navigate` with `turbo: true` for fast, low-RAM text/API/DOM tasks.
2. Prefer `browser_get_markdown` (~85% fewer tokens than raw HTML) and `browser_get_dom_map` before requesting screenshots.
3. Always call `browser_pause_for_human` whenever authentication, 2FA, CAPTCHA, or checkout is required — never ask for passwords in chat.
