# 🕊️ hamam-browser-mcp

**Save ~85% of your AI browser tokens & 400 MB of disk space** — connect **Hamam Browser (`0.93 MB`)** directly to **Antigravity**, **Claude Code (Anthropic)**, **Codex (OpenAI)**, **Cursor**, **Windsurf**, and **VS Code** in one command!

Zero external npm dependencies. Auto-launches (and on Windows can auto-download & SHA-256 verify) Hamam Browser's built-in loopback-only (`127.0.0.1`) MCP server with **13 native browser tools**, **Turbo media-free mode**, and **Human-in-the-Loop pauses**.

## ⚡ 1-Line Install

### Claude Code (Anthropic)
```bash
claude mcp add hamam-browser -- npx -y hamam-browser-mcp
```

### OpenAI Codex CLI
```bash
codex mcp add hamam-browser -- npx -y hamam-browser-mcp
```

### Antigravity / Cursor / Windsurf / VS Code (`mcp_config.json`)
```json
{
  "mcpServers": {
    "hamam-browser": {
      "command": "npx",
      "args": ["-y", "hamam-browser-mcp"]
    }
  }
}
```

## 🛠️ 10 Native MCP Tools Included
1. `browser_navigate` — Navigate with optional `--turbo` media/font blocking & load settle delay
2. `browser_get_markdown` — Extract clean LLM-ready Markdown (~85% fewer tokens than raw HTML/DOM)
3. `browser_get_dom_map` — Compact numbered map of visible interactive elements & CSS selectors
4. `browser_extract_selector` — Extract text, HTML, or attributes by CSS selector
5. `browser_click` — Scroll into view and click an element
6. `browser_type` — Focus, type text, dispatch input/change events, optionally submit
7. `browser_screenshot` — Capture PNG screenshot as native MCP image block
8. `browser_get_json_network` — Inspect captured live `JSON / XHR` API responses
9. `browser_pause_for_human` — Bring browser to foreground safely for human login/2FA/payment
10. `browser_save_image` — Download direct image URL or `"best"` largest visible photo to Downloads

## 🔒 Security Model
- Loopback-only (`127.0.0.1`) with automatic per-session ephemeral Bearer token when auto-launched.
- Mandatory SHA-256 cryptographic verification before extracting any auto-downloaded portable binary.
- Zero browsing telemetry. Official Microsoft Store ID: `9MSX4TQ9LW9W` (`5.0/5` rating).

## Links
- Official Website: https://hamam.shiklikofficial.com/
- Microsoft Store: https://apps.microsoft.com/detail/9MSX4TQ9LW9W
- Full Docs & Plugins: https://github.com/ecfc2015/hamam-browser-dev-docs
