# 🕊️ Hamam Browser v0.7.0 — Developer & AI Agent Documentation

**Hamam Browser** is an ultra-lightweight (**under 1 MB** — **0.83 MB** 1-click installer / **0.71 MB** portable ZIP) Windows 10 & 11 desktop browser featuring a built-in **Local REST API (15 endpoints)**, **Native MCP (`Model Context Protocol`) Server (10 tools)**, **Standard CDP Port**, **Turbo Media-Free Mode**, **Visual Element Inspector**, **Smart JSON Network Inspector**, **Scheduled Agent Tasks**, **BYOK Telegram Remote Control**, and **Zero-Knowledge AES-256 Encrypted Folder Sync** — all inside a single standalone desktop package with zero external dependencies and zero telemetry.

> **Official Website & Free Download:** https://hamam.shiklikofficial.com/
> **Community & Release Notes:** https://www.reddit.com/r/HamamBrowser/
> **License:** Proprietary Freeware (`© 2026 Mahmud Hamam / Hamam Tech` — 100% free personal & commercial use, zero ads, zero telemetry).
> *This repository contains public CLI, REST API, and MCP documentation and client examples. The browser binary itself is proprietary freeware.*

---

## ✨ What's New in v0.7.0
- **🖼️ Autonomous AI Image Saver (`save_image` + MCP Tool #10):** Tell Hamam Autopilot to find and save high-resolution photos automatically (includes a 1-click *Find & Save Photo* preset), plus new `POST /api/save-image` and native MCP tool `browser_save_image` (now **10 native MCP tools** & **15 REST endpoints**).
- **⏰ Scheduled Agent Tasks:** Automate daily (`HH:mm`) or repeating-interval browser routines with 1-click *Run Now* and optional Telegram delivery.
- **📱 BYOK Telegram Remote Control (Zero Servers):** Control Hamam Browser from your phone using your own private Telegram Bot (`/status`, `/shot`, `/stop`, `/resume`, or any natural-language task). Token encrypted locally via Windows DPAPI, locked strictly to your Chat ID, with automatic **Human-in-the-Loop** safety pauses before passwords, security checks, or payments.
- **☁️ Zero-Knowledge AES-256 Encrypted Folder Sync:** Sync Bookmarks, Pinned Tabs, Quick Notes, Scheduled Tasks & per-site Zoom across PCs using any cloud-synced folder or USB drive (`PBKDF2-SHA256` + `AES-256-CBC` + `HMAC-SHA256`). Zero accounts, zero servers, zero telemetry.

---

## ⚡ Why Developers & AI Agents Use Hamam Browser

| Capability | Hamam Browser v0.7.0 |
| :--- | :--- |
| **Package Size** | **Under 1 MB** (**0.83 MB** 1-click installer / **0.71 MB** portable ZIP) |
| **Built-in MCP Server** | Native `JSON-RPC 2.0` at `POST http://127.0.0.1:9229/mcp` (**10 standard tools**, including `browser_save_image`) |
| **Local HTTP / JSON REST API** | Built-in `127.0.0.1` API (**15 endpoints**, including `POST /api/save-image`) + automatic `GET /openapi.json` (OpenAPI 3.0.3) |
| **LLM-Ready Markdown & DOM Map** | Converts live rendered pages into clean Markdown & numbered interactive maps (~85% fewer tokens) |
| **Turbo Mode (`--turbo`)** | Skips heavy images, video, fonts & trackers at the network layer for 3×–5× faster JS rendering & lower RAM |
| **Headless & Hybrid Modes** | Run invisibly (`--headless`) or visibly with safe `Human-in-the-Loop` handoff (`pause_for_human`) |
| **Scheduled Tasks & Telegram Remote** | Daily/interval AI browser routines + zero-server BYOK Telegram remote control (`/status`, `/shot`, `/stop`, `/resume`) |
| **Zero-Knowledge Folder Sync** | `AES-256-CBC` + `HMAC-SHA256` + `PBKDF2-SHA256` encrypted sync across any cloud folder or USB drive |
| **Visual Element Inspector** | 1-click hover-and-pick in **Dev Studio (`Ctrl+Shift+D`)** → CSS Selector, XPath, Python & cURL snippets |
| **Smart JSON Network Inspector** | Automatically filters & previews clean `JSON / XHR` network responses with zero asset noise |
| **Standard CDP Port** | Pass `--agent-port=9222` to expose a standard DevTools Protocol debugging port |
| **Isolated Multi-Profiles** | Run parallel isolated sessions via `--profile=agent1`, `--profile=agent2`, or `--clean` |
| **Per-Profile Proxy & Private DNS** | Built-in `HTTP / HTTPS / SOCKS5` per-profile proxy & optional encrypted `DNS-over-HTTPS (DoH)` |
| **Power-User Workspace** | **Pin Tabs**, **Auto Form Draft Shield**, **Windows DPAPI Encrypted Vault** (Passwords/Addresses/Cards), **Smart 5-Tool Image Menu** (WebP→PNG/JPG, Copy, 400% Zoom, Visual Search, Translate), Dynamic Split Screen (Drag & Drop + Swap), Vertical Tabs + 50-Tab Search, Persistent Smart Zoom, Recently Closed Tabs (`Ctrl+Shift+T`), and flexible Direct/Turbo Downloads |

---

## 🚀 1-Line PowerShell Install & Quickstart (Windows 10 & 11)

Install **Hamam Browser v0.7.0** (`0.83 MB` silent setup) in **one single PowerShell command**:

```powershell
$p="$env:TEMP\HamamBrowser_Setup.exe"; irm "https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.7.0/HamamBrowser_Setup.exe" -OutFile $p; Start-Process $p
```

Or download (`0.71 MB` Portable ZIP), extract, and launch **Hamam Browser v0.7.0** with **Dev Studio + Native MCP + Turbo Mode** in one command:

```powershell
irm https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.7.0/HamamBrowser_v0.7.0_Windows_x64.zip -OutFile "$env:TEMP\HamamBrowser.zip"; Expand-Archive "$env:TEMP\HamamBrowser.zip" "$env:LOCALAPPDATA\HamamBrowserDev" -Force; & "$env:LOCALAPPDATA\HamamBrowserDev\HamamBrowser.exe" --dev --mcp --turbo
```

Or launch completely **Headless** (`--headless`) for AI agents & automation:

```powershell
HamamBrowser.exe --headless --turbo --mcp --api-port=9229 --profile=agent1
```

Test immediately from PowerShell or cURL:

```powershell
# 1. Check status, RAM & endpoints
curl http://127.0.0.1:9229/api/status

# 2. Navigate with Turbo Mode enabled (skips heavy media/fonts)
curl -X POST http://127.0.0.1:9229/api/navigate -H "Content-Type: application/json" -d "{\"url\":\"https://example.com\",\"turbo\":true,\"waitMs\":1000}"

# 3. Extract clean LLM-ready Markdown (~85% fewer tokens than raw HTML)
curl http://127.0.0.1:9229/api/markdown

# 4. Call Native MCP (Model Context Protocol) tools/list (10 tools)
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
| `--agent-port=PORT` | `--agent-port=9222` | Exposes a standard DevTools Protocol (CDP) port for external test/automation clients |
| `--profile=NAME` | `--profile=agent1` | Uses an isolated profile directory (`%LocalAppData%\HamamBrowser\Profiles\agent1`) |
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
