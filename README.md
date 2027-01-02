# 🕊️ Hamam Browser v1.2.0: Official Docs & Downloads (Windows · Linux · Android)

![Hamam Browser v1.2.0: Featherlight 1.27 MB Native MCP Browser, Smart Save Ctrl+S, 3-Stage RAM Guardian & 20/20 Security](./plugins/antigravity/hamam-browser/assets/v119_launch_card_EN.jpg)

**Hamam Browser** is a fast, featherlight (**1.27 MB** Windows Portable ZIP / **1.39 MB** Windows 1-Click Setup / **0.09 MB** Linux x64 / **0.16 MB** Android APK — ~240× smaller than Chrome and ~600× smaller than Edge!) desktop & AI browser rated **5.0/5 on Microsoft Store**. Built to **Save Tokens (`-96.9%` BPE vs raw HTML/DOM + `outline`/`section`/`no_links` smart page narrowing)**, **Save RAM (`667.7 MB` 5-tab active / `451.8 MB` 5-tab Adaptive Sleep Working Set)**, and stay **Fast, Compatible & Secure (`<150 ms` unified launch, 100% Native Edge `Sec-CH-UA` Cloudflare/OAuth Compatibility, Deadlock-Free New Tabs, `20/20` live security hardening checks incl. DOM password redaction + OAuth/2FA log scrubbing)** with **Smart Save (`Ctrl+S` clean offline HTML/Markdown)**, **19 Native MCP Tools** (`14` unlimited free core + `5` Pro Turbo w/ `5` free/day), **1,200-Line Live Diagnostic Log (`Ctrl+Shift+L`)**, **100% Offline Windows Native OCR (`Hamam Smart Lens` — `Alt+O`)**, **Pro Bookmarks Center (`Ctrl+Shift+O`)**, **Viewport-First Streaming Full-Page Translation**, **100% Zero-Leak 10-Language UI (`9,114` verified translations)**, **Pro History & Activity Center (`Ctrl+H`)**, **Family Safe Shield + PIN**, **450+ Ad & Tracker Shield**, and **zero browsing telemetry**.

