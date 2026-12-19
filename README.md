# 🕊️ Hamam Browser v0.8.1 — Official Docs & Downloads (Windows · Linux · Android)

**Hamam Browser** is an ultra-lightweight (**1.10 MB combined across 3 operating systems** — **0.85 MB** Windows Setup / **0.76 MB** Portable ZIP / **0.09 MB** Linux x64 / **0.16 MB** Android APK) cross-platform browser featuring a built-in **450+ Ad & Tracker Shield**, **Hybrid AI Autopilot**, **Local REST API (15 endpoints)**, **Native MCP (`Model Context Protocol`) Server (10 tools)**, **Auto Tab Sleep & RAM Guardian**, **Dark Ghost Ephemeral Mode with 1-Click Burn**, **BYOK Telegram Remote Control**, **Scheduled Daily Tasks**, and **Zero-Knowledge AES-256 Encrypted Folder Sync** — with zero telemetry and zero account required.

> **🪟 Official Microsoft Store (Windows 10 & 11):** https://apps.microsoft.com/detail/9MSX4TQ9LW9W  
> **🌐 Official Website & All Downloads:** https://hamam.shiklikofficial.com/  
> **🎬 60s Live Demo Video (YouTube):** https://youtu.be/H8iFe6j44QI  
> **🚀 Product Hunt Launch Page:** https://www.producthunt.com/products/hamam-browser?launch=hamam-browser  
> **💬 Community & Release Notes:** https://www.reddit.com/r/HamamBrowser/  
> **📄 License:** Proprietary Freeware (`© 2026 Mahmud Hamam / Hamam Tech` — 100% free personal & commercial use, zero ads, zero tracking).  
> *This repository hosts public CLI, REST API, MCP documentation, client examples, and official release binaries. The browser source code itself is proprietary freeware.*

---

## 📦 All 3 Operating Systems in 1.10 MB Total

