---
name: hamam-browser
description: Drive the ultra-lightweight (0.92 MB) Hamam Browser via its 13 native localhost MCP tools for fast web reading, DOM interaction, console logs, scoped cookies, selector waiting, JSON/XHR inspection, screenshots, image saving, and safe Human-in-the-Loop pauses. Use whenever you need low-RAM, token-efficient (~85% fewer tokens) web browsing or live page verification on Windows/Linux.
---

# Hamam Browser MCP Skill

Use the **`hamam-browser`** MCP server (`13` native tools) for fast, low-RAM, token-efficient web automation, web debugging, and research.

## Recommended Workflow (Saves ~85% Tokens)

1. **Navigate with Turbo Mode (`browser_navigate`):**
   - Pass `turbo: true` (blocks heavy images, video, fonts & trackers at the network layer for 3×–5× faster rendering) unless you need visual screenshots or image downloads.
   - Example: `browser_navigate({ url: "https://example.com", turbo: true, waitMs: 1000 })`.
2. **Wait Cleanly on SPAs (`browser_wait_for_selector`):**
   - Call `browser_wait_for_selector({ selector: "#app-ready", timeout_ms: 5000 })` instead of arbitrary sleeps before reading or clicking dynamic UI.
3. **Read Clean Content (`browser_get_markdown`):**
   - Always call `browser_get_markdown` first when reading articles, docs, or search results — it strips boilerplate and reduces token usage by ~85% vs raw HTML or accessibility dumps.
4. **Interact Precisely (`browser_get_dom_map` → `browser_click` / `browser_type`):**
   - Call `browser_get_dom_map` to obtain compact numbered interactive elements and clean CSS selectors before calling `browser_click`, `browser_type`, or `browser_extract_selector`.
5. **Debug Console, Cookies & APIs (`browser_get_console_logs`, `browser_get_cookies`, `browser_get_json_network`):**
   - Call `browser_get_console_logs({ level: "error" })` to inspect uncaught JS errors and console output directly.
   - Call `browser_get_cookies({})` to inspect cookies scoped to the active page (`HttpOnly` values are safely redacted by default).
   - Call `browser_get_json_network` to read structured JSON/XHR payloads directly without brittle scraping.
6. **Safe Human-in-the-Loop (`browser_pause_for_human`):**
   - Whenever a site requires sign-in, 2FA, CAPTCHA, or payment, immediately call `browser_pause_for_human({ reason: "Please complete sign-in in Hamam Browser" })`. It brings the browser to the foreground (even from `--headless`) so the user completes the sensitive step safely without ever sharing credentials with the agent.
7. **Visuals & Media (`browser_screenshot` & `browser_save_image`):**
   - Call `browser_screenshot` when verifying layout/UI visually.
   - Call `browser_save_image({ url: "best", format: "png" })` to save the largest crisp visible image (or a direct URL) to the user's Downloads folder.