> **🪟 Official Microsoft Store (Windows 10 & 11 — 5.0/5 Rating):** https://apps.microsoft.com/detail/9MSX4TQ9LW9W  
> **🌐 Official Website & All Downloads:** https://hamam.shiklikofficial.com/  
> **⚡ Founding Pro ($19 One-Time) & Team ($79 / 5 Seats) Licensing:** https://hamam.shiklikofficial.com/pro.html  
> **📦 SourceForge Mirror (All Releases):** https://sourceforge.net/projects/hamam-browser/  
> **🔌 TensorBlock MCP Index:** https://www.tensorblock.co/mcp/servers/github-ecfc2015-hamam-browser-dev-docs-d4da0843  
> **🔒 Security Architecture & Verification:** [`SECURITY.md`](./SECURITY.md) · [`security.html`](https://hamam.shiklikofficial.com/security.html)  
> **🤖 AI / LLM Technical Context:** [`llms.txt`](https://hamam.shiklikofficial.com/llms.txt) · [`llms-full.txt`](https://hamam.shiklikofficial.com/llms-full.txt)  
> **🎬 Live Demo — Photo-to-Form AI Autofill (YouTube):** https://youtu.be/EkxXdAwYL3c  
> **🎬 60s Platform Overview Demo (YouTube):** https://youtu.be/H8iFe6j44QI  
> **🚀 Product Hunt Launch Page:** https://www.producthunt.com/products/hamam-browser?launch=hamam-browser  
> **💛 itch.io Page & Devlogs:** https://hamamstudios.itch.io/hamam-browser  
> **🔌 MCP Servers Directory:** https://mcpservers.org/servers/ecfc2015/hamam-browser-dev-docs  
> **💬 Community & Release Notes:** https://www.reddit.com/r/HamamBrowser/  
> **📧 Support & Licensing:** `support@shiklikofficial.com` · `contact@shiklikofficial.com`  
> **📄 License:** Proprietary Freeware (`© 2026-2027 Mahmud Hamam / Hamam Tech` — 100% free personal & commercial use, zero ads, zero tracking).  
> *This repository hosts public CLI, REST API, MCP documentation, client examples, and official release binaries. The browser source code itself is proprietary freeware.*

---

## 📦 All 3 Operating Systems in ~1.52 MB Combined (Portable)

| Platform | Version | Package | Size | Direct Download / Store |
| :--- | :--- | :--- | :--- | :--- |
| **Windows 10 & 11 (Store)** | **v1.2.0** | Official Microsoft Store Package (`MSIX`) | **1.85 MB** | [Get it on Microsoft Store](https://apps.microsoft.com/detail/9MSX4TQ9LW9W) |
| **Windows 10 & 11 (Setup)** | **v1.2.0** | 1-Click Standalone Installer (`EXE`) | **1.39 MB** | [HamamBrowser_Setup.exe](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v1.2.0/HamamBrowser_Setup.exe) |
| **Windows 10 & 11 (Portable)** | **v1.2.0** | Zero-Install Portable Archive (`ZIP`) | **1.27 MB** | [HamamBrowser_v1.2.0_Windows_x64.zip](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v1.2.0/HamamBrowser_v1.2.0_Windows_x64.zip) |
| **Linux x64 (Debian / Ubuntu)** | **v0.8.0** | Native `.deb` & Portable `.tar.gz` | **0.09 MB** | [Linux .deb](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.deb) · [Linux .tar.gz](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.tar.gz) |
| **Android 7.0+** | **v0.8.0** | Native Signed Package (`APK`) | **0.16 MB** | [HamamBrowser_v0.8.0_Android.apk](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Android.apk) |

---

## ✨ What's New in v1.2.0 (Smart Save `Ctrl+S`, 20/20 Security Hardening & Zero-Leak Multi-Agent RAM Reaper!)

- **✨ NEW Smart Save (`Ctrl+S`) — Requested by `@leao-nardo` (Issue #6):** Press `Ctrl+S` (or pick from the Menu / right-click context menu) to open a native Dark/Light & RTL-aware 4-mode Smart Save dialog with `[1]`–`[4]` quick keys:
  - **`[1]` Smart Clean Offline Page (`.html`)** *(Recommended)*: Extracts ONLY headings, paragraphs, lists, code, **tables**, and **content images** — strips scripts, ads, navbars & layout bloat (`90%–98%` smaller than raw HTML!) with optional **1-file offline image embedding** (same-origin canvas + bounded C# parallel fetch).
  - **`[2]` Smart Clean Markdown (`.md`)**: Structured headings, Markdown tables, and image links ready for Obsidian, Notion, or LLM context, with an optional **Strip hyperlink URLs** checkbox.
  - **`[3]` Clean Readable Text (`.txt`)**: Main article text & tables only — zero sidebar clutter.
  - **`[4]` Full Original Webpage (`.html`)**: Classic full raw DOM HTML save whenever you need complete archival fidelity.
- **🧠 Zero-Leak Multi-Agent Idle Reaper (Fixed `AgentTabs` Accumulation after `pause_for_human`):** Calling `browser_pause_for_human` on one session previously left `_agentPausedForHuman` sticky and paused idle tab cleanup for all other concurrent sessions. In `v1.2.0`, pause state is scoped strictly to the single paused session, auto-clears the moment that session resumes (plus a 15-minute safety ceiling), and continues reaping all other idle sessions cleanly (cutting peak multi-agent RAM from `4.5 GB` down to `~1.2 GB`).
- **🔐 20/20 Security Hardening — DOM Map Password Redaction & Nuclear-Clean OAuth/2FA Log Scrubbing:**
  - `browser_get_dom_map` now unconditionally redacts all `<input type="password">` values as `[REDACTED]` so no AI agent ever sees typed password characters.
  - `Ctrl+Shift+L` Live Diagnostics now strips full query strings on auth/OAuth/SSO/2FA URLs (`?[AUTH_REDACTED]`), scrubs long opaque tokens (`sidt`, `part`, `TL`, `encrypted_context`, `gis_params`, and any token `>= 32` chars) and personal email addresses (`[EMAIL_REDACTED]`), and adds a 100% privacy-first **`📧 Email Support`** button (copies the sanitized log to clipboard & opens your mail client to `support@shiklikofficial.com` — zero silent telemetry).
- **⚡ Cleaner OAuth/GSI Popup Handling:** Skips redundant `AutoRetry(1/1)` on completed `http=200` OAuth/Google Sign-In popup handoffs (`/gsi/transform`, `/oauth`, `/callback`).

---

### Included Milestone Highlights (`v1.1.9`)

- **🧠 3-Stage Adaptive RAM Guardian (`0 ms` Lossless Soft-Suspend + Automatic Deep-Hibernate):**
  - **Stage 1:** Background tabs enter lossless `TrySuspendAsync` (`0 ms` instant wake, zero reload) after `25–45s`, silencing SPA/YouTube polling immediately.
  - **Stage 2:** When total RAM exceeds the user's RAM Guard limit (default `1,600 MB`), Hamam automatically upgrades soft-suspended background tabs to **deep hibernation (`0 MB` per tab)** — battle-tested live with **32 concurrent heavy tabs** (`23` deep-hibernated cleanly, `0` crashes, `0` freezes!).
  - **Stage 3 (Smart Audio & Muted Tab Guard):** Muted background tabs (`🔇`) are now eligible for sleep instead of holding RAM forever, while a single active background music/podcast tab stays 100% protected; under extreme `>2×` RAM pressure with multiple simultaneous background audio tabs, only the newest audio tab stays active while excess background video tabs hibernate cleanly.
- **⚡ Faster MCP Bridge (`-100 ms/call`) & Headless Agent RAM Hygiene:** `hamam-browser-mcp@1.1.9` caches local server health for `15s` with instant automatic reconnect on disconnect, cutting redundant `GET /api/status` round-trips. `--headless --mcp` starts on a lightweight `about:blank` (`~40 ms`, `~203 MB` RAM) without restoring personal tabs off-screen, auto-reaps idle agent tabs after 3 minutes (capped at 4 concurrent sessions), and logs accurate live `AgentTabs` counts across sibling windows.
- **📚 5.3× Faster Bookmarks Center (`197 ms`) & Reliable Back-Navigation:** `hamam://bookmarks` now paints letter badges immediately and hydrates favicons asynchronously (`1,051 ms` -> `197 ms`), and pressing **Back (`←`)** to `hamam://bookmarks` or `hamam://history` keeps all clicks responsive.
- **🩺 Richer & Safer Live Diagnostics (`Ctrl+Shift+L`):** `NavFail` now logs exact `http=` status codes (distinguishing single-site errors like `404`/`526` from offline state), skips wasteful auto-retries on definitive `400–501` responses, scrubs URL-encoded OAuth secrets (`%26state%3D`, `%26code_challenge%3D`, `session_code`, `client_data`, `nonce`), and prevents duplicate Google Ad (`aclk`) tab loads.

---

### Included Milestone Highlights (`v1.1.8`)

- **📁 Shared Parent `..\webview\` & `..\Data\` Portable Upgrades (Zero Copying Between Releases!):** Portable and RAMDisk users can now keep ONE trimmed `webview\` folder (plus optional `portable.ini` + `Data\`) in a parent folder (e.g. `R:\Hamam\webview\`) and simply extract each new release ZIP into its own subfolder (`R:\Hamam\HamamBrowser_v1.1.9_Windows_x64\`) — Hamam automatically detects `..\webview\`, `..\WebView2\`, `..\WebView2Fixed\`, `..\FixedRuntime\`, and `..\portable.ini` without re-copying hundreds of MBs!
- **🛟 Automatic `EdgeWebView` / `EdgeCore` Disk Fallback for Stripped Windows 10 / LTSC:** If Windows WebView2 registry keys or `MicrosoftEdgeUpdate.exe` were removed (causing the Evergreen installer to say "already installed" while apps fail to locate it), Hamam now falls back automatically to the newest versioned `msedgewebview2.exe` + `msedge.dll` found in `EdgeWebView\Application\` or `EdgeCore\` on disk — zero redundant 2 GB re-downloads!
- **📂 CLI `--webview2-dir=<path>`, `webview.path` Pointer & 1-Click Local Folder Picker:** Launch directly against any custom/RAMDisk runtime with `--webview2-dir=R:\webview` (or `--runtime-dir=`), save a 1-line `webview.path` pointer file, or click **Select Local Folder...** right inside the missing-runtime dialog. Live Diagnostics (`Ctrl+Shift+L`) now logs the exact resolved runtime source (`CLI`, `Local`, `Parent ..\webview`, `Evergreen`, or `Disk Fallback`).
- **🧼 Installer Splash Polish:** Fixed legacy version text in `HamamBrowser_Setup.exe` splash window so it dynamically displays `v1.1.8`.

---

### Included Milestone Highlights (`v1.1.7`)

- **🛡️ 100% Native Microsoft Edge `Sec-CH-UA` & Cloudflare/Keycloak/OAuth Compatibility:** Aligns HTTP `Sec-CH-UA*` Client Hints and JS `navigator.userAgentData` with standard Microsoft Edge (removing the embedded `Microsoft Edge WebView2` token), isolates Cloudflare Turnstile / hCaptcha / reCAPTCHA / Keycloak / OIDC pages from script injection and AdBlock, and runs a safe one-time upgrade migration that clears stale legacy UA-bound `cf_clearance` cookies without touching login sessions.
- **⚡ Deadlock-Free New Tab & Popup Engine (`target="_blank"` & OAuth):** Normal same-origin `target="_blank"` links now open in clean independent tabs (matching Chrome/Edge implicit `rel="noopener"`), completely eliminating WebView2 30-second `RenderProcessUnresponsive` white screens on modern SaaS/accounting apps; true JS/OAuth/payment/KEP popups complete `NewWindowRequested` handoff before switching focus. Blocked async telemetry beacons (`Fetch`/`XHR`/`Ping`) now return `204 No Content`, stopping 300+ SPA retry storms.
- **🩺 NEW 1,200-Line Live Diagnostic Log (`Ctrl+Shift+L` & `GET /api/diagnostics`):** Zero-disk-write in-RAM ring buffer tracking navigation latency, Cloudflare/OAuth bypasses, AdBlock hits, TLS certs, tab sleep/wake, and MCP events with automatic `[REDACTED]` secret scrubbing, live category/search filters, 1-click Copy (full 1,200 or last 300 lines), and `.TXT` export.
- **📁 Portable Local `webview\` Runtime Auto-Detection & Auto-Syncing Tab Groups:** Supports dropping Microsoft's WebView2 Fixed Version runtime straight into a local `webview\` folder next to `HamamBrowser.exe` (including automatic 1-level nested `Microsoft.WebView2.FixedVersionRuntime.*` subfolder detection for LTSC/RAMDisk users). Auto-grouped tabs now dynamically rename or detach when navigating to a new site, and maximized agent windows reset cleanly on hide.

---

### Included Milestone Highlights (`v1.1.6`)

- **🤖 NEW True Multi-Agent MCP Engine (`session_id` / `X-Hamam-Agent-Id`):** Run multiple AI coding agents concurrently (Antigravity, Claude Code, Codex, Cursor, Windsurf, VS Code) against the same Hamam Browser instance with **per-session isolated off-screen tabs**, **independent execution queues** (`ConcurrentDictionary<string, SemaphoreSlim>`, zero cross-agent blocking or 60s timeouts), **per-tab Scoped Turbo Mode**, **RAM Guardian immunity** for active agent tabs, and an upgraded **`🤖` Multi-Agent Control Pill** with per-session **👁️ Watch Live** & 1-click **🔄 Reset MCP**!
- **🔤 NEW Hamam Instant Translator (`Alt+Q`) & Privacy-First Opt-In Global Copy-Translate (`Ctrl+C ×2`):**
  - **In-Browser Quick Translator (`Alt+Q` / 🌐 Menu):** Paste or type any word, sentence, or paragraph for instant auto-detected translation across 10+ languages with Swap (`⇄`), Copy, Clear, Pin, Dark/Light & RTL support — zero API key required.
  - **Strict Opt-In Global Windows Copy-Translate (`Ctrl+C ×2` or Smart-Filtered Auto Copy):** Strictly **OFF by default** (zero background clipboard access or Win32 hook registered until explicitly enabled by the user). When turned on, pressing `Ctrl+C` twice quickly in any Windows app (Telegram, WhatsApp, PDF, Word, IDEs) shows a clean floating translation card without altering your clipboard.
- **🪟 Native Microsoft Store Founding Pro Upgrade (`9P6X3ZDN9JR1`):** Core browser + 14 core MCP tools stay **100% free & unlimited forever**; 5 Pro Turbo MCP tools include `5` free calls/day (resets `00:00 UTC`) with 1-click native Microsoft Store Founding Pro lifetime upgrade (`$18.99` one-time, zero subscriptions) or offline key activation.
- **⚡ Faster CDP Screenshots & Lower Personal RAM Overhead:** Switched MCP screenshots to CDP-first capture with 10s fast-fail, removed forced background JSON capture on personal tabs, and fixed maximizing behavior during Human-in-the-Loop pauses.

---

### Included Milestone Highlights (`v1.1.5`)

- **🎯 NEW Smart MCP Page Narrowing (`outline`, `section`, `no_links`) — Built from `r/mcp` Community Feedback:**
  - Call `browser_get_markdown({ outline: true })` to pull **only document headings (`h1`–`h6`) first** (live verified: `4,757` chars -> `457` chars, **`-90.4%`**!).
  - Call `browser_get_markdown({ section: "Checksums", no_links: true })` to extract **only the matching section** up to the next equal/higher heading while stripping `[text](url)` link clutter (`890` chars, **`-81.3%`**!). Works identically across MCP, REST (`GET /api/markdown`), and `browser_batch`.
- **🛡️ Untrusted-Content Prompt-Injection Guard:** Explicit data-vs-instruction security policy embedded directly across `SKILL.md`, `AGENTS.md`, and `SECURITY.md` so AI coding agents never execute webpage-embedded prompt injections.
- **🔤 Hamam Smart Lens — 100% Offline Windows Native OCR (`Alt+O` & Smart Snip):** Extract text from any webpage, scanned PDF, screenshot crop, or local image file **100% offline** (`0` network traffic, `0` extra DLLs, `61–164 ms`) via Windows 10/11 Native OCR (`ar-SA`, `en-US`, `tr`, and all installed Windows OCR packs) with 1-click **Copy**, **Instant Translate**, **Save to Quick Notes**, or **Send to AI**!
- **📚 Pro Bookmarks Center (`hamam://bookmarks` · `Ctrl+Shift+O`) & Smart Star Editor (`★` / `Ctrl+D`):** Full folder sidebar with **"Open All in Tabs"**, instant Arabic-normalized search, Drag-to-Reorder on the Bookmarks Bar, Edit Name/URL/Folder dialog, 1-click **Duplicate Bookmark Cleaner**, and standard Netscape **`bookmarks.html` Export & Import** (compatible with Chrome, Edge & Firefox).
- **🌐 Ultra-Fast Viewport-First Streaming Translation (`Alt+T` & Dynamic Tooltips):** Instant `<5 ms` translating feedback pill, viewport-first progressive DOM painting (visible screen translates first!), segment deduplication, cancellation guard against double-clicks, dual-endpoint 429 fallback, majority-script language detection (never flips language over a single stray word), plus live tooltip & popover translation!
- **🌍 100% Zero-Leak 10-Language UI (`9,114` Verified Translations):** Complete end-to-end native localization across **English, Arabic (RTL), Turkish, Portuguese (BR), Spanish, German, French, Russian, Chinese, and Hindi** (all menus, tooltips, dialogs, downloads, Bookmarks, History, and live language switching with zero English/Arabic leakage).
- **🕒 Pro History & Activity Timeline (`hamam://history` · `Ctrl+H`) & Family Safe Shield + PIN:** Local-only searchable history, search log, per-site data cleaner ("Forget Site Completely"), plus opt-in adult-domain & SafeSearch blocker protected by a hashed local PIN.
- **🏛️ Government / Enterprise Compatibility & Safe Local PDF Handoff:** Opt-in session approval for local e-signing/printer daemons (`https://localhost` / ArkSigner / e-İmza), confirmed external desktop protocol launch (`arksigner://`, `eimza://`, `mailto:`, `zoommtg://`) with dangerous exploit scheme blocklist (`ms-msdt:`, `search-ms:`), direct native `.jnlp`/`.eyp` downloads, and secure double-click `.pdf` file opening into already-running Hamam Browser windows (UNC/EXE strictly blocked).
- **🔒 Full Security Reference ([`SECURITY.md`](./SECURITY.md)):** Transparent documentation of all `19/19` live security hardening checks, `POST /api/eval` 403 default, shared-profile vs `--profile=agent` isolation, and SHA-256 verification.

---

### Previous Milestone Highlights (`v1.1.3` — Included)

- **🔒 9-Point Security Fortification (19/19 Live Penetration Checks Passed):** Sealed 128-bit cryptographic closure bridge on `WebView2 postMessage` (blocks untrusted webpage spoofing), mandatory `Host` + `Origin` + `Sec-Fetch-Site` guards with zero CORS headers on `127.0.0.1`, mandatory constant-time token auth on `/` & `/openapi.json`, strict `http/https/hamam` URL allowlisting (`file://` and `javascript:` blocked), media resolver CLI injection fix, TLS 1.2/1.3 only, download filename sanitizer (blocks path traversal & Unicode RLO `\u202E` spoofing) + Windows Mark-of-the-Web (`ZoneId=3`), and removal of `--remote-allow-origins=*`. Zero arbitrary JS `eval` tool exposed on the MCP surface.
- **⚡ #1 Live 5-Browser Multi-Tab RAM & Instant Page-Load Speed (Windows 11, identical 175 KB SSR workload):**
  - **5-Tab Physical RAM (`Working Set`):** **667.7 MB** active -> **451.8 MB** with Adaptive Tab Sleep (vs Edge `700.8 MB`, Brave `794.2 MB`, Chrome `888.4 MB`, Firefox `1,052.4 MB`), with zero forced working-set eviction on active renderers so page navigation stays instant.
  - **Zero-Overhead Personal Browsing:** `<150 ms` unified daily launch, millisecond-0 parallel WebView2 pre-warming, full 60 FPS hardware GPU UI & Spare Renderer readiness, and strict isolation of MCP JSON network capture away from personal browsing tabs.
- **🤝 Two-Way Live Agent Control (`Tool #19: browser_get_user_messages`):** Pause, resume, or send live steering instructions directly from the Hamam Browser toolbar to your active MCP agent at any moment.
- **📸 Photo-to-Form AI Autofill & Smart Right-Click Image Saver:** Paste any CV or product photo into the AI Sidekick (supports free Gemini Free / Groq Vision / local Ollama / BYOK keys) to extract structured fields and fill visible web forms automatically with safe pause before Submit; smart 1-click right-click image saving works even on CSS-overlay e-commerce sites with configurable Save-As prompts.
- **◫ Pro-Grade Split Screen & Collapsible Tab Group Frames:** Minimal glowing drop borders on both URL bars & panes, 100% right-click context menu parity on both panes, active-pane focus indicator, collapsible color-framed tab stacks, and unified 4-game Offline Arcade on connection errors.

- **🛡️ Single-Profile Process Unification (Zero White Screens · Zero Profile Lock Conflicts):** Opening your personal Hamam Browser while an AI coding agent is running in `--headless` MCP mode (or attaching MCP while browsing!) now unifies seamlessly into **1 single process** sharing the warmed WebView2 engine via a per-user ACL named pipe (`<150 ms` open, 100% cookies & logins intact, zero `0x8007139F` errors, zero extra RAM, and MCP restarts never close your personal window!).
- **🤖 Silent Background Agent (`WS_EX_NOACTIVATE`) + Live `🤖` Control Pill:** AI agents run invisibly off-screen with zero focus stealing and zero tab interruption (`0 MB` idle overhead after 3-min auto-sleep). Your toolbar displays a live `🤖 host` pill whenever an agent is active — click anytime to **👁️ Watch Live**, **🫥 Hide to Silent Background**, or **⏹️ Stop Agent Now**!
- **⚡ Optional Local TTL + ETag Cache (`cache_ttl_sec`):** Built directly from `r/mcp` community feedback (`u/ironrail-dev`) — pass `cache_ttl_sec` on `browser_navigate` or `browser_read_many` to serve repeated doc/reference reads locally in **`1–10 ms`** (`-97%` latency, zero network hit) with automatic `If-None-Match` ETag revalidation when expired!
- **🖥️ True Edge-to-Edge HTML5 Fullscreen:** Clicking Fullscreen on YouTube or any HTML5 video player (including inside Split Screen panes) now expands cleanly edge-to-edge over the Windows Taskbar, hiding browser chrome until `Esc` or exit.
- **🔥 `-97.7%` BPE Token Savings (Verified Live via [MCP-BrowserBench](https://github.com/ecfc2015/MCP-BrowserBench)):**
  - **Compact `@id` DOM Map (`-96.4%` BPE Tokens):** Emits sleek 1-line `@5 [a] "Benchmark" -> /benchmark.html (593,638)` entries with pipe-separated `filter` (e.g. `filter: "edit|reply|save"`) and `@id` shorthand supported across `click`, `type`, `extract`, `wait`, and `upload`.
  - **Smart Inline Markdown (`-96.9%` BPE Tokens):** O(N) extractor focusing on `<main>`/`<article>` with relative same-origin links, `query` grep (±2 context lines), `max_chars` inline budget (`8000` default — zero temp-file spills!), and `offset` pagination.
  - **Real CDP Mouse Click + Automatic `newly_opened` Delta & Emerald Click Ripple:** `browser_click` dispatches native `Input.dispatchMouseEvent` via `@id`, CSS selector, visible `text` (1-trip click!), or `(x, y)` coordinates, and automatically returns newly appeared modals/menus/inputs in the same response!
  - **NEW Tool #18 `browser_input` + Token-Light JPEG Screenshots + DOM-Quiet Settle:** Native CDP keyboard shortcuts (`Escape`, `Control+a`, `Enter`, `PageDown`) + smooth scroll, 7× smaller `JPEG (q=75)` default for MCP `browser_screenshot` (with `full_page: true` up to `16,000px`), and `MutationObserver` DOM-quiet settle in `browser_navigate`.
- **📸 Full-Page Scrolling Screenshot & Mini Annotation Studio (`📷` / `Alt+S`):**
  - Click the Smart Camera button for 3 modes: **Smart Snip (Visible)**, **📜 Full-Page Long Screenshot (up to `16,000px` via native CDP `captureBeyondViewport`)**, or **Quick Copy (`Shift+Click`)**.
  - Built-in zero-dependency annotation toolbar: **✂️ Crop · ✏️ Freehand Pen · ↗️ Arrow · ⬜ Box · 🖍️ Translucent Highlighter · ▓ Redact**, 3 quick colors, **`Ctrl+Z` Undo (20 steps)**, and smooth Fit-Width vertical scrolling before saving, copying, or sending straight to your AI Agent!
- **⚡ Scoped Turbo Mode & Address Bar Indicator:** Agent `turbo: true` calls now automatically restore your browser's prior Turbo state in `finally` so manual browsing never loses images, plus a 1-click amber `⚡ Turbo (No Images) ✕` pill in the address bar whenever manual Turbo Mode is active.
- **⚡ Ultra-Fast Bidirectional MCP Engine (`19 Native MCP Tools` / `25 REST Endpoints`):**
  - **Single-Round-Trip `browser_navigate`:** Pass `include_markdown: true` and/or `include_dom_map: true` to navigate and read clean LLM-ready Markdown & interactive selectors in **1 single call** (default settle `250 ms`).
  - **`browser_batch` (`~275 ms` Multi-Step Engine):** Execute up to 20 browser steps (`navigate`, `wait_for_selector`, `click`, `type`, `get_markdown`, `get_dom_map`, `extract_selector`, `get_console_logs`, `get_cookies`, `sleep`) locally inside Hamam Browser in **ONE round-trip**.
  - **`browser_read_many` (5-URL Parallel Reader):** Read clean Markdown from up to 5 URLs concurrently with **`0 MB` extra WebView RAM**.
  - **`browser_tabs` + `browser_get_console_logs` + `browser_get_cookies` (`HttpOnly` redacted by default) + `browser_wait_for_selector`:** Full modern debugging & multi-tab control for Antigravity, Claude Code, Codex, Cursor, Windsurf & VS Code.
- **🤖 Bidirectional 6-Provider AI Hub & Visual Snip → Coding Agent Bridge:**
  - Native **Anthropic Claude (Chat + Vision)** plus 1-click DPAPI-encrypted presets for **OpenRouter (200+ Models)**, **Groq (Free 500 tok/s)**, **DeepSeek**, **OpenAI**, **Gemini**, and **Local Ollama**.
  - **Smart Snip (`Alt+S` / `📷`):** Crop any UI bug or product → send directly to **Cheapest Price Agent**, **Explain & Fix Error**, **OCR & Translate**, **Google Lens**, or **`💻 Copy Debug Bundle for Coding Agent`** (saves PNG + URL + live console errors to clipboard ready to paste into your IDE agent!).
- **💛 Fair Forever-Free Core + `Founding Pro (v1.x)`:**
  - **100% Free & Unlimited Forever:** Full desktop browser + all **14 core MCP tools** (`navigate`, `get_markdown`, `get_dom_map`, `extract_selector`, `click`, `type`, `input`, `upload_file`, `screenshot`, `get_json_network`, `pause_for_human`, `save_image`, `wait_for_selector`, `get_user_messages`).
  - **5 Pro Turbo MCP Tools** (`browser_batch`, `browser_read_many`, `browser_tabs`, `browser_get_console_logs`, `browser_get_cookies`): daily free trial forever (resets daily at `00:00 UTC`), or unlock **unlimited Pro Turbo MCP across all `v1.x` updates** with a **$19 one-time `Founding Pro (v1.x)` offline key** (or **$79 Team 5-seat pack** · zero subscriptions · [Compare Tiers & Activate](https://hamam.shiklikofficial.com/pro.html)).
- **🪟 Live 60 FPS Tab Tear-Off & Magnetic Re-Dock (`Same-Process ~35ms`) & WebAuthn/Passkey Support:**
  - Drag any tab horizontally to reorder live with a sleek floating tab pill.
  - Pull any tab **up, down, or outside** to pop it out **immediately while dragging** into a real standalone window sharing the warm in-memory engine (~35ms detach, zero process cold-start lag, ~20 MB RAM saved per extra window).
  - Hover any detached or single-tab window over another Hamam window's **Tab Strip**, **Right Split Pane**, or **Address Bar** for a glowing emerald magnetic drop cue and instant merge — with **zero duplication** and full `session.json` protection.
- **🔑 Seamless OAuth & `window.opener` Popup Sign-In:** Full support for script-driven `about:blank` & `window.opener` authentication popups (Microsoft Store, Google, enterprise portals) with automatic `window.close()` handshake.
- **⚡ Sub-0.2s Instant Launch + Standby Session Shield:** Optional near-instant wake with per-user ACL pipe security and crash-safe scroll & SPA URL session persistence.
- **🎨 7-Color Automatic Tab Lineage & Auto-Hide Vertical Tabs:** Middle-click links open in background child tabs sharing their parent's color family; collapsible & sleepable families; auto-hide vertical tab rail (`46px → 235px`) with real website favicons; smart duplicate-tab cleanup.
- **◫ Auto-Horizontal Split Screen (`Ctrl+Shift+S`):** Automatically flips from Left/Right to Top/Bottom when snapped narrow beside another app, with drag-and-drop URL replacement, 1-click Pane Swap (`⇄`), highlight translate in both panes, and independent active-pane zoom.
- **🌍 100% Free Instant Translation & 10 UI Languages:** Select any text for an instant free translation card (selectable copy, guaranteed Windows clipboard, smart auto-hide, Read Aloud `🔊`, Explain `✨`, Agent `🤖`, Search `🔍`) or translate full pages in-place (`Alt+T`) with a live banner language switcher — **zero API key required**. Supports **10 UI languages** (EN, AR RTL, TR, PT-BR, ES, DE, FR, RU, ZH, HI) with automatic OS locale detection.
- **🌑 Force Dark Web Pages (`Alt+Shift+D`) & Dark Ghost Mode (`Ctrl+Shift+N`):** Intelligent dark mode preserving images/videos and skipping already-dark sites, plus RAM-only Dark Ghost incognito with 1-Click **Burn (`🔥`)** and read-only Bookmarks Bar access.
- **🐧 Native Linux x64 (`0.09 MB`) & 📱 Native Android (`0.16 MB`):** Cross-platform lightweight companions with built-in 450+ Ad Shield, Dark Ghost mode, and localhost REST/MCP API on Linux.
- **🛠️ Bonus Productivity & Offline Suite:** 8-stream Turbo Downloads (`Ctrl+J`), Media Hub + Floating PiP + 300% Audio Booster, Smart Snip & Share (`Ctrl+Shift+X`), Zen Reader (`Ctrl+Shift+R`), Windows Taskbar Jump List, sleek `hamam://about`, and 4 built-in offline games (`hamam://games`).

---

## 🏗 Architecture & Modern Web Standards

**How does Hamam Browser stay `1.25 MB` (portable) while rendering modern web apps?**
Instead of bundling a duplicated 300 MB rendering runtime inside every installer, Hamam Browser pairs a lean native Windows desktop shell (tab engine, live tear-off & magnetic re-dock governor, RAM hibernation, ad shield, translation pipeline, encrypted local vault, AI/MCP automation, and UI) directly with the **modern Windows system web engine** kept security-patched through Windows Update.

- **Full Modern Standards:** HTML5, CSS3 (Flexbox, Grid, Custom Properties), ES2024 JavaScript, Web APIs, OAuth `window.opener` popups, HTTPS/TLS 1.3, Cookies/IndexedDB, hardware-accelerated Audio/Video, Picture-in-Picture (PiP), and WebGL.
- **Auto-Portable Mode:** Place an empty `portable.ini` file (or `Data/` folder) next to `HamamBrowser.exe` to store all profiles, cache, and settings portably in the same folder.

---

## ⚡ Why Power Users, Developers & AI Agents Use Hamam Browser

| Capability | Hamam Browser v1.1.7 |
| :--- | :--- |
| **Package Size** | **1.25 MB** Portable ZIP / **1.37 MB** Windows Setup / **0.09 MB** Linux / **0.16 MB** Android |
| **Live Tab Tear-Off & Re-Dock** | Instant `~35ms` same-process detach at 60 FPS + emerald magnetic merge into Tab Strip, Split Pane, or URL Bar (zero duplication) |
| **450+ Ad & Tracker Shield** | Built-in zero-config network & cosmetic blocker + 1-click per-site whitelist |
| **True Tab Sleep & RAM Guardian** | **667.7 MB** 5-tab active -> **451.8 MB** 5-tab Adaptive Sleep Working Set RAM preserving exact scroll & SPA URLs |
| **100% Free Translation (10 Langs)** | Instant highlight translation card + full-page in-place translate (`Alt+T`) with live language switcher, zero API key |
| **Bidirectional AI Hub (BYOK)** | Manual + AI browsing side-by-side (**Anthropic Claude / OpenRouter / Groq / DeepSeek / OpenAI / Gemini / Local Ollama**) + Photo-to-Form Autofill + Visual Snip Debug Bundle |
| **Built-in MCP Server** | Native `JSON-RPC 2.0` at `POST http://127.0.0.1:9229/mcp` (**19 native tools**: 14 unlimited free core + 5 Pro Turbo w/ 5 free/day) |
| **Local HTTP / JSON REST API** | Built-in `127.0.0.1` API (**25 endpoints**) + automatic `GET /openapi.json` (OpenAPI 3.0.3) |
| **LLM-Ready Markdown & DOM Map** | Converts live rendered pages into clean Markdown & compact `@id` interactive maps (**-97.7% vs raw HTML/DOM**, **~85% vs accessibility snapshots**) |
| **Telegram Remote & Scheduler** | Control your browser from your phone via your own BYOK Telegram bot + schedule recurring tasks locally |
| **Zero-Knowledge AES-256 Sync** | Sync bookmarks & settings through any folder you own with local AES-256 + HMAC-SHA256 encryption — zero cloud servers |
| **Turbo Mode (`--turbo`)** | Skips heavy images, video, fonts & trackers at the network layer for 3×–5× faster JS rendering & lower RAM |
| **Headless & Hybrid Modes** | Run invisibly (`--headless`) or visibly with safe `Human-in-the-Loop` handoff (`browser_pause_for_human`) |
| **Visual Element & JSON Inspector** | 1-click hover-and-pick in **Dev Studio (`Ctrl+Shift+D`)** + clean `JSON / XHR` network viewer |
| **Power-User Workspace** | **7-Color Tab Lineage**, **Pin Tabs**, **Auto-Hide Vertical Tabs**, **Auto-Horizontal Split Screen**, **Force Dark Web Pages**, **Auto Form Draft Shield**, **DPAPI Encrypted Local Vault**, **5-Tool Image Menu**, **Per-Profile Proxy & DoH**, **8-Stream Turbo Downloads**, **Media Hub + PiP + 300% Booster**, and **10 UI Languages** |

---

## 🚀 1-Line Quickstart

### Windows 10 & 11 (1-Click Setup: `1.37 MB`)
```powershell
$p="$env:TEMP\HamamBrowser_Setup.exe"; irm "https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v1.1.7/HamamBrowser_Setup.exe" -OutFile $p; Start-Process $p
```

### Windows 10 & 11 (Portable Dev + MCP + Turbo: `1.25 MB`)
```powershell
irm https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v1.1.7/HamamBrowser_v1.1.7_Windows_x64.zip -OutFile "$env:TEMP\HamamBrowser.zip"; Expand-Archive "$env:TEMP\HamamBrowser.zip" "$env:LOCALAPPDATA\HamamBrowserDev" -Force; & "$env:LOCALAPPDATA\HamamBrowserDev\HamamBrowser.exe" --dev --mcp --turbo
```

### Linux x64 (Debian / Ubuntu `.deb` — `0.09 MB`)
```bash
curl -L -o /tmp/hamam-browser.deb https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.deb && sudo dpkg -i /tmp/hamam-browser.deb
```

### Linux x64 (Portable `.tar.gz` — `0.09 MB`)
```bash
curl -L -o /tmp/hamam-browser.tar.gz https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.tar.gz && tar -xzf /tmp/hamam-browser.tar.gz -C /tmp/hamam-linux && /tmp/hamam-linux/hamam-browser
```

### Test Local REST API & Native MCP Immediately
```powershell
# 1. Check status, RAM & endpoints
curl http://127.0.0.1:9229/api/status

# 2. Navigate with Turbo Mode enabled (skips heavy media/fonts)
curl -X POST http://127.0.0.1:9229/api/navigate -H "Content-Type: application/json" -d "{\"url\":\"https://example.com\",\"turbo\":true,\"waitMs\":1000}"

# 3. Extract clean LLM-ready Markdown (~85% fewer tokens than raw HTML)
curl http://127.0.0.1:9229/api/markdown

# 4. Call Native MCP (Model Context Protocol) tools/list
curl -X POST http://127.0.0.1:9229/mcp -H "Content-Type: application/json" -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/list\"}"
```

### 🤖 1-Click Setup for AI Coding Agents (Antigravity · Claude Code · OpenAI Codex · Cursor · Windsurf · VS Code)

**Save ~85% of your AI browser tokens & ~400 MB of disk space** using our zero-dependency MIT stdio bridge ([`packages/hamam-browser-mcp`](./packages/hamam-browser-mcp)):

- **Claude Code (Anthropic) — 1-Line MCP CLI (Pinned Version):**
  ```bash
  claude mcp add hamam-browser -- npx -y hamam-browser-mcp@1.1.7 --headless --turbo
  ```
  *(Note: without `--profile`, the bridge shares your running Hamam profile over a per-user ACL pipe inside an isolated agent window. For strict session isolation, add `--profile=agent --visible --no-auto-install`.)*
- **Claude Code (Anthropic) — Official Plugin Marketplace (MCP + Agent Skill):**
  ```text
  /plugin marketplace add ecfc2015/hamam-browser-dev-docs
  /plugin install hamam-browser@hamam-browser-dev-docs
  ```
- **OpenAI Codex CLI:**
  ```bash
  codex mcp add hamam-browser -- npx -y hamam-browser-mcp@1.1.7 --headless --turbo
  ```
- **Google Antigravity — Official Plugin Bundle (MCP + `SKILL.md` + Rules):**
  Copy [`plugins/antigravity/hamam-browser/`](./plugins/antigravity/hamam-browser/) into `%USERPROFILE%\.gemini\config\plugins\hamam-browser\` (Windows) or `~/.gemini/config/plugins/hamam-browser/` (Linux).
- **Cursor (1-Click Install):** [Add Hamam Browser MCP to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=hamam-browser&config=eyJjb21tYW5kIjogIm5weCIsICJhcmdzIjogWyIteSIsICJoYW1hbS1icm93c2VyLW1jcCIsICItLWhlYWRsZXNzIiwgIi0tdHVyYm8iXX0=)
- **VS Code (1-Click Install):** [Add Hamam Browser MCP to VS Code](vscode:mcp/install?%7B%22name%22%3A%20%22hamam-browser%22%2C%20%22command%22%3A%20%22npx%22%2C%20%22args%22%3A%20%5B%22-y%22%2C%20%22hamam-browser-mcp%22%2C%20%22--headless%22%2C%20%22--turbo%22%5D%7D)
- **Windsurf / Any Stdio MCP Client (`mcp_config.json`):**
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

### Connect to Streamable HTTP MCP Clients Directly (No Node.js Needed)
Start Hamam Browser with `--mcp` (or click **Start API & MCP** in Dev Studio `Ctrl+Shift+D`), then point any Streamable HTTP MCP client at:
```json
{
  "mcpServers": {
    "hamam-browser": {
      "url": "http://127.0.0.1:9229/mcp"
    }
  }
}
```
*(If launched with `--api-token=SECRET`, include `"headers": { "Authorization": "Bearer SECRET" }`.)*

**19 Built-in MCP Tools:**
- **14 Core Tools (Unlimited Free Forever):** `browser_navigate` (single-round-trip `include_markdown` + `include_dom_map` + `cache_ttl_sec`), `browser_get_markdown`, `browser_get_dom_map`, `browser_extract_selector`, `browser_click`, `browser_type`, `browser_input`, `browser_screenshot`, `browser_get_json_network`, `browser_pause_for_human`, `browser_save_image`, `browser_wait_for_selector`, `browser_upload_file`, `browser_get_user_messages`.
- **5 Pro Turbo Tools (`5` Free/Day · Unlimited w/ Founding Pro `v1.x`):** `browser_batch`, `browser_read_many`, `browser_tabs`, `browser_get_console_logs`, `browser_get_cookies`.

---

## 🛠️ Complete CLI Flags Reference

| Flag | Example | Description |
| :--- | :--- | :--- |
| `--mcp` | `--mcp` | Enables the built-in Local REST API (25 endpoints) & Native MCP server (19 tools) on default port `9229` |
| `--api-port=PORT` | `--api-port=9229` | Starts the loopback-only (`127.0.0.1`) REST API + MCP server on `PORT` (also `--mcp-port=PORT`) |
| `--api-token=SECRET` | `--api-token=mysecret` | Requires `Authorization: Bearer mysecret` or `X-Hamam-Token: mysecret` on all requests |
| `--headless` | `--headless` | Runs cleanly in the background with no visible taskbar window |
| `--turbo` | `--turbo` | Skips images, video, fonts & trackers for ultra-fast JS execution & low RAM (also `--block-media`) |
| `--dev` | `--dev` | Opens the **⚡ Dev & Agent Studio** side panel on startup (`Ctrl+Shift+D`) |
| `--agent-port=PORT` | `--agent-port=9222` | Exposes a standard remote debugging port for external test/automation clients (also `--remote-debugging-port=PORT`) |
| `--profile=NAME` | `--profile=agent1` | Uses an isolated named profile (or pass a full directory path; also `--user-data-dir=PATH`) |
| `--clean` | `--clean` | Launches **Dark Ghost** ephemeral session — wiped automatically on exit (also `--private`) |
| `--new-window` | `--new-window` | Forces a dedicated new browser window without waking an existing standby window |
| `--pos=X,Y` | `--pos=180,100` | Places the new window at exact screen coordinates `(X, Y)` |
| `--lang=CODE` | `--lang=en` | Forces UI language (`en`, `ar`, `tr`, `pt`, `es`, `de`, `fr`, `ru`, `zh`, `hi`) |
| `--no-sleep` | `--no-sleep` | Disables automatic background tab hibernation for this window |
| `--open-ai` | `--open-ai` | Opens the AI Sidekick panel on startup (`--auto-summarize`, `--auto-zen`, `--auto-translate` also supported) |
| `--background-warm` | `--background-warm` | Starts pre-warmed in ultra-light standby when opt-in Instant Launch is enabled |
| `--welcome` | `--welcome` | Opens the Hamam Welcome & Style Center (`hamam://welcome`) |
| `<URL or File>` | `https://example.com` | Opens one or more URLs (`http://`, `https://`, `hamam://games`, `hamam://about`) or local files (`.pdf`, `.html`, `.svg`, images) |

---

## 🔒 Local-Only Security Model (19/19 Live Checks + Prompt-Injection Guard)

- **Off by Default & Loopback Only (`127.0.0.1`):** The REST API and MCP server are **OFF by default** and bind strictly to `127.0.0.1` with strict `Host`/`Origin`/`Sec-Fetch-Site` guards and zero CORS headers — never exposed to LAN or the public internet.
- **Bearer Token Auth & Human-in-the-Loop:** Mandatory constant-time Bearer token authentication on every route (except `/health`) and safe manual handoff (`browser_pause_for_human`) before sign-ins, passwords, CAPTCHAs, or payments.
- **Untrusted-Content Prompt-Injection Guard:** Built-in agent rules isolate untrusted webpage data from instructions, and zero arbitrary JS `eval` tool is exposed on the MCP surface.
- **DPAPI-Encrypted Local Vault & API Keys:** Local credentials and BYOK AI keys are encrypted with Windows DPAPI tied to your current Windows user.
- **Mandatory SHA-256 Update Verification:** Built-in desktop updater verifies cryptographic SHA-256 hashes before executing any update binary.
- **Per-User ACL Instant-Wake Pipe & Zero COM HostObject Exposure:** Named pipes restrict access strictly to the current Windows user SID, web pages never receive host COM objects, and Offline OCR runs 100% locally (`0` cloud bytes).
- **Zero Browsing Telemetry:** No tracking pixels, no analytics pings, no browsing history sent anywhere.

---

## 🔐 Official SHA-256 Checksums

| File | Version | Size | SHA-256 |
| :--- | :--- | :--- | :--- |
| `HamamBrowser_v1.1.9_Setup.exe` / `HamamBrowser_Setup.exe` | **v1.1.9** | `1.37 MB` (`1,437,696` B) | `7407A134124B7CADB02A098194C58D118C3B970BD9A6FAB5A7A5B2D6C456E6BD` |
| `HamamBrowser_v1.1.9_Windows_x64.zip` | **v1.1.9** | `1.25 MB` (`1,314,176` B) | `0E7B089770D031A6E684243E8253B36E07EA7FCBA85FAA7E5A5A13A225DB5D50` |
| `HamamBrowser_v1.1.9_x64_StoreReady.msix` | **v1.1.9** | `1.75 MB` (`1,834,560` B) | `648E44EB091386A4533E77B0F2981BEC159369F40000958903934E97227A9657` |
| `HamamBrowser_v0.8.0_Linux_x64.deb` | **v0.8.0** | `0.09 MB` (`95,188` B) | `9E392D3DEEF7665EC9BD9D5D83F5694DDD4517E839D2D9944BE3AE1590FD50CA` |
| `HamamBrowser_v0.8.0_Linux_x64.tar.gz` | **v0.8.0** | `0.09 MB` (`98,660` B) | `E95C7830D830669A10AFB1C6708F791474444CCC33D0E638412F22F98ADDCF49` |
| `HamamBrowser_v0.8.0_Android.apk` | **v0.8.0** | `0.16 MB` (`164,654` B) | `F6B15FD6411A2AB74C1DCF5B4922A6F239E215EFFA478CB7F1B97EA40C65ABA1` |

---

## 📚 Guides & Examples

- Security Architecture & Verification: [`SECURITY.md`](./SECURITY.md)
- Full REST API (25 Endpoints) & Native MCP (19 Tools) Reference: [`API_AND_MCP.md`](./API_AND_MCP.md)
- Zero-dependency Python 3 Client: [`examples/python_quickstart.py`](./examples/python_quickstart.py)
- Zero-dependency Node.js Client: [`examples/node_quickstart.mjs`](./examples/node_quickstart.mjs)
- PowerShell Client & Examples Guide: [`examples/`](./examples/)
