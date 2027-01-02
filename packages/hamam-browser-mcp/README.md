# 🕊️ hamam-browser-mcp (`v1.1.9`)

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-ecfc2015-hamam-browser-dev-docs-d4da0843/badge.svg)](https://www.tensorblock.co/mcp/servers/github-ecfc2015-hamam-browser-dev-docs-d4da0843)

**Save Tokens (-96.9% BPE + Smart `outline`/`section`/`no_links` Narrowing) · Save RAM · 19/19 Security Hardened**

Connect **Hamam Browser (`v1.1.9`)** directly to **Antigravity**, **Claude Code (Anthropic)**, **Codex (OpenAI)**, **Cursor**, **Windsurf**, and **VS Code** in one command.

Zero external npm dependencies. Auto-launches (and on Windows optionally auto-downloads & SHA-256 verifies) Hamam Browser's built-in loopback-only (`127.0.0.1`) MCP server with **19 native browser tools**, **new `outline`, `section` & `no_links` page narrowing**, **Untrusted-Content Prompt-Injection Guard**, **two-way live human control**, **optional local TTL + ETag caching (`cache_ttl_sec`)**, **single-round-trip batching (`275 ms`)**, **5-URL parallel reader (`0 MB` extra RAM)**, **Turbo media-free mode**, and **Human-in-the-Loop pauses**.

## ⚡ 1-Line Install

### Claude Code (Anthropic)
```bash
claude mcp add hamam-browser -- npx -y hamam-browser-mcp@1.1.9 --headless --turbo
```
*(Or via the official plugin marketplace: `/plugin marketplace add ecfc2015/hamam-browser-dev-docs` then `/plugin install hamam-browser@hamam-browser-dev-docs`)*

### OpenAI Codex CLI
```bash
codex mcp add hamam-browser -- npx -y hamam-browser-mcp@1.1.9 --headless --turbo
```

### Isolated Profile Mode (Recommended for Maximum Profile Isolation)
```bash
npx -y hamam-browser-mcp@1.1.9 --profile=agent --visible --no-auto-install
```

### Antigravity / Cursor / Windsurf / VS Code (`mcp_config.json`)
```json
{
  "mcpServers": {
    "hamam-browser": {
      "command": "npx",
      "args": ["-y", "hamam-browser-mcp@1.1.9", "--headless", "--turbo"]
    }
  }
}
```

## 🛠️ 19 Native MCP Tools Included

### 🟢 14 Core Tools (100% Free & Unlimited Forever)
1. `browser_navigate`: Navigate with optional `turbo`, `cache_ttl_sec`, and single-round-trip `include_markdown` + `include_dom_map`
2. `browser_get_markdown`: Extract clean LLM-ready Markdown (`-96.9%` BPE tokens) with **NEW `outline` (headings-only, `-90.4%`), `section` (single heading slice), `no_links` (strip URL clutter)**, `query` grep, `max_chars` & `offset`
3. `browser_get_dom_map`: Compact `@id` map of visible interactive elements with `filter`
4. `browser_extract_selector`: Extract text, HTML, or attributes by `@id` or CSS selector
5. `browser_click`: Real CDP mouse click via `@id`, CSS selector, visible `text`, or `(x, y)` coordinates + `newly_opened` delta
6. `browser_type`: Focus, type text (`contenteditable` & Shadow DOM supported), optionally submit
7. `browser_input`: Native CDP keyboard shortcuts (`Escape`, `Control+a`, `Enter`, `PageDown`) and smooth scrolling
8. `browser_screenshot`: Capture token-light JPEG (`q=75` default) or PNG screenshot (supports `full_page: true` up to `16,000px`)
9. `browser_get_json_network`: Inspect captured live `JSON / XHR` API responses
10. `browser_pause_for_human`: Bring browser to foreground safely for human login, 2FA, CAPTCHA, or checkout
11. `browser_save_image`: Download direct image URL or `"best"` largest visible photo to Downloads
12. `browser_wait_for_selector`: Wait cleanly for dynamic DOM elements before interacting
13. `browser_upload_file`: Attach local files directly to `input[type=file]` via CDP `DOM.setFileInputFiles`
14. `browser_get_user_messages`: Receive live two-way human steering instructions and pause/resume state from the browser toolbar

### ⚡ 5 Pro Turbo Tools (5 Free Calls/Day Forever · Unlimited w/ Founding Pro `v1.x`)
15. `browser_batch`: Execute up to 20 browser steps locally in **ONE single MCP round-trip (`~275 ms`)** (supports `outline`/`section`/`no_links` inside `get_markdown` steps)
16. `browser_read_many`: Read clean Markdown from up to 5 URLs in parallel (`0 MB` extra WebView RAM) with optional `cache_ttl_sec`
17. `browser_tabs`: List, open, switch, and close tabs directly from your agent
18. `browser_get_console_logs`: Inspect runtime console logs (`log`, `warn`, `error`) and uncaught exceptions
19. `browser_get_cookies`: Inspect scoped cookies (`HttpOnly` values redacted by default for security)

> **Founding Pro (`v1.x`) ($19 One-Time) & Team ($79 / 5 Seats, No Subscription):** Own all `v1.x` updates forever with unlimited Pro Turbo MCP. Works 100% offline via Hamam Browser -> Pro Key or `HAMAM_PRO_KEY` / `--pro-key=HAMAM-V1-...`. Compare tiers & get your offline key at **[hamam.shiklikofficial.com/pro.html](https://hamam.shiklikofficial.com/pro.html)**.

## 🔒 Security Model (19/19 Live Security Checks + Prompt-Injection Guard)
- Loopback-only (`127.0.0.1`) with mandatory `Host` checks, `Origin` & `Sec-Fetch-Site` blocking, zero CORS headers, and constant-time 128-bit token auth.
- Zero arbitrary JavaScript `eval` tool exposed on the MCP surface; `file://` and `javascript:` navigation schemes strictly blocked; `HttpOnly` cookies redacted by default.
- Explicit Untrusted-Content Prompt-Injection Guard across all Agent Skills separating webpage data from instructions.
- Mandatory SHA-256 cryptographic verification before extracting any auto-downloaded portable binary; official Microsoft-signed Store package available at `9MSX4TQ9LW9W` (`5.0/5`).
- Zero browsing telemetry.

## Links
- Official Website: https://hamam.shiklikofficial.com/
- Microsoft Store: https://apps.microsoft.com/detail/9MSX4TQ9LW9W
- Founding Pro ($19) & Team ($79) Licensing: https://hamam.shiklikofficial.com/pro.html
- Open-Source Benchmark Harness (MIT): https://github.com/ecfc2015/MCP-BrowserBench
- Full Docs & Plugins: https://github.com/ecfc2015/hamam-browser-dev-docs
