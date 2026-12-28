---
name: hamam-browser
description: Drive the under-1MB Hamam Browser v1.1.3 via its 19 native localhost MCP tools (14 free core + 5 Pro Turbo, two-way live human steering via browser_get_user_messages, isolated silent agent window, optional local TTL/ETag cache via cache_ttl_sec, single-round-trip navigate+markdown, compact @id DOM map, real CDP click+delta, file upload, 275ms local batching, 5-URL parallel reader, tab control, console logs, scoped cookies, screenshots, and safe Human-in-the-Loop pauses). Cuts browser tokens by -97.7% vs raw HTML (~85% vs accessibility snapshots) with ultra-low RAM (174.6 MB 1-tab / 127.1 MB 5-tab sleep).
---

# Hamam Browser v1.1.3 MCP Skill

Use the **`hamam-browser`** MCP server (**19** native tools: **14 unlimited free core tools** + **5 Pro Turbo tools** with 15 free calls/day or unlimited Founding Pro `v1.x`) for fast, low-RAM, token-efficient web automation, web debugging, and research.

## Fastest Workflow (-97.7% Tokens vs Raw HTML · ~85% vs Accessibility Snapshots)

1. **Single-Round-Trip Navigate + Read (`browser_navigate`):**
   - Pass `turbo: true`, `include_markdown: true` (and `include_dom_map: true` if interacting), plus optional `cache_ttl_sec` (e.g. `300`) for instant repeat reads in **1 call** (`waitMs: 250` default).
2. **Compact `@id` Interaction & Native Input (`browser_get_dom_map`, `browser_click`, `browser_type`, `browser_input`, `browser_upload_file`):**
   - Click via `@id`, CSS selector, visible `text`, or `(x, y)` coordinates (`browser_click` automatically returns `newly_opened` modals/menus), send keyboard shortcuts or scrolls with `browser_input`, and attach files cleanly via `browser_upload_file`.
3. **Two-Way Live Human Control (`browser_get_user_messages` & `browser_pause_for_human`):**
   - Respect live user steering instructions or pause signals sent from the Hamam Browser toolbar, and call `browser_pause_for_human` before any sign-in, 2FA, CAPTCHA, or checkout (never ask for passwords in chat).
4. **Multi-Step Local Batching (`browser_batch` - Pro Turbo):**
   - Chain up to 20 steps (`navigate`, `wait_for_selector`, `click`, `type`, `get_markdown`, `get_dom_map`, `extract_selector`, `get_console_logs`, `get_cookies`, `sleep`) in ONE local MCP call (`~275 ms`).
5. **Parallel Multi-Page Research (`browser_read_many` - Pro Turbo):**
   - Fetch clean Markdown from up to **5 URLs concurrently** in 1 call with **`0 MB` extra WebView RAM** and optional `cache_ttl_sec`.
6. **Tab Control, Debugging & Media (`browser_tabs`, `browser_get_console_logs`, `browser_get_cookies`, `browser_get_json_network`, `browser_screenshot`, `browser_save_image`):**
   - Manage tabs, inspect uncaught JS errors, read scoped cookies (`HttpOnly` redacted by default), capture live JSON/XHR payloads, inspect token-light JPEG screenshots (or `full_page: true`), or save clean page images.
