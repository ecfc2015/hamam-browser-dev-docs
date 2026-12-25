#!/usr/bin/env node
/**
 * hamam-browser-mcp — Zero-dependency stdio MCP bridge & auto-launcher for Hamam Browser v1.0.0
 * Works out of the box with Antigravity, Claude Code (Anthropic), Codex (OpenAI), Cursor, Windsurf & VS Code.
 * License: MIT (Bridge only; Hamam Browser itself is Proprietary Freeware © 2026 Mahmud Hamam / Hamam Tech).
 */

import crypto from "node:crypto";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";

const VERSION = "1.0.0";
const PORTABLE_ZIP_URL =
  "https://github.com/ecfc2015/hamam-browser-dev-docs/releases/download/v1.0.0/HamamBrowser_v1.0.0_Windows_x64.zip";
const PORTABLE_ZIP_SHA256 =
  "2650A04D7A076F817B05ED6A1317EA3D8AFD2726EEE6E9C5C296AA7AD78F9E2B";

function parseArgs(argv) {
  const cfg = {
    port: Number(process.env.HAMAM_MCP_PORT || 9229),
    token: process.env.HAMAM_API_TOKEN || "",
    headless: process.env.HAMAM_HEADLESS === "1" || process.env.HAMAM_HEADLESS === "true",
    turbo: process.env.HAMAM_TURBO !== "0",
    exe: process.env.HAMAM_BROWSER_EXE || "",
    profile: process.env.HAMAM_PROFILE || "",
    proKey: process.env.HAMAM_PRO_KEY || "",
    autoInstall: process.env.HAMAM_NO_AUTO_INSTALL !== "1",
    showHelp: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--help" || a === "-h") cfg.showHelp = true;
    else if (a === "--headless") cfg.headless = true;
    else if (a === "--visible") cfg.headless = false;
    else if (a === "--turbo") cfg.turbo = true;
    else if (a === "--no-turbo") cfg.turbo = false;
    else if (a === "--no-auto-install") cfg.autoInstall = false;
    else if (a.startsWith("--port=")) cfg.port = Number(a.slice(7)) || cfg.port;
    else if (a === "--port" && argv[i + 1]) cfg.port = Number(argv[++i]) || cfg.port;
    else if (a.startsWith("--token=")) cfg.token = a.slice(8);
    else if (a === "--token" && argv[i + 1]) cfg.token = argv[++i];
    else if (a.startsWith("--exe=")) cfg.exe = a.slice(6);
    else if (a === "--exe" && argv[i + 1]) cfg.exe = argv[++i];
    else if (a.startsWith("--profile=")) cfg.profile = a.slice(10);
    else if (a === "--profile" && argv[i + 1]) cfg.profile = argv[++i];
    else if (a.startsWith("--pro-key=")) cfg.proKey = a.slice(10);
    else if (a === "--pro-key" && argv[i + 1]) cfg.proKey = argv[++i];
  }
  return cfg;
}

const cfg = parseArgs(process.argv.slice(2));

if (cfg.showHelp) {
  process.stderr.write(
    `hamam-browser-mcp v${VERSION} — Ultra-lightweight (0.91 MB) MCP Browser Bridge\n` +
      `Usage: npx -y hamam-browser-mcp [options]\n\n` +
      `Options:\n` +
      `  --port=PORT        Localhost MCP port (default: 9229)\n` +
      `  --token=SECRET     Optional Bearer token for local API auth\n` +
      `  --headless         Run Hamam Browser in background (wakes automatically on browser_pause_for_human)\n` +
      `  --visible          Show browser window on startup (default)\n` +
      `  --turbo            Block heavy media/fonts/trackers for 3x-5x faster AI browsing (default)\n` +
      `  --no-turbo         Load full media & fonts\n` +
      `  --profile=NAME     Use an isolated named profile\n` +
      `  --pro-key=KEY      Optional Founding Pro v1.x key (or set HAMAM_PRO_KEY env var)\n` +
      `  --exe=PATH         Explicit path to HamamBrowser executable\n` +
      `  --no-auto-install  Do not auto-download portable Hamam Browser if not installed\n`
  );
  process.exit(0);
}

