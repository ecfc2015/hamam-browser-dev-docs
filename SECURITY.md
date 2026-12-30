# 🔒 Security Architecture & Verification — Hamam Browser v1.1.5

**Hamam Browser** is designed for zero-telemetry daily browsing and safe local AI coding agent automation. While the desktop browser binary is proprietary freeware (`© 2026 Mahmud Hamam / Hamam Tech`), every security boundary and local API guard is documented transparently below and verifiable against our official Microsoft Store package (`9MSX4TQ9LW9W`) and SHA-256 release checksums.

---

## 1. Local API & MCP Security Hardening (19/19 Live Checks + Prompt-Injection Guard)

| Control | Behavior in `v1.1.5` |
| :--- | :--- |
| **Off by Default** | The local REST API & MCP server (`127.0.0.1:9229`) do **not** run during normal manual browsing unless explicitly started with `--mcp`, `--api-port`, or **Dev Studio (`Ctrl+Shift+D`)**. |
| **Loopback-Only Bind** | Binds strictly to `127.0.0.1` — never `0.0.0.0`, LAN, or public network interfaces. |
| **Mandatory Token Auth** | Every endpoint except zero-metadata `GET /health` requires constant-time verification of `Authorization: Bearer <token>` or `X-Hamam-Token: <token>`. |
| **DNS-Rebinding & CSRF Guards** | Enforces strict `Host` header validation (`127.0.0.1` / `localhost`), rejects cross-site `Origin` and `Sec-Fetch-Site` requests, and emits **zero CORS headers** (`Access-Control-Allow-Origin` is never returned). |
| **Zero Arbitrary JS `eval` on MCP** | No arbitrary JavaScript evaluation tool is exposed on `POST /mcp` (`tools/list`). The legacy local REST endpoint `POST /api/eval` is **disabled by default (`403 Forbidden`)** and is strictly local-REST-only if explicitly enabled via `--allow-eval`. |
| **Untrusted-Content Prompt-Injection Guard** | Official `SKILL.md` and `AGENTS.md` rules explicitly separate untrusted webpage data (Markdown, DOM maps, console logs, network JSON) from agent instructions and require `browser_pause_for_human` for credentials, 2FA, CAPTCHAs, and payments. |
| **Strict URL Allowlisting** | Agent navigation allows only `http://`, `https://`, and safe internal `hamam://` pages (`file://`, `javascript:`, `data:` are blocked on `/mcp` and `/api/navigate`). |
| **Sealed 128-Bit WebView2 Bridge** | Internal `postMessage` channels verify a per-session 128-bit cryptographic nonce so untrusted websites cannot spoof internal browser actions. |
| **Redacted `HttpOnly` Cookies** | `browser_get_cookies` redacts `HttpOnly` cookie values by default. |
| **Safe Downloads & MOTW** | Download filenames are sanitized against path traversal (`../`) and Unicode RLO (`\u202E`) spoofing, and saved files receive Windows Mark-of-the-Web (`ZoneId=3`). |
| **External Protocol & Local File Handoff** | Blocks dangerous Windows exploit schemes (`ms-msdt:`, `search-ms:`, `cmd:`, `powershell:`, `javascript:`, `file:`) and requires explicit user confirmation for desktop app protocols (`arksigner://`, `eimza://`, `mailto:`, `zoommtg://`). Double-click local file handoff allows safe documents (`.pdf`, `.html`, `.png`, `.svg`) while strictly blocking UNC/SMB network paths and executables (`.exe`, `.bat`, `.ps1`, `.msi`). |
| **DPAPI Local Encryption** | Saved passwords and BYOK AI API keys are encrypted locally via Windows DPAPI tied to your current Windows user account and masked with `PasswordBox`. |
| **Zero Browsing Telemetry** | Zero analytics SDKs, zero tracking pixels, zero browsing history uploaded to any server. Offline OCR (`Hamam Smart Lens`) runs 100% locally via Windows 10/11 Native WinRT OCR (`0` bytes sent to the cloud). |

---

## 2. Profile Isolation vs Shared-Profile Attach (`hamam-browser-mcp`)

- **Default Shared-Profile Attach:** When running `npx -y hamam-browser-mcp@1.1.5 --headless --turbo` **without** `--profile`, the bridge connects to an already-running Hamam Browser instance over a per-user Windows ACL named pipe (strictly restricted to the current Windows user SID) so agents can reuse signed-in sessions inside an isolated background agent window without stealing focus or clobbering personal tabs.
- **Strict Profile Isolation (Recommended for Untrusted Browsing):** If you want complete cookie/session separation from your personal browser profile, pass `--profile=agent`:
  ```bash
  npx -y hamam-browser-mcp@1.1.5 --profile=agent --visible --no-auto-install
  ```
- **Pinned Version Recommended:** Pin an exact bridge version (e.g. `hamam-browser-mcp@1.1.5`) in your MCP config so clients do not auto-pull unreviewed updates on launch.

---

## 3. Binary Verification & Microsoft Store Distribution

- **Official Microsoft-Signed Package:** Install directly from the [Microsoft Store (`9MSX4TQ9LW9W`)](https://apps.microsoft.com/detail/9MSX4TQ9LW9W), which is cryptographically signed and certified by Microsoft.
- **Official `v1.1.5` SHA-256 Checksums:**
  - `HamamBrowser_v1.1.5_Windows_x64.zip` (`1.20 MB` / `1,258,879` B): `9631BAD0A7F523D8D4A0E034E60E4C1A37A37250E3F7949312AA00ABDC4D45DD`
  - `HamamBrowser_v1.1.5_Setup.exe` / `HamamBrowser_Setup.exe` (`1.32 MB` / `1,382,400` B): `D6ED4ACAF659C5BB44A33737167631DBB8FB23CBC6ADF9509FB66828DBEDDECC`
  - `HamamBrowser_v1.1.5_x64_StoreReady.msix` (`1.69 MB` / `1,774,921` B): `9EA1E066D34528F84D87F3799F4F8F74B3B2B578480A656268D537B076949512`
- **Verify Locally on Windows PowerShell:**
  ```powershell
  Get-FileHash .\HamamBrowser_v1.1.5_Windows_x64.zip -Algorithm SHA256
  ```
- **Full Technical Security Page:** https://hamam.shiklikofficial.com/security.html

---

## 4. Reporting a Vulnerability

Please report security issues responsibly via [GitHub Issues](https://github.com/ecfc2015/hamam-browser-dev-docs/issues) or via the official website contact page at [hamam.shiklikofficial.com](https://hamam.shiklikofficial.com/). Verified security reports are prioritized immediately.