| Platform | Version | Package | Size | Direct Download / Store |
| :--- | :--- | :--- | :--- | :--- |
| **Windows 10 & 11 (Store)** | **v0.8.1** | Official Microsoft Store Package | **1.24 MB** | [Get it on Microsoft Store](https://apps.microsoft.com/detail/9MSX4TQ9LW9W) |
| **Windows 10 & 11 (Setup)** | **v0.8.1** | 1-Click Standalone Installer (`EXE`) | **0.85 MB** | [HamamBrowser_Setup.exe](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_Setup.exe) |
| **Windows 10 & 11 (Portable)** | **v0.8.1** | Zero-Install Portable Archive (`ZIP`) | **0.76 MB** | [HamamBrowser_v0.8.1_Windows_x64.zip](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.1_Windows_x64.zip) |
| **Linux x64 (Debian / Ubuntu)** | **v0.8.0** | Native `.deb` & Portable `.tar.gz` | **0.09 MB** | [Linux .deb](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.deb) · [Linux .tar.gz](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.tar.gz) |
| **Android 7.0+** | **v0.8.0** | Native Signed Package (`APK`) | **0.16 MB** | [HamamBrowser_v0.8.0_Android.apk](https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Android.apk) |

---

## ✨ What's New in v0.8.1

- **🪟 Official Microsoft Store Release (`v0.8.1`):** Isolated Store profile architecture with automatic session recovery and seamless side-by-side operation alongside desktop/portable installs.
- **🔄 Privacy-First 1-Click Updater:** Optional toggleable version check with mandatory `SHA-256` cryptographic verification before launching updates (skipped automatically on Store builds).
- **🐧 Native Linux x64 Edition (`0.09 MB`):** Native Linux build with 450+ Ad & Tracker Shield, Dark Ghost RAM-only mode with instant Burn, and built-in localhost REST/MCP API.
- **📱 Native Android Edition (`0.16 MB`):** Ultra-fast mobile browser with built-in ad/tracker shield and Dark Ghost mode.
- **👻 Dark Ghost Mode + Instant Burn (`🔥`):** RAM-only private browsing with zero disk persistence and 1-click full session destruction.
- **🕊️ Offline Mini-Game (`hamam://game`):** Built-in *Pigeon Express* offline arcade game.

---

## ⚡ Why Power Users, Developers & AI Agents Use Hamam Browser

| Capability | Hamam Browser v0.8.1 |
| :--- | :--- |
| **Package Size** | **0.85 MB** Windows Setup / **0.76 MB** Portable ZIP / **0.09 MB** Linux / **0.16 MB** Android |
| **450+ Ad & Tracker Shield** | Built-in zero-config network & cosmetic blocker + 1-click toggle |
| **Auto Tab Sleep & RAM Guardian** | Automatically sleeps inactive tabs to keep multi-tab RAM dramatically lower |
| **Hybrid AI Autopilot (BYOK)** | Manual + AI browsing side-by-side with safe automatic pause before passwords & payments |
| **Built-in MCP Server** | Native `JSON-RPC 2.0` at `POST http://127.0.0.1:9229/mcp` (**10 standard tools**) |
| **Local HTTP / JSON REST API** | Built-in `127.0.0.1` API (**15 endpoints**) + automatic `GET /openapi.json` (OpenAPI 3.0.3) |
| **LLM-Ready Markdown & DOM Map** | Converts live rendered pages into clean Markdown & numbered interactive maps (~85% fewer tokens) |
| **Telegram Remote & Scheduler** | Control your browser from your phone via your own Telegram bot + schedule recurring tasks locally |
| **Zero-Knowledge AES-256 Sync** | Sync bookmarks & settings through any folder you own with local AES-256 encryption — zero cloud servers |
| **Turbo Mode (`--turbo`)** | Skips heavy images, video, fonts & trackers at the network layer for 3×–5× faster JS rendering & lower RAM |
| **Headless & Hybrid Modes** | Run invisibly (`--headless`) or visibly with safe `Human-in-the-Loop` handoff (`pause_for_human`) |
| **Visual Element & JSON Inspector** | 1-click hover-and-pick in **Dev Studio (`Ctrl+Shift+D`)** + clean `JSON / XHR` network viewer |
| **Power-User Workspace** | **Pin Tabs**, **Auto Form Draft Shield**, **Encrypted Local Vault** (Passwords/Addresses/Cards), **5-Tool Image Menu** (WebP→PNG/JPG, Copy, 400% Zoom, Visual Search, Translate), **Split Screen**, **Vertical Tabs**, **Full-Page Translate**, and **EN / AR / TR** UI |

---

## 🚀 1-Line Quickstart

### Windows 10 & 11 (1-Click Setup — `0.85 MB`)
```powershell
$p="$env:TEMP\HamamBrowser_Setup.exe"; irm "https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_Setup.exe" -OutFile $p; Start-Process $p
```

### Windows 10 & 11 (Portable Dev + MCP + Turbo — `0.76 MB`)
```powershell
irm https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.1_Windows_x64.zip -OutFile "$env:TEMP\HamamBrowser.zip"; Expand-Archive "$env:TEMP\HamamBrowser.zip" "$env:LOCALAPPDATA\HamamBrowserDev" -Force; & "$env:LOCALAPPDATA\HamamBrowserDev\HamamBrowser.exe" --dev --mcp --turbo
```

### Linux x64 (Debian / Ubuntu `.deb` — `0.09 MB`)
```bash
curl -L -o /tmp/hamam-browser.deb https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.8.1/HamamBrowser_v0.8.0_Linux_x64.deb && sudo dpkg -i /tmp/hamam-browser.deb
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

---

## 🛠️ CLI Flags Reference

| Flag | Example | Description |
| :--- | :--- | :--- |
| `--mcp` | `--mcp` | Enables the built-in Local REST API & MCP server on default port `9229` |
| `--api-port=PORT` | `--api-port=9229` | Starts the loopback-only (`127.0.0.1`) REST API + MCP server on `PORT` |
| `--api-token=SECRET` | `--api-token=mysecret` | Requires `Authorization: Bearer mysecret` or `X-Hamam-Token: mysecret` on all requests |
| `--headless` | `--headless` | Runs cleanly in the background with no visible taskbar window |
| `--turbo` | `--turbo` | Skips images, video, fonts & trackers for ultra-fast JS execution & low RAM |
| `--agent-port=PORT` | `--agent-port=9222` | Exposes a standard remote debugging port for external test/automation clients |
| `--profile=NAME` | `--profile=agent1` | Uses an isolated profile directory |
| `--clean` | `--clean` | Ephemeral temporary profile wiped automatically on exit |
| `--dev` | `--dev` | Opens the **⚡ Dev & Agent Studio** side panel on startup (`Ctrl+Shift+D`) |
| `--lang=CODE` | `--lang=en` | Forces UI language (`en`, `ar`, or `tr`) |

---

## 🔒 Local-Only Security Model

- The API and MCP server are **OFF by default** and only start when explicitly enabled by the user (via CLI flags or clicking **Start API & MCP** inside Dev Studio).
- It binds **strictly to `127.0.0.1` (loopback only)** — never exposed to your LAN or the public internet.
- Supports optional token authentication (`--api-token=...`).
- Designed for legitimate QA testing, authorized data workflows, and local AI research agents with built-in **`Human-in-the-Loop`** handoff (`pause_for_human`) rather than any security evasion.

---

## 📚 Guides & Examples

- Full REST API & MCP Reference: [`API_AND_MCP.md`](./API_AND_MCP.md)
- Zero-dependency Python 3 Client: [`examples/python_quickstart.py`](./examples/python_quickstart.py)
- Zero-dependency Node.js Client: [`examples/node_quickstart.mjs`](./examples/node_quickstart.mjs)