const log = (msg) => process.stderr.write(`[hamam-browser-mcp] ${msg}\n`);
const baseUrl = `http://127.0.0.1:${cfg.port}`;
let managedChild = null;
let ensurePromise = null;

function findInstalledBinary() {
  if (cfg.exe && fs.existsSync(cfg.exe)) return cfg.exe;

  if (process.platform === "win32") {
    const localApp = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    const candidates = [
      path.join(localApp, "HamamBrowser", "App", "HamamBrowser.exe"),
      path.join(localApp, "HamamBrowserDev", "HamamBrowser.exe"),
      path.join(os.homedir(), ".hamam-browser", "app", "HamamBrowser.exe"),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) return c;
    }
    // Check Microsoft Store WindowsApps alias if installed via Store
    const winAppsAlias = path.join(localApp, "Microsoft", "WindowsApps", "HamamBrowser.exe");
    if (fs.existsSync(winAppsAlias)) return winAppsAlias;
  } else if (process.platform === "linux") {
    const candidates = [
      "/usr/bin/hamam-browser",
      "/usr/local/bin/hamam-browser",
      path.join(os.homedir(), ".local", "bin", "hamam-browser"),
    ];
    for (const c of candidates) {
      if (fs.existsSync(c)) return c;
    }
  }
  return null;
}

async function autoDownloadPortableWindows() {
  const destDir = path.join(os.homedir(), ".hamam-browser", "app");
  const exePath = path.join(destDir, "HamamBrowser.exe");
  if (fs.existsSync(exePath)) return exePath;

  fs.mkdirSync(destDir, { recursive: true });
  const zipPath = path.join(os.tmpdir(), `HamamBrowser_v${VERSION}_Portable_${process.pid}.zip`);
  log(`Hamam Browser not found locally. Downloading 0.80 MB portable build v${VERSION}...`);

  const resp = await fetch(PORTABLE_ZIP_URL, { redirect: "follow" });
  if (!resp.ok) throw new Error(`Download failed: HTTP ${resp.status}`);
  const buf = Buffer.from(await resp.arrayBuffer());

  const hash = crypto.createHash("sha256").update(buf).digest("hex").toUpperCase();
  if (hash !== PORTABLE_ZIP_SHA256) {
    throw new Error(`SHA-256 verification failed! Expected ${PORTABLE_ZIP_SHA256}, got ${hash}`);
  }
  fs.writeFileSync(zipPath, buf);
  try {
    execFileSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        `Expand-Archive -LiteralPath '${zipPath.replace(/'/g, "''")}' -DestinationPath '${destDir.replace(/'/g, "''")}' -Force`,
      ],
      { stdio: "ignore" }
    );
    fs.writeFileSync(path.join(destDir, "portable.ini"), "", "utf8");
  } finally {
    try {
      fs.unlinkSync(zipPath);
    } catch {}
  }
  if (!fs.existsSync(exePath)) throw new Error("Extraction completed but HamamBrowser.exe was not found.");
  log(`Verified SHA-256 and installed portable Hamam Browser v${VERSION} (${destDir}).`);
  return exePath;
}

function decodeChunkedIfNeeded(rawBody) {
  const trimmed = rawBody.trim();
  // Fast path: already valid JSON (handles antivirus loopback proxies that inject 'transfer-encoding: chunked' without chunk framing)
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) return trimmed;
  // Standard HTTP/1.1 chunked decoding
  let idx = 0;
  let out = "";
  while (idx < rawBody.length) {
    const crlf = rawBody.indexOf("\r\n", idx);
    if (crlf === -1) break;
    const sizeHex = rawBody.slice(idx, crlf).split(";")[0].trim();
    const size = parseInt(sizeHex, 16);
    if (Number.isNaN(size) || size <= 0) break;
    idx = crlf + 2;
    out += rawBody.slice(idx, idx + size);
    idx += size + 2;
  }
  return out.trim() || trimmed;
}

