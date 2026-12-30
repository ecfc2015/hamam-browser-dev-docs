# 🔌 Hamam Browser v1.1.5: REST API & Native MCP Reference

Base URL (loopback only): `http://127.0.0.1:9229`  
OpenAPI 3.0.3 Schema: `GET http://127.0.0.1:9229/openapi.json` (requires token)  
Native MCP Endpoint: `POST http://127.0.0.1:9229/mcp` (requires token)

Authentication is mandatory on all endpoints except zero-metadata `GET /health`. Supply either header on every request:
- `Authorization: Bearer SECRET`
- `X-Hamam-Token: SECRET`

---

## 1. Local REST API Endpoints (25)

| Method & Path | Payload / Query | Tier | Description |
| :--- | :--- | :--- | :--- |
| `GET /health` | None | Public | Zero-metadata liveness probe (`{"ok":true,"status":"alive","auth_required":true}`) |
| `GET /api/status` | None | Free | Returns version, active URL/title, tab count, RAM MB, Turbo status, CDP port, MCP URL & Pro quota status |
| `GET /openapi.json` | None | Free | Full OpenAPI 3.0.3 specification |
| `POST /api/navigate` | `{"url":"https://...","waitMs":250,"turbo":true,"include_markdown":true,"include_dom_map":false,"cache_ttl_sec":0}` | Free | Navigates active tab (or Isolated Agent Window), blocks `file://`/`javascript:`, supports optional local TTL + ETag caching (`cache_ttl_sec`), and optionally returns Markdown & compact `@id` DOM map in **1 round-trip** |
| `GET /api/markdown` | `?query=&outline=false&section=&no_links=false&max_chars=8000&offset=0&main_only=true` | Free | Converts live rendered page into clean LLM-ready Markdown (`-96.9%` BPE tokens) with **NEW `outline` (headings-only, `-90.4%`), `section` (single heading slice), and `no_links` (strip URL clutter)** |
| `GET /api/dom-map` | `?filter=&compact=true` | Free | Returns compact `@id` map of visible interactive elements & CSS selectors |
| `POST /api/extract` | `{"selector":"h1","attribute":"text","all":false}` | Free | Extracts text, HTML, or any attribute matching an `@id` or CSS selector |
| `POST /api/click` | `{"selector":"@5","text":"","x":null,"y":null}` | Free | Real CDP mouse click via `@id`, CSS selector, visible `text`, or `(x, y)` coordinates + `newly_opened` delta |
| `POST /api/type` | `{"selector":"@8","text":"hello","submit":true,"label":""}` | Free | Focuses input (`contenteditable` & Shadow DOM supported), sets value, dispatches input/change events, optionally submits |
| `POST /api/input` | `{"key":"Escape","scroll_x":0,"scroll_y":0}` | Free | Dispatches native CDP keyboard shortcuts or smooth scrolling |
| `POST /api/upload-file` | `{"selector":"input[type='file']","files":["C:\\path\\doc.pdf"]}` | Free | Attaches local files directly via CDP `DOM.setFileInputFiles` without OS modal dialog |
| `GET /api/screenshot` | `?format=jpeg&quality=75&full_page=false` | Free | Captures live JPEG or PNG screenshot (supports `full_page=true` up to `16,000px`) |
| `GET /api/network/json` | `?clear=false` | Free | Returns captured `JSON / XHR` network responses from the active session |
| `POST /api/turbo` | `{"enabled":true}` | Free | Toggles Turbo Media/Font/Tracker Blocker on the fly |
| `POST /api/sleep-tabs` | None | Free | Sleeps inactive background tabs immediately to reclaim RAM |
| `POST /api/pause-for-human` | `{"reason":"Please complete sign-in"}` | Free | Brings browser to foreground (even from `--headless`) for safe manual takeover |
| `POST /api/save-image` | `{"url":"best","filename":"hero","format":"png"}` | Free | Downloads and saves a direct image URL (or `"best"` largest crisp visible photo on page) to Downloads |
| `POST /api/wait-for-selector` | `{"selector":"#ready","timeout_ms":5000}` | Free | Waits for a CSS selector to appear on the active page (up to 15s) before reading or interacting |
| `GET / POST /api/steer` | `{"action":"pause\|resume","message":""}` | Free | Two-way live human-to-agent steering instructions & pause/resume channel |
| `POST /api/batch` | `{"steps":[...],"continue_on_error":false}` | Pro Turbo* | Executes up to 20 actions locally in **ONE round-trip (`~275 ms`)** |
| `POST /api/read-many` | `{"urls":[...],"max_chars_per_page":4000,"cache_ttl_sec":0}` | Pro Turbo* | Reads clean Markdown from up to 5 URLs in parallel (`0 MB` extra WebView RAM) with optional local TTL + ETag caching |
| `GET / POST /api/tabs` | `{"action":"list\|open\|switch\|close","url":"","index":0}` | Pro Turbo* | Lists, opens, switches, or closes browser tabs |
| `GET /api/console` | `?level=all&clear=false` | Pro Turbo* | Returns captured browser console logs (`log`, `info`, `warn`, `error`) and uncaught JS runtime errors |
| `GET /api/cookies` | `?url=...&include_httponly=false` | Pro Turbo* | Reads cookies scoped to the active page URL (`HttpOnly` values redacted by default for security) |
| `POST /mcp` | JSON-RPC 2.0 | Both | Native Model Context Protocol (`MCP`) Streamable HTTP endpoint (19 structured tools; zero arbitrary JS eval exposed to LLMs) |

