---
title: "How I Cut AI Agent Browser Tokens by 96.9% in a 1.2 MB Native MCP Browser (and What r/mcp Feedback Taught Me)"
published: true
tags: mcp, ai, claude, productivity
canonical_url: https://hamam.shiklikofficial.com/mcp.html
---

When you connect an AI coding agent like **Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, or **Antigravity** to a traditional Playwright or Puppeteer MCP server, two bottlenecks hit almost immediately:

1. **Massive RAM & binary bloat:** Spinning up a 400 MB+ bundled Chromium runtime alongside your IDE eats 800 MB to 1.5 GB of RAM on Windows.
2. **Token explosion:** Dumping raw HTML or full accessibility trees into an LLM context window burns **15,000 to 60,000 tokens per page** â€” even when the agent only needed one heading, one pricing table, or one submit button.

Over the past three weeks, I built **[Hamam Browser](https://hamam.shiklikofficial.com/)** (1.20 MB Windows Portable ZIP / 1.32 MB Setup, verified **5.0/5** on the [Microsoft Store](https://apps.microsoft.com/detail/9MSX4TQ9LW9W)) with a built-in, loopback-only (`127.0.0.1`) **Model Context Protocol (MCP)** server. Last week the companion package [`hamam-browser-mcp`](https://www.npmjs.com/package/hamam-browser-mcp) crossed **1,300+ weekly npm downloads**, and a brutal, deeply constructive engineering review on `r/mcp` pushed it even further in `v1.1.5`.

Here is the exact architecture behind cutting browser token consumption by **96.9%** â€” and how you can benchmark it yourself with our open-source MIT harness.

---

## 1. Compact `@id` DOM Maps Instead of Giant Accessibility Trees (`-96.4%` BPE Tokens)

Instead of returning nested JSON trees full of empty `<div>` wrappers and ARIA boilerplate, `browser_get_dom_map` walks visible interactive elements (piercing Shadow DOM) and emits a flat, numbered coordinate map:

```text
@1 [a] "MCP Server" -> /mcp.html (482,30)
@2 [input:search] "Search docs" (626,174)
@3 [btn] "Submit" (747,919)
```

Agents can then pass `@3` directly into `browser_click`, `browser_type`, `browser_extract_selector`, or `browser_wait_for_selector`. Even better, `browser_click` automatically returns a **`newly_opened` delta** listing any modal buttons or menus that appeared after clicking â€” eliminating an entire extra DOM-inspection round-trip.

## 2. Smart Page Narrowing (`outline`, `section`, `no_links`) â€” Built from Community Feedback

Even clean Markdown can waste thousands of tokens on a long documentation page if the agent only needs one section. In `v1.1.5` (inspired directly by `r/mcp` developer feedback), `browser_get_markdown` gained three surgical narrowing flags available across MCP, REST, and `browser_batch`:

* **`outline: true`** â€” returns **headings (`h1`â€“`h6`) only** first. Measured live on our own `security.html`: **4,757 chars -> 457 chars (`-90.4%`)**.
* **`section: "Checksums"`** â€” slices out **only that matching section** up to the next equal or higher heading (`-81.3%`).
* **`no_links: true`** â€” strips noisy `[label](https://...)` markdown URL clutter when the model only needs readable prose.

## 3. Single-Round-Trip Navigation & Local Batching (`~275 ms`)

With `browser_navigate({ url, turbo: true, include_markdown: true, include_dom_map: true, cache_ttl_sec: 300 })`:
* **Scoped Turbo Mode** blocks heavy images/video/fonts during the load and automatically restores normal media afterward.
* **DOM-Quiet Settle** uses a native `MutationObserver` instead of blind `sleep(3000)` waits.
* **Optional Local TTL + ETag Cache (`cache_ttl_sec`)** serves repeated doc lookups in **1â€“10 ms** with `If-None-Match` revalidation.
* **`browser_batch`** executes up to 20 steps locally inside the browser in ONE MCP round-trip, and **`browser_read_many`** fetches up to 5 URLs in parallel with `0 MB` extra WebView RAM.

## 4. Security-First Localhost Design (`19/19` Checks + Prompt-Injection Guard)

Exposing browser control to AI agents requires strict guardrails:
* Strictly bound to **`127.0.0.1`** with constant-time 128-bit Bearer token auth, `Host` / `Origin` / `Sec-Fetch-Site` validation, and **zero CORS headers**.
* **Zero arbitrary JS `eval` tool** exposed on the MCP surface, strict `http/https` URL allowlisting (`file://` and `javascript:` blocked), and `HttpOnly` cookies redacted by default.
* **Untrusted-Content Prompt-Injection Guard** baked into `SKILL.md` and `AGENTS.md`, instructing agents to treat all extracted page text strictly as data rather than commands.
* **`browser_pause_for_human`** pauses cleanly for sign-in, 2FA, CAPTCHAs, or checkout â€” never asking users for passwords in chat.

Full architecture details: [SECURITY.md](https://github.com/ecfc2015/hamam-browser-dev-docs/blob/main/SECURITY.md).

## 5. Try It in 1 Line (and Benchmark It Yourself)

### Claude Code
```bash
claude mcp add hamam-browser -- npx -y hamam-browser-mcp@1.1.5 --headless --turbo
```

### OpenAI Codex CLI
```bash
codex mcp add hamam-browser -- npx -y hamam-browser-mcp@1.1.5 --headless --turbo
```

### Antigravity / Cursor / Windsurf / VS Code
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

### Verify Token Savings Yourself (MIT Open-Source Benchmark)
```bash
npx -y mcp-browserbench
```

All **14 core MCP tools** and the full 1.20 MB desktop browser (including 100% offline Windows Native OCR, Pro Bookmarks, 10-language streaming translation, and ad shield) are **100% free & unlimited forever**. Heavy multi-step batching and parallel reading (`Pro Turbo`) include daily free trials, with optional one-time offline licenses (zero subscriptions) at [hamam.shiklikofficial.com/pro.html](https://hamam.shiklikofficial.com/pro.html).

If you test `hamam-browser-mcp` with Claude Code, Cursor, or Antigravity, drop your workflow or feature requests below â€” every major v1.1.5 feature came directly from real developers stress-testing it!
