# 🔌 Hamam Browser v0.9.6 — REST API & Native MCP Reference

Base URL (loopback only): `http://127.0.0.1:9229`  
OpenAPI 3.0.3 Schema: `GET http://127.0.0.1:9229/openapi.json`  
Native MCP Endpoint: `POST http://127.0.0.1:9229/mcp`

If launched with `--api-token=SECRET`, include either header on every request:
- `Authorization: Bearer SECRET`
- `X-Hamam-Token: SECRET`

---

## 1. Local REST API Endpoints (18)

| Method & Path | Payload / Query | Description |
| :--- | :--- | :--- |
| `GET /api/status` | — | Returns version, active URL/title, tab count, RAM MB, Turbo status, CDP port, MCP URL |
| `GET /openapi.json` | — | Full OpenAPI 3.0.3 specification |
| `POST /api/navigate` | `{"url":"https://...","waitMs":1200,"turbo":true}` | Navigates active tab, waits for load + settle delay, returns timing & title |
| `GET /api/markdown` | — | Converts live rendered page into clean LLM-ready Markdown (~85% fewer tokens) |
| `GET /api/dom-map` | — | Returns compact numbered JSON map of visible interactive elements & CSS selectors |
| `POST /api/extract` | `{"selector":"h1","attribute":"text","all":false}` | Extracts text, HTML, or any attribute matching a CSS selector |
| `POST /api/click` | `{"selector":"button.submit"}` | Scrolls into view and clicks a matching element |
| `POST /api/type` | `{"selector":"input[name=q]","text":"hello","submit":true}` | Focuses input, sets value, dispatches input/change events, optionally submits |
| `POST /api/eval` | `{"script":"document.title"}` | Evaluates JavaScript on the active tab and returns the result |
| `GET /api/screenshot` | `?format=base64` or `?format=png` | Captures live PNG screenshot of the active tab |
| `GET /api/network/json` | `?clear=false` | Returns captured `JSON / XHR` network responses from the active session |
| `POST /api/turbo` | `{"enabled":true}` | Toggles Turbo Media/Font/Tracker Blocker on the fly |
| `POST /api/sleep-tabs` | — | Sleeps inactive background tabs immediately to reclaim RAM |
| `POST /api/pause-for-human` | `{"reason":"Please complete sign-in"}` | Brings browser to foreground (even from `--headless`) for safe manual takeover |
| `POST /api/save-image` | `{"url":"best","filename":"hero","format":"png"}` | Downloads and saves a direct image URL (or `"best"` largest crisp visible photo on page) to Downloads as PNG/JPG |
| `GET /api/console` | `?level=all&clear=false` | Returns captured browser console logs (`log`, `info`, `warn`, `error`) and uncaught JS runtime errors |
| `GET /api/cookies` | `?url=...&include_httponly=false` | Reads cookies scoped to the active page URL (`HttpOnly` values redacted by default for security) |
| `POST /api/wait-for-selector` | `{"selector":"#ready","timeout_ms":5000}` | Waits for a CSS selector to appear on the active page (up to 15s) before reading or interacting |

---

## 2. Native Model Context Protocol (`POST /mcp`)

Hamam Browser implements **JSON-RPC 2.0** over Streamable HTTP at `POST http://127.0.0.1:9229/mcp`:

### Standard Methods
- `initialize` → returns `protocolVersion: "2024-11-05"`, `serverInfo: { name: "hamam-browser" }`, `capabilities: { tools: {} }`
- `tools/list` → returns all **13 browser tools** with JSON schemas
- `tools/call` → executes any tool and returns standard MCP `content` blocks

### Exposed MCP Tools (13)
1. `browser_navigate` (`url`, optional `waitMs`, `turbo`)
2. `browser_get_markdown`
3. `browser_get_dom_map`
4. `browser_extract_selector` (`selector`, optional `attribute`, `all`)
5. `browser_click` (`selector`)
6. `browser_type` (`selector`, `text`, optional `submit`)
7. `browser_screenshot` (returns native MCP `image` base64 PNG block)
8. `browser_get_json_network` (optional `clear`)
9. `browser_pause_for_human` (`reason`)
10. `browser_save_image` (`url` or `"best"`, optional `filename`, `format`: `"png"` or `"jpg"`)
11. `browser_get_console_logs` (optional `level`: `"all"|"log"|"info"|"warn"|"error"`, `clear`)
12. `browser_get_cookies` (optional `url`, `include_httponly`: default `false` — `HttpOnly` values redacted)
13. `browser_wait_for_selector` (`selector`, optional `timeout_ms`: default `5000`, max `15000`)

### MCP Client Configuration (Claude Desktop / Cursor / Antigravity)
```json
{
  "mcpServers": {
    "hamam-browser": {
      "url": "http://127.0.0.1:9229/mcp"
    }
  }
}
```

### Example MCP Call
```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/call",
  "params": {
    "name": "browser_navigate",
    "arguments": {
      "url": "https://example.com",
      "turbo": true,
      "waitMs": 800
    }
  }
}
```
