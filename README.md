# 🕊 Hamam Browser v0.9.5 — Official Docs & Downloads (Windows · Linux · Android)

**Hamam Browser** is an ultra-lightweight (**~1.16 MB combined across 3 operating systems** — **0.91 MB** Windows installer / **0.80 MB** Portable ZIP / **0.09 MB** Linux x64 / **0.16 MB** Android APK) cross-platform browser engineered for maximum speed, low RAM usage, smart multi-tab productivity, privacy, free 10-language translation, and AI-agent automation — with **zero browsing telemetry** and **zero account required**.

- **Official Microsoft Store (5.0/5):** https://apps.microsoft.com/detail/9MSX4TQ9LW9W
- **Official Website & Live Stats:** https://hamam.shiklikofficial.com/
- **Latest Release (`v0.9.5`):** https://github.com/ecfc2015/hamam-browser-dev-docs/releases/tag/v0.9.5
- **60s Live Demo Video (YouTube):** https://youtu.be/H8iFe6j44QI
- **itch.io Page:** https://hamamstudios.itch.io/hamam-browser
- **Community (`r/HamamBrowser`):** https://www.reddit.com/r/HamamBrowser/
- **Global Adoption:** Downloaded & tested across **53+ countries** (**624+ visitors**, **446+ downloads**, **106+ installs**)

---

## ⚡ Top Power Features (v0.9.5)
- **Live 60 FPS Tab Tear-Off & Magnetic Re-Dock (Same-Process ~35ms):** Drag any tab horizontally to reorder live, pull it up/down/outside to pop out into a standalone window immediately while dragging (~35ms, ~20 MB RAM saved per window), and drag any detached window over another window's Tab Strip, Right Split Pane, or Address Bar for emerald magnetic re-docking with zero duplication and full `session.json` protection.
- **Full OAuth Popup Sign-In:** Seamless support for script-driven `about:blank` & `window.opener` OAuth sign-in popups (Microsoft Store, Google, enterprise portals) with automatic `window.close()` handshake.
- **0.91 MB Installer & -60% Tab RAM:** Opt-in **Sub-0.2s Instant Launch** with Standby Session Shield, **True Tab Hibernation** preserving exact scroll & SPA URLs, and live **RAM Guardian**.
- **Smart Tabs & Auto-Horizontal Split Screen:** **7-Color Automatic Tab Lineage** & collapsible sleeping families, **Auto-Hide Vertical Tabs** with real website favicons, smart duplicate-tab cleanup, and **Auto-Horizontal (Top/Bottom) Split Screen (`Ctrl+Shift+S`)** when snapped narrow beside another app (with full drag-and-drop URL replacement, pane swap `⇄`, & active-pane zoom).
- **100% Free Instant Translation (10 Languages):** Instant free highlight translation card (selectable copy, guaranteed Windows clipboard copy, smart auto-hide, Read Aloud / Explain / Agent / Search) + full-page in-place translation (`Alt+T`) with a live language switcher banner across **EN, AR (RTL), TR, PT-BR, ES, DE, FR, RU, ZH, HI** — zero API key required.
- **Privacy, Security & Force Dark:** **450+ Network & Cosmetic Ad/Tracker Shield**, **Dark Ghost Incognito (`Ctrl+Shift+N`)** with 1-Click Burn & read-only Bookmarks Bar, **Force Dark Web Pages (`Alt+Shift+D`)**, DPAPI-encrypted local vault, Private DNS (DoH), Windows Taskbar **Jump List**, and **Zero Telemetry**.
- **Hybrid BYOK AI & Native MCP Server:** Bring your own free Gemini, OpenAI, or local Ollama key for Autonomous AI Autopilot, **Telegram Remote Control**, **Scheduled Tasks**, **Zero-Knowledge AES-256 Folder Sync**, **Localhost Native MCP Server (10 tools)**, and **OpenAPI 3.0.3 REST API (15 endpoints)** (`API_AND_MCP.md`).
- **Bonus Tools:** 8-stream Turbo Downloads (`Ctrl+J`), Media Hub + Floating PiP + 300% Audio Booster, Smart Snip & Share (`Ctrl+Shift+X`), Zen Reader (`Ctrl+Shift+R`), sleek `hamam://about`, and **4 built-in offline games (`hamam://games`)**.

---

## 🏗 Architecture & Web Standards
Instead of bundling a duplicated 300 MB rendering stack, Hamam Browser pairs a compact native Windows desktop shell with the **modern Windows system web engine** kept patched via Windows Update — supporting **HTML5, CSS3, modern JavaScript, Web APIs, HTTPS/TLS 1.3, Cookies, Audio/Video, and WebGL** in just **0.91 MB**.

---

## 📥 Quick Install (Windows PowerShell — 1 Line)
```powershell
$p="$env:TEMP\HamamBrowser_Setup.exe"; irm "https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v0.9.5/HamamBrowser_Setup.exe" -OutFile $p; Start-Process $p
```

---

## 🔐 SHA-256 Checksums
| File | Size | SHA-256 |
|---|---|---|
| `HamamBrowser_Setup.exe` (Windows v0.9.5) | `0.91 MB` (`957,440` B) | `4391AE59F6A8610618072516BBF3FB7B024B4FE3EFBB52A26A25E97560F1ED6B` |
| `HamamBrowser_v0.9.5_Windows_x64.zip` (Portable v0.9.5) | `0.80 MB` (`834,206` B) | `3C517E55D11D443CF45B10984E0FCE3394991D1124C2BBC3B7CA14515D5C4146` |
| `HamamBrowser_v0.8.0_Linux_x64.deb` | `0.09 MB` (`95,188` B) | `9E392D3DEEF7665EC9BD9D5D83F5694DDD4517E839D2D9944BE3AE1590FD50CA` |
| `HamamBrowser_v0.8.0_Linux_x64.tar.gz` | `0.09 MB` (`98,660` B) | `E95C7830D830669A10AFB1C6708F791474444CCC33D0E638412F22F98ADDCF49` |
| `HamamBrowser_v0.8.0_Android.apk` | `0.16 MB` (`164,654` B) | `F6B15FD6411A2AB74C1DCF5B4922A6F239E215EFFA478CB7F1B97EA40C65ABA1` |

---

© 2026 **Mahmud Hamam / Hamam Tech** — Proprietary Freeware. All Rights Reserved.
