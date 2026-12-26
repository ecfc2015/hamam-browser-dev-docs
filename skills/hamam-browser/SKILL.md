---
name: hamam-browser
description: Drive the under-1MB (0.98 MB) Hamam Browser v1.1.2 via its 18 native localhost MCP tools (isolated agent window w/ 3-min auto-sleep, optional local TTL/ETag cache via cache_ttl_sec, single-round-trip navigate+markdown, compact @id DOM map, real CDP click+delta, 275ms local batching, 5-URL parallel reader, tab control, console logs, scoped cookies, screenshots, and safe Human-in-the-Loop pauses). Use whenever you need fast, low-RAM, token-efficient (-97.7% BPE tokens) web browsing or live debugging on Windows/Linux.
---

# Hamam Browser v1.1.2 MCP Skill

Use the **`hamam-browser`** MCP server (**18** native tools: **13 unlimited free core tools** + **5 Pro Turbo tools** with 15 free calls/day or unlimited Founding Pro `v1.x`) for fast, low-RAM, token-efficient web automation, web debugging, and research.

## Fastest Workflow (Saves ~85% Tokens & 3×–5× Latency)

1. **Single-Round-Trip Navigate + Read (`browser_navigate`):**
   - Pass `turbo: true` and `include_markdown: true` (and `include_dom_map: true` if interacting) to load and read a page in **1 call** (`waitMs: 250` default).
2. **Multi-Step Local Batching (`browser_batch` — Pro Turbo):**
   - Chain up to 20 steps (`navigate`, `wait_for_selector`, `click`, `type`, `get_markdown`, `get_dom_map`, `extract_selector`, `get_console_logs`, `get_cookies`, `sleep`) in ONE local MCP call (`~275 ms`).
3. **Parallel Multi-Page Research (`browser_read_many` — Pro Turbo):**
   - Fetch clean Markdown from up to **5 URLs concurrently** in 1 call with **`0 MB` extra WebView RAM**.
4. **Tab Control & Deep Debugging (`browser_tabs`, `browser_get_console_logs`, `browser_get_cookies`, `browser_get_json_network`):**
   - Manage multiple tabs, inspect uncaught JS errors/console logs, read scoped cookies (`HttpOnly` redacted by default), and capture live JSON/XHR payloads.
5. **Safe Human-in-the-Loop (`browser_pause_for_human`):**
   - Whenever a site requires sign-in, 2FA, CAPTCHA, or payment, immediately call `browser_pause_for_human({ reason: "Please complete sign-in in Hamam Browser" })`. It brings the browser to the foreground so the user completes the step safely without sharing credentials.
6. **Visuals & Media (`browser_screenshot` & `browser_save_image`):**
   - Call `browser_screenshot` to visually inspect UI, or `browser_save_image({ url: "best", format: "png" })` to download the crispest visible photo.
