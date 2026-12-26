# 🔌 Hamam Browser v1.1.1 — REST API & Native MCP Reference

Base URL (loopback only): `http://127.0.0.1:9229`  
OpenAPI 3.0.3 Schema: `GET http://127.0.0.1:9229/openapi.json`  
Native MCP Endpoint: `POST http://127.0.0.1:9229/mcp`

If launched with `--api-token=SECRET`, include either header on every request:
- `Authorization: Bearer SECRET`
- `X-Hamam-Token: SECRET`

---

## 1. Local REST API Endpoints (21)

| Method & Path | Payload / Query | Tier | Description |
| :--- | :--- | :--- | :--- |
| `GET /api/status` | — | Free | Returns version, active URL/title, tab count, RAM MB, Turbo status, CDP port, MCP URL & Pro quota status |
| `GET /openapi.json` | — | Free | Full OpenAPI 3.0.3 specification |
| `POST /api/navigate` | `{"url":"https://...","waitMs":250,"turbo":true,"include_markdown":true,"include_dom_map":false,"cache_ttl_sec":0}` | Free | Navigates active tab (or Isolated Agent Window), waits for DOM-quiet settle, supports optional local TTL + ETag caching (`cache_ttl_sec`), and optionally returns Markdown & compact DOM map in **1 round-trip** |
| `GET /api/markdown` | — | Free | Converts live rendered page into clean LLM-ready Markdown (~85% fewer tokens) |
| `GET /api/dom-map` | — | Free | Returns compact numbered JSON map of visible interactive elements & CSS selectors |
| `POST /api/extract` | `{"selector":"h1","attribute":"text","all":false}` | Free | Extracts text, HTML, or any attribute matching a CSS selector |
| `POST /api/click` | `{"selector":"button.submit"}` | Free | Scrolls into view and clicks a matching element |
| `POST /api/type` | `{"selector":"input[name=q]","text":"hello","submit":true}` | Free | Focuses input, sets value, dispatches input/change events, optionally submits |
| `POST /api/eval` | `{"script":"document.title"}` | Free | Evaluates JavaScript on the active tab and returns the result |
| `GET /api/screenshot` | `?format=base64` or `?format=png` | Free | Captures live PNG screenshot of the active tab |
| `GET /api/network/json` | `?clear=false` | Free | Returns captured `JSON / XHR` network responses from the active session |
| `POST /api/turbo` | `{"enabled":true}` | Free | Toggles Turbo Media/Font/Tracker Blocker on the fly |
| `POST /api/sleep-tabs` | — | Free | Sleeps inactive background tabs immediately to reclaim RAM |
| `POST /api/pause-for-human` | `{"reason":"Please complete sign-in"}` | Free | Brings browser to foreground (even from `--headless`) for safe manual takeover |
| `POST /api/save-image` | `{"url":"best","filename":"hero","format":"png"}` | Free | Downloads and saves a direct image URL (or `"best"` largest crisp visible photo on page) to Downloads |
| `POST /api/wait-for-selector` | `{"selector":"#ready","timeout_ms":5000}` | Free | Waits for a CSS selector to appear on the active page (up to 15s) before reading or interacting |
| `POST /api/batch` | `{"steps":[...],"continue_on_error":false}` | Pro Turbo* | Executes up to 20 actions locally in **ONE round-trip (`~275 ms`)** |
| `POST /api/read-many` | `{"urls":[...],"max_chars_per_page":4000,"cache_ttl_sec":0}` | Pro Turbo* | Reads clean Markdown from up to 5 URLs in parallel (`0 MB` extra WebView RAM) with optional local TTL + ETag caching |
| `GET / POST /api/tabs` | `{"action":"list\|open\|switch\|close","url":"","index":0}` | Pro Turbo* | Lists, opens, switches, or closes browser tabs |
| `GET /api/console` | `?level=all&clear=false` | Pro Turbo* | Returns captured browser console logs (`log`, `info`, `warn`, `error`) and uncaught JS runtime errors |
| `GET /api/cookies` | `?url=...&include_httponly=false` | Pro Turbo* | Reads cookies scoped to the active page URL (`HttpOnly` values redacted by default for security) |
| `POST /mcp` | JSON-RPC 2.0 | Both | Native Model Context Protocol (`MCP`) Streamable HTTP endpoint |

> \* **Pro Turbo Fair Quota:** Includes **15 free calls/day forever** (resets daily at `00:00 UTC`). Unlock **unlimited Pro Turbo calls across all `v1.x` updates** with a one-time **$19 Founding Pro (`v1.x`)** key (first 100 only · no subscription · 100% offline signed key at [itch.io](https://hamamstudios.itch.io/hamam-browser)). Activate in Hamam Browser UI or via `HAMAM_PRO_KEY` env var.

---

## 2. Native Model Context Protocol (`POST /mcp`)

Hamam Browser implements **JSON-RPC 2.0** over Streamable HTTP at `POST http://127.0.0.1:9229/mcp`:

### Standard Methods
- `initialize` → returns `protocolVersion: "2024-11-05"`, `serverInfo: { name: "hamam-browser", version: "1.1.1" }`, `capabilities: { tools: {} }`
- `tools/list` → returns all **16 browser tools** with JSON schemas
- `tools/call` → executes any tool and returns standard MCP `content` blocks

### Exposed MCP Tools (16)
**12 Core Tools (100% Free & Unlimited Forever):**
1. `browser_navigate` (`url`, optional `waitMs`, `turbo`, `include_markdown`, `include_dom_map`)
2. `browser_get_markdown`
3. `browser_get_dom_map`
4. `browser_extract_selector` (`selector`, optional `attribute`, `all`)
5. `browser_click` (`selector`)
6. `browser_type` (`selector`, `text`, optional `submit`)
7. `browser_screenshot` (returns native MCP `image` base64 PNG block)
8. `browser_get_json_network` (optional `clear`)
9. `browser_pause_for_human` (`reason`)
10. `browser_save_image` (`url` or `"best"`, optional `filename`, `format`: `"png"` or `"jpg"`)
11. `browser_wait_for_selector` (`selector`, optional `timeout_ms`: default `5000`, max `15000`)

**5 Pro Turbo Tools (15 Free Calls/Day Forever · Unlimited w/ Founding Pro `v1.x`):**
12. `browser_batch` (`steps`: up to 20 actions, optional `continue_on_error`)
13. `browser_read_many` (`urls`: up to 5 HTTP/HTTPS URLs, optional `max_chars_per_page`)
14. `browser_tabs` (`action`: `list | open | switch | close`, optional `url`, `index`, `activate`)
15. `browser_get_console_logs` (optional `level`: `"all"|"log"|"info"|"warn"|"error"`, `clear`)
16. `browser_get_cookies` (optional `url`, `include_httponly`: default `false` — `HttpOnly` values redacted)

### MCP Client Configuration (Antigravity / Claude Code / Codex / Cursor / Windsurf)
```json
{
  "mcpServers": {
    "hamam-browser": {
      "command": "npx",
      "args": ["-y", "hamam-browser-mcp", "--headless", "--turbo"]
    }
  }
}
```

### Example Single-Round-Trip Batch Call (`~275 ms`)
```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "browser_batch",
    "arguments": {
      "steps": [
        { "action": "navigate", "url": "https://example.com", "turbo": true },
        { "action": "wait_for_selector", "selector": "p" },
        { "action": "get_markdown" }
      ]
    }
  }
}
```
