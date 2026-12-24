# Hamam Browser MCP Operational Rules

- Prefer `browser_get_markdown` and `browser_get_dom_map` before taking screenshots when extracting text or finding selectors, to keep context lean (~85% token savings).
- Enable `turbo: true` on `browser_navigate` for text/data/API tasks; disable `turbo` when inspecting visual layout or saving images.
- Never ask the user for passwords, 2FA codes, or payment credentials in chat; always call `browser_pause_for_human` so the user completes authentication or checkout directly in the browser window.
- Never attempt to bypass CAPTCHAs or anti-bot gates; pause via `browser_pause_for_human` and let the user handle them.