> \* **Pro Turbo Fair Quota:** Includes **15 free calls/day forever** (resets daily at `00:00 UTC`). Unlock **unlimited Pro Turbo calls across all `v1.x` updates** with a one-time **$19 Founding Pro (`v1.x`)** key (first 100 only, no subscription, 100% offline signed key at [itch.io](https://hamamstudios.itch.io/hamam-browser)). Activate in Hamam Browser UI or via `HAMAM_PRO_KEY` env var.
>
> **Security Note (`v1.1.3+`):** Arbitrary JavaScript evaluation is intentionally never exposed via MCP (`/mcp`). The legacy local REST endpoint `POST /api/eval` is **disabled by default** (`403 Forbidden`) and is strictly local-REST-only when explicitly opted in via `--allow-eval` (never exposed as an MCP tool to LLMs).

---

## 2. Native Model Context Protocol (`POST /mcp`)

Hamam Browser implements **JSON-RPC 2.0** over Streamable HTTP at `POST http://127.0.0.1:9229/mcp`:

### Standard Methods
- `initialize`: returns `protocolVersion: "2024-11-05"`, `serverInfo: { name: "hamam-browser", version: "1.1.5" }`, `capabilities: { tools: {} }`
- `tools/list`: returns all **19 native browser tools** with JSON schemas
- `tools/call`: executes any tool and returns standard MCP `content` blocks

### Exposed MCP Tools (19 Total: 14 Core + 5 Pro Turbo)
**14 Core Tools (100% Free & Unlimited Forever):**
1. `browser_navigate` (`url`, optional `waitMs`, `turbo`, `include_markdown`, `include_dom_map`, `max_chars`, `cache_ttl_sec`)
2. `browser_get_markdown` (optional `outline` headings-only, `section` heading filter, `no_links` strip URLs, `query`, `max_chars`, `offset`, `main_only`)
3. `browser_get_dom_map` (optional `filter`, `format`: `"compact"` default or `"json"`)
4. `browser_extract_selector` (`selector`, optional `attribute`, `all`)
5. `browser_click` (optional `selector`, `text`, `x`, `y` + returns `newly_opened` delta)
6. `browser_type` (`text`, optional `selector`, `label`, `submit`)
7. `browser_input` (optional `key`, `scroll_x`, `scroll_y`)
8. `browser_screenshot` (optional `format`: `"jpeg"` default or `"png"`, `quality`, `full_page`)
9. `browser_get_json_network` (optional `clear`)
10. `browser_pause_for_human` (`reason`)
11. `browser_save_image` (`url` or `"best"`, optional `filename`, `format`: `"png"` or `"jpg"`)
12. `browser_wait_for_selector` (`selector`, optional `timeout_ms`: default `5000`, max `15000`)
13. `browser_upload_file` (`selector`, `files` array or single `file` path)
14. `browser_get_user_messages` (optional `wait_seconds`: poll live two-way human steering instructions)

**5 Pro Turbo Tools (15 Free Calls/Day Forever · Unlimited w/ Founding Pro `v1.x`):**
15. `browser_batch` (`steps`: up to 20 actions, optional `continue_on_error`)
16. `browser_read_many` (`urls`: up to 5 HTTP/HTTPS URLs, optional `max_chars_per_page`, `cache_ttl_sec`)
17. `browser_tabs` (`action`: `list | open | switch | close`, optional `url`, `index`, `activate`)
18. `browser_get_console_logs` (optional `level`: `"all"|"log"|"info"|"warn"|"error"`, `clear`)
19. `browser_get_cookies` (optional `url`, `include_httponly`: default `false`, `HttpOnly` values redacted)

### MCP Client Configuration (Antigravity / Claude Code / Codex / Cursor / Windsurf)
```json
{
  "mcpServers": {
    "hamam-browser": {
      "command": "npx",
      "args": ["-y", "hamam-browser-mcp@1.1.5", "--headless", "--turbo"]
    }
  }
}
```
*(Without `--profile`, the bridge attaches to an already-running Hamam profile over a per-user Windows ACL pipe inside an isolated background agent window. For strict cookie/session isolation from personal sign-ins, add `"--profile=agent"`, `"--visible"`, and `"--no-auto-install"`. See [`SECURITY.md`](./SECURITY.md) for the full 19/19 security architecture.)*
