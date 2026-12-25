# 🕊️ Hamam Browser v0.9.6 — Official Docs & Downloads (Windows · Linux · Android)

**Hamam Browser** is an ultra-lightweight (**~1.16 MB combined across 3 operating systems** — **0.93 MB** Windows Setup / **0.81 MB** Windows Portable ZIP / **0.09 MB** Linux x64 / **0.16 MB** Android APK) cross-platform browser rated **5.0/5 on Microsoft Store**. Built for maximum speed, low RAM (**-60% 10-tab Private RAM**), fluid multi-window tab workflows (**Live 60 FPS Tab Tear-Off & Magnetic Re-Dock**), **100% free 10-language instant translation**, **450+ Ad & Tracker Shield**, **Hybrid BYOK AI Autopilot**, **Local REST API (18 endpoints)**, **Native MCP (`Model Context Protocol`) Server (13 tools)**, **Dark Ghost Ephemeral Mode with 1-Click Burn**, **BYOK Telegram Remote Control**, **Scheduled Tasks**, and **Zero-Knowledge AES-256 Encrypted Folder Sync** — with **zero browsing telemetry** and zero account required.

> **🪟 Official Microsoft Store (Windows 10 & 11 — 5.0/5 Rating):** https://apps.microsoft.com/detail/9MSX4TQ9LW9W  
> **🌐 Official Website & All Downloads:** https://hamam.shiklikofficial.com/  
> **🤖 AI / LLM Technical Context:** [`llms.txt`](https://hamam.shiklikofficial.com/llms.txt) · [`llms-full.txt`](https://hamam.shiklikofficial.com/llms-full.txt)  
> **🎬 Live Demo Video (YouTube):** https://youtu.be/H8iFe6j44QI  
> **🚀 Product Hunt Launch Page:** https://www.producthunt.com/products/hamam-browser?launch=hamam-browser  
> **💛 itch.io Page & Devlogs:** https://hamamstudios.itch.io/hamam-browser  
> **🔌 MCP Servers Directory:** https://mcpservers.org/servers/ecfc2015/hamam-browser-dev-docs  
> **💬 Community & Release Notes:** https://www.reddit.com/r/HamamBrowser/  
> **📄 License:** Proprietary Freeware (`© 2026 Mahmud Hamam / Hamam Tech` — 100% free personal & commercial use, zero ads, zero tracking).  
> *This repository hosts public CLI, REST API, MCP documentation, client examples, and official release binaries. The browser source code itself is proprietary freeware.*

---

## 📦 All 3 Operating Systems in ~1.16 MB Total

| Platform | Version | Package | Size | Direct Download / Store |
| :--- | :--- | :--- | :--- | :--- |
| **Windows 10 & 11 (Store)** | **v0.9.6** | Official Microsoft Store Package (`MSIX`) | **1.28 MB** | [Get it on Microsoft Store](https://apps.microsoft.com/detail/9MSX4TQ9LW9W) |
| **Windows 10 & 11 (Setup)** | **v0.9.6** | 1-Click Standalone Installer (`EXE`) | **0.93 MB** | [HamamBrowser_Setup.exe](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.9.6/HamamBrowser_Setup.exe) |
| **Windows 10 & 11 (Portable)** | **v0.9.6** | Zero-Install Portable Archive (`ZIP`) | **0.81 MB** | [HamamBrowser_v0.9.6_Windows_x64.zip](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.9.6/HamamBrowser_v0.9.6_Windows_x64.zip) |
| **Linux x64 (Debian / Ubuntu)** | **v0.8.0** | Native `.deb` & Portable `.tar.gz` | **0.09 MB** | [Linux .deb](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.deb) · [Linux .tar.gz](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.tar.gz) |
| **Android 7.0+** | **v0.8.0** | Native Signed Package (`APK`) | **0.16 MB** | [HamamBrowser_v0.8.0_Android.apk](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Android.apk) |

---

## ✨ What's New in v0.9.6 (and Recent Milestones)

- **🪟 Live 60 FPS Tab Tear-Off & Magnetic Re-Dock (`Same-Process ~35ms`):**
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

**How does Hamam Browser stay `0.93 MB` while rendering modern web apps?**
Instead of bundling a duplicated 300 MB rendering runtime inside every installer, Hamam Browser pairs a lean native Windows desktop shell (tab engine, live tear-off & magnetic re-dock governor, RAM hibernation, ad shield, translation pipeline, encrypted local vault, AI/MCP automation, and UI) directly with the **modern Windows system web engine** kept security-patched through Windows Update.

- **Full Modern Standards:** HTML5, CSS3 (Flexbox, Grid, Custom Properties), ES2024 JavaScript, Web APIs, OAuth `window.opener` popups, HTTPS/TLS 1.3, Cookies/IndexedDB, hardware-accelerated Audio/Video, Picture-in-Picture (PiP), and WebGL.
- **Auto-Portable Mode:** Place an empty `portable.ini` file (or `Data/` folder) next to `HamamBrowser.exe` to store all profiles, cache, and settings portably in the same folder.

---

## ⚡ Why Power Users, Developers & AI Agents Use Hamam Browser

| Capability | Hamam Browser v0.9.6 |
| :--- | :--- |
| **Package Size** | **0.93 MB** Windows Setup / **0.81 MB** Portable ZIP / **0.09 MB** Linux / **0.16 MB** Android |
| **Live Tab Tear-Off & Re-Dock** | Instant `~35ms` same-process detach at 60 FPS + emerald magnetic merge into Tab Strip, Split Pane, or URL Bar (zero duplication) |
| **450+ Ad & Tracker Shield** | Built-in zero-config network & cosmetic blocker + 1-click per-site whitelist |
| **True Tab Sleep & RAM Guardian** | Sleeps inactive tabs while preserving exact scroll position & SPA URLs (**-60% 10-tab Private RAM**) |
| **100% Free Translation (10 Langs)** | Instant highlight translation card + full-page in-place translate (`Alt+T`) with live language switcher — zero API key |
| **Hybrid AI Autopilot (BYOK)** | Manual + AI browsing side-by-side (Gemini / OpenAI / Local Ollama) with safe automatic pause before passwords & payments |
| **Built-in MCP Server** | Native `JSON-RPC 2.0` at `POST http://127.0.0.1:9229/mcp` (**10 standard tools**) |
| **Local HTTP / JSON REST API** | Built-in `127.0.0.1` API (**18 endpoints**) + automatic `GET /openapi.json` (OpenAPI 3.0.3) |
| **LLM-Ready Markdown & DOM Map** | Converts live rendered pages into clean Markdown & numbered interactive maps (~85% fewer tokens) |
| **Telegram Remote & Scheduler** | Control your browser from your phone via your own BYOK Telegram bot + schedule recurring tasks locally |
| **Zero-Knowledge AES-256 Sync** | Sync bookmarks & settings through any folder you own with local AES-256 + HMAC-SHA256 encryption — zero cloud servers |
| **Turbo Mode (`--turbo`)** | Skips heavy images, video, fonts & trackers at the network layer for 3×–5× faster JS rendering & lower RAM |
| **Headless & Hybrid Modes** | Run invisibly (`--headless`) or visibly with safe `Human-in-the-Loop` handoff (`browser_pause_for_human`) |
| **Visual Element & JSON Inspector** | 1-click hover-and-pick in **Dev Studio (`Ctrl+Shift+D`)** + clean `JSON / XHR` network viewer |
| **Power-User Workspace** | **7-Color Tab Lineage**, **Pin Tabs**, **Auto-Hide Vertical Tabs**, **Auto-Horizontal Split Screen**, **Force Dark Web Pages**, **Auto Form Draft Shield**, **DPAPI Encrypted Local Vault**, **5-Tool Image Menu**, **Per-Profile Proxy & DoH**, **8-Stream Turbo Downloads**, **Media Hub + PiP + 300% Booster**, and **10 UI Languages** |

---

## 🚀 1-Line Quickstart

### Windows 10 & 11 (1-Click Setup — `0.93 MB`)
```powershell
$p="$env:TEMP\HamamBrowser_Setup.exe"; irm "https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.9.6/HamamBrowser_Setup.exe" -OutFile $p; Start-Process $p
```

### Windows 10 & 11 (Portable Dev + MCP + Turbo — `0.81 MB`)
```powershell
irm https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.9.6/HamamBrowser_v0.9.6_Windows_x64.zip -OutFile "$env:TEMP\HamamBrowser.zip"; Expand-Archive "$env:TEMP\HamamBrowser.zip" "$env:LOCALAPPDATA\HamamBrowserDev" -Force; & "$env:LOCALAPPDATA\HamamBrowserDev\HamamBrowser.exe" --dev --mcp --turbo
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

- **Claude Code (Anthropic) — 1-Line MCP CLI:**
  ```bash
  claude mcp add hamam-browser -- npx -y hamam-browser-mcp --headless --turbo
  ```
- **Claude Code (Anthropic) — Official Plugin Marketplace (MCP + Agent Skill):**
  ```text
  /plugin marketplace add ecfc2015/hamam-browser-dev-docs
  /plugin install hamam-browser@hamam-browser-dev-docs
  ```
- **OpenAI Codex CLI:**
  ```bash
  codex mcp add hamam-browser -- npx -y hamam-browser-mcp --headless --turbo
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

**10 Built-in MCP Tools:** `browser_navigate`, `browser_get_markdown`, `browser_get_dom_map`, `browser_extract_selector`, `browser_click`, `browser_type`, `browser_screenshot`, `browser_get_json_network`, `browser_pause_for_human`, `browser_save_image`.

---

## 🛠️ Complete CLI Flags Reference

| Flag | Example | Description |
| :--- | :--- | :--- |
| `--mcp` | `--mcp` | Enables the built-in Local REST API (18 endpoints) & Native MCP server (13 tools) on default port `9229` |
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

## 🔒 Local-Only Security Model (6-Layer Hardening)

- **Off by Default & Loopback Only (`127.0.0.1`):** The REST API and MCP server are **OFF by default** and bind strictly to `127.0.0.1` — never exposed to LAN or the public internet.
- **Bearer Token Auth & Human-in-the-Loop:** Supports optional `--api-token=...` authentication and safe manual handoff (`browser_pause_for_human`) before sign-ins, passwords, or payments.
- **DPAPI-Encrypted Local Vault & API Keys:** Local credentials and BYOK AI keys are encrypted with Windows DPAPI tied to your current Windows user.
- **Mandatory SHA-256 Update Verification:** Built-in desktop updater verifies cryptographic SHA-256 hashes before executing any update binary.
- **Per-User ACL Instant-Wake Pipe & Zero COM HostObject Exposure:** Named pipes restrict access strictly to the current Windows user SID, and web pages never receive host COM objects.
- **Zero Browsing Telemetry:** No tracking pixels, no analytics pings, no browsing history sent anywhere.

---

## 🔐 Official SHA-256 Checksums

| File | Version | Size | SHA-256 |
| :--- | :--- | :--- | :--- |
| `HamamBrowser_Setup.exe` | **v0.9.6** | `0.93 MB` (`957,440` B) | `1B2A96AE27700A054F67E94F265FCD07D94A2E4024AF13AC78B8A2494638867A` |
| `HamamBrowser_v0.9.6_Windows_x64.zip` | **v0.9.6** | `0.81 MB` (`834,206` B) | `3973478F758FEF2CD36F874A724176338A9F4EB36BF708CC59D596482D48A41D` |
| `HamamBrowser_v0.8.0_Linux_x64.deb` | **v0.8.0** | `0.09 MB` (`95,188` B) | `9E392D3DEEF7665EC9BD9D5D83F5694DDD4517E839D2D9944BE3AE1590FD50CA` |
| `HamamBrowser_v0.8.0_Linux_x64.tar.gz` | **v0.8.0** | `0.09 MB` (`98,660` B) | `E95C7830D830669A10AFB1C6708F791474444CCC33D0E638412F22F98ADDCF49` |
| `HamamBrowser_v0.8.0_Android.apk` | **v0.8.0** | `0.16 MB` (`164,654` B) | `F6B15FD6411A2AB74C1DCF5B4922A6F239E215EFFA478CB7F1B97EA40C65ABA1` |

---

## 📚 Guides & Examples

- Full REST API (15 Endpoints) & Native MCP (10 Tools) Reference: [`API_AND_MCP.md`](./API_AND_MCP.md)
- Zero-dependency Python 3 Client: [`examples/python_quickstart.py`](./examples/python_quickstart.py)
- Zero-dependency Node.js Client: [`examples/node_quickstart.mjs`](./examples/node_quickstart.mjs)
- PowerShell Client & Examples Guide: [`examples/`](./examples/)