function localHttpJson(method, urlPath, bodyObj = null, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), "utf8") : Buffer.alloc(0);
    const lines = [
      `${method} ${urlPath} HTTP/1.1`,
      `Host: 127.0.0.1:${cfg.port}`,
      `Connection: close`,
    ];
    if (cfg.token) {
      lines.push(`Authorization: Bearer ${cfg.token}`);
      lines.push(`X-Hamam-Token: ${cfg.token}`);
    }
    if (payload.length > 0) {
      lines.push(`Content-Type: application/json; charset=utf-8`);
      lines.push(`Content-Length: ${payload.length}`);
    }
    const headerBuf = Buffer.from(lines.join("\r\n") + "\r\n\r\n", "ascii");

    const sock = net.createConnection({ host: "127.0.0.1", port: cfg.port });
    const chunks = [];
    let settled = false;

    const done = (err, val) => {
      if (settled) return;
      settled = true;
      sock.destroy();
      if (err) reject(err);
      else resolve(val);
    };

    sock.setTimeout(timeoutMs, () => done(new Error(`HTTP timeout (${timeoutMs}ms) on ${method} ${urlPath}`)));
    sock.on("error", (err) => done(err));
    sock.on("connect", () => {
      sock.write(headerBuf);
      if (payload.length > 0) sock.write(payload);
    });
    sock.on("data", (c) => chunks.push(c));
    sock.on("end", () => {
      const full = Buffer.concat(chunks);
      const sep = full.indexOf("\r\n\r\n");
      if (sep === -1) return done(new Error("Empty HTTP response from Hamam Browser"));
      const head = full.subarray(0, sep).toString("ascii");
      const statusMatch = /^HTTP\/\d\.\d\s+(\d+)/.exec(head);
      const status = statusMatch ? parseInt(statusMatch[1], 10) : 0;
      const bodyStr = full.subarray(sep + 4).toString("utf8");
      const text = /transfer-encoding:\s*chunked/i.test(head) ? decodeChunkedIfNeeded(bodyStr) : bodyStr;
      done(null, { status, text });
    });
  });
}

async function isServerAlive() {
  try {
    const res = await localHttpJson("GET", "/api/status", null, 500);
    return res.status === 200 || res.status === 401;
  } catch {
    return false;
  }
}

async function ensureHamamRunning() {
  if (await isServerAlive()) return;
  if (ensurePromise) return ensurePromise;

  ensurePromise = (async () => {
    try {
      if (await isServerAlive()) return;

      let exe = findInstalledBinary();
      if (!exe) {
        if (process.platform === "win32" && cfg.autoInstall) {
          exe = await autoDownloadPortableWindows();
        } else {
          throw new Error(
            "Hamam Browser executable not found. Install from https://hamam.shiklikofficial.com/ or Microsoft Store (9MSX4TQ9LW9W), or pass --exe=PATH."
          );
        }
      }

      if (!cfg.token) {
        cfg.token = crypto.randomBytes(16).toString("hex");
      }

      const args = [
        "--new-window",
        "--mcp",
        `--api-port=${cfg.port}`,
        `--api-token=${cfg.token}`,
      ];
      if (cfg.turbo) args.push("--turbo");
      if (cfg.headless) args.push("--headless");
      if (cfg.profile) args.push(`--profile=${cfg.profile}`);

      const childEnv = { ...process.env };
      if (cfg.proKey) childEnv.HAMAM_PRO_KEY = cfg.proKey;

      log(`Launching Hamam Browser MCP server on 127.0.0.1:${cfg.port}...`);
      managedChild = spawn(exe, args, {
        stdio: "ignore",
        windowsHide: cfg.headless,
        env: childEnv,
      });
      managedChild.on("exit", () => {
        managedChild = null;
      });

      const deadline = Date.now() + 18000;
      while (Date.now() < deadline) {
        if (await isServerAlive()) {
          log(`Connected to Hamam Browser MCP server on 127.0.0.1:${cfg.port}`);
          return;
        }
        await new Promise((r) => setTimeout(r, 200));
      }
      throw new Error(`Timed out waiting for Hamam Browser MCP server on 127.0.0.1:${cfg.port}`);
    } finally {
      ensurePromise = null;
    }
  })();

  return ensurePromise;
}

async function forwardMcpRequest(msg) {
  // Handle JSON-RPC notifications (no id -> no response required)
  if (msg.id === undefined || msg.id === null) {
    return null;
  }

  if (msg.method === "ping") {
    return { jsonrpc: "2.0", id: msg.id, result: {} };
  }

  try {
    await ensureHamamRunning();
    const res = await localHttpJson("POST", "/mcp", msg, 60000);
    if (res.status < 200 || res.status >= 300) {
      return {
        jsonrpc: "2.0",
        id: msg.id,
        error: { code: -32000, message: `Hamam Browser MCP HTTP ${res.status}: ${res.text.slice(0, 300)}` },
      };
    }
    return JSON.parse(res.text);
  } catch (err) {
    return {
      jsonrpc: "2.0",
      id: msg.id,
      error: { code: -32001, message: err instanceof Error ? err.message : String(err) },
    };
  }
}

// Dual-framing stdio transport (supports standard newline-delimited JSON-RPC AND Content-Length framing)
let useContentLength = false;
let rawBuf = Buffer.alloc(0);

function sendReply(obj) {
  if (!obj) return;
  const payload = JSON.stringify(obj);
  if (useContentLength) {
    const byteLen = Buffer.byteLength(payload, "utf8");
    process.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${payload}`);
  } else {
    process.stdout.write(`${payload}\n`);
  }
}

function handleMessage(rawText) {
  let msg;
  try {
    msg = JSON.parse(rawText);
  } catch {
    return;
  }
  forwardMcpRequest(msg).then((reply) => sendReply(reply));
}

function drainBuffer() {
  while (rawBuf.length > 0) {
    // Check for Content-Length header framing
    const prefix = rawBuf.subarray(0, Math.min(rawBuf.length, 32)).toString("ascii");
    if (prefix.startsWith("Content-Length:")) {
      useContentLength = true;
      const sepIdx = rawBuf.indexOf("\r\n\r\n");
      if (sepIdx === -1) return;
      const headerStr = rawBuf.subarray(0, sepIdx).toString("ascii");
      const m = /Content-Length:\s*(\d+)/i.exec(headerStr);
      if (!m) {
        rawBuf = rawBuf.subarray(sepIdx + 4);
        continue;
      }
      const contentLen = parseInt(m[1], 10);
      const totalNeeded = sepIdx + 4 + contentLen;
      if (rawBuf.length < totalNeeded) return;
      const bodyStr = rawBuf.subarray(sepIdx + 4, totalNeeded).toString("utf8");
      rawBuf = rawBuf.subarray(totalNeeded);
      handleMessage(bodyStr);
    } else {
      const nlIdx = rawBuf.indexOf(0x0a); // '\n'
      if (nlIdx === -1) return;
      const line = rawBuf.subarray(0, nlIdx).toString("utf8").trim();
      rawBuf = rawBuf.subarray(nlIdx + 1);
      if (line.length > 0) handleMessage(line);
    }
  }
}

process.stdin.on("data", (chunk) => {
  rawBuf = Buffer.concat([rawBuf, chunk]);
  drainBuffer();
});

function cleanup() {
  if (managedChild && !managedChild.killed) {
    try {
      managedChild.kill();
    } catch {}
    managedChild = null;
  }
}

process.stdin.on("end", () => {
  cleanup();
  process.exit(0);
});
process.on("SIGINT", () => {
  cleanup();
  process.exit(0);
});
process.on("SIGTERM", () => {
  cleanup();
  process.exit(0);
});
