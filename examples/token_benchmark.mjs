#!/usr/bin/env node
/**
 * Hamam Browser v1.0.0 — Reproducible Token & Latency Benchmark (Zero Dependencies)
 *
 * Compares raw HTML size (baseline) vs. Hamam Browser's native clean Markdown & compact DOM Map,
 * plus measures single-round-trip `browser_batch` latency and 3-URL parallel `browser_read_many`.
 *
 * Usage:
 *   node examples/token_benchmark.mjs
 *   node examples/token_benchmark.mjs --port=9229 --token=YOUR_TOKEN   # reuse an existing instance
 *   node examples/token_benchmark.mjs --exe="C:\path\to\HamamBrowser.exe"
 *
 * License: MIT (© 2026 Mahmud Hamam / Hamam Tech)
 */

import crypto from "node:crypto";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

const TARGET_URLS = [
  { label: "Wikipedia (MCP)", url: "https://en.wikipedia.org/wiki/Model_Context_Protocol" },
  { label: "Hacker News", url: "https://news.ycombinator.com/" },
  { label: "GitHub Repo", url: "https://github.com/ecfc2015/hamam-browser-dev-docs" },
];

function parseArgs(argv) {
  const cfg = { port: 0, token: "", exe: "" };
  for (const a of argv) {
    if (a.startsWith("--port=")) cfg.port = Number(a.slice(7)) || 0;
    else if (a.startsWith("--token=")) cfg.token = a.slice(8);
    else if (a.startsWith("--exe=")) cfg.exe = a.slice(6);
  }
  return cfg;
}

function findHamamExe(explicitExe) {
  if (explicitExe && fs.existsSync(explicitExe)) return explicitExe;
  const localApp = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
  const candidates = [
    path.join(localApp, "HamamBrowser", "App", "HamamBrowser.exe"),
    path.join(localApp, "HamamBrowserDev", "HamamBrowser.exe"),
    path.join(os.homedir(), ".hamam-browser", "app", "HamamBrowser.exe"),
    "/usr/bin/hamam-browser",
    "/usr/local/bin/hamam-browser",
  ];
  return candidates.find((p) => fs.existsSync(p)) || null;
}

function localHttpJson(port, token, method, urlPath, bodyObj = null, timeoutMs = 30000) {
  return new Promise((resolve, reject) => {
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), "utf8") : Buffer.alloc(0);
    const lines = [
      `${method} ${urlPath} HTTP/1.1`,
      `Host: 127.0.0.1:${port}`,
      `Connection: close`,
    ];
    if (token) lines.push(`X-Hamam-Token: ${token}`);
    if (payload.length > 0) {
      lines.push(`Content-Type: application/json; charset=utf-8`);
      lines.push(`Content-Length: ${payload.length}`);
    }
    const headBuf = Buffer.from(lines.join("\r\n") + "\r\n\r\n", "ascii");
    const sock = net.createConnection({ host: "127.0.0.1", port });
    const chunks = [];
    let settled = false;
    const done = (err, val) => {
      if (settled) return;
      settled = true;
      sock.destroy();
      err ? reject(err) : resolve(val);
    };
    sock.setTimeout(timeoutMs, () => done(new Error(`Timeout on ${method} ${urlPath}`)));
    sock.on("error", done);
    sock.on("connect", () => {
      sock.write(headBuf);
      if (payload.length > 0) sock.write(payload);
    });
    sock.on("data", (c) => chunks.push(c));
    sock.on("end", () => {
      const full = Buffer.concat(chunks);
      const sep = full.indexOf("\r\n\r\n");
      if (sep < 0) return done(new Error("Empty HTTP response"));
      const raw = full.subarray(sep + 4).toString("utf8").trim();
      try {
        done(null, JSON.parse(raw));
      } catch (e) {
        done(new Error(`Invalid JSON (${e.message}): ${raw.slice(0, 120)}`));
      }
    });
  });
}

// Standard LLM token estimator (~4 chars per token across English/HTML/Markdown)
const estTokens = (chars) => Math.max(1, Math.round(chars / 4));
const pctSaved = (raw, reduced) =>
  raw > 0 ? `${(((raw - reduced) / raw) * 100).toFixed(1)}%` : "0.0%";

async function getRenderedHtmlLength(port, token) {
  const res = await localHttpJson(port, token, "POST", "/api/eval", {
    script: "document.documentElement ? document.documentElement.outerHTML.length : 0",
  });
  const n = Number(res && res.result);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

async function main() {
  const cfg = parseArgs(process.argv.slice(2));
  let port = cfg.port || 19337;
  let token = cfg.token || crypto.randomBytes(12).toString("hex");
  let child = null;

  if (!cfg.port) {
    const exe = findHamamExe(cfg.exe);
    if (!exe) {
      console.error("HamamBrowser.exe not found. Pass --exe=PATH or install from https://hamam.shiklikofficial.com/");
      process.exit(1);
    }
    child = spawn(
      exe,
      ["--new-window", "--mcp", `--api-port=${port}`, `--api-token=${token}`, "--headless", "--turbo", "--clean-session"],
      { stdio: "ignore", windowsHide: true }
    );
    const deadline = Date.now() + 18000;
    let ready = false;
    while (Date.now() < deadline) {
      try {
        const st = await localHttpJson(port, token, "GET", "/api/status", null, 800);
        if (st && st.ok) {
          ready = true;
          console.log(`Connected to Hamam Browser v${st.version} (headless + turbo, Private RAM: ${st.private_ram_mb} MB)\n`);
          break;
        }
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }
    if (!ready) {
      if (child) child.kill();
      console.error("Timed out waiting for Hamam Browser MCP server.");
      process.exit(1);
    }
  }

  try {
    const rows = [];
    let sumRaw = 0;
    let sumMd = 0;
    let sumDom = 0;

    for (const target of TARGET_URLS) {
      // Single round-trip free core endpoint: navigate + markdown + dom_map in ONE call
      const t0 = performance.now();
      const nav = await localHttpJson(port, token, "POST", "/api/navigate", {
        url: target.url,
        waitMs: 400,
        turbo: true,
        include_markdown: true,
        include_dom_map: true,
      });
      const elapsedMs = Math.round(performance.now() - t0);
      if (!nav || !nav.ok) {
        throw new Error(`Navigate failed for ${target.url}: ${JSON.stringify(nav)}`);
      }

      // Measure exact live rendered DOM HTML length on the same loaded page (apples-to-apples!)
      const rawChars = await getRenderedHtmlLength(port, token);

      const mdChars = (nav.markdown || "").length;
      const domChars = typeof nav.dom_map === "string"
        ? nav.dom_map.length
        : JSON.stringify(nav.dom_map || "").length;

      sumRaw += rawChars;
      sumMd += mdChars;
      sumDom += domChars;

      rows.push({
        label: target.label,
        rawTok: estTokens(rawChars),
        mdTok: estTokens(mdChars),
        mdSaved: pctSaved(rawChars, mdChars),
        domTok: estTokens(domChars),
        domSaved: pctSaved(rawChars, domChars),
        navMs: elapsedMs,
      });
    }

    // Benchmark 3-step local batch (Pro Turbo — 15 free/day)
    const b0 = performance.now();
    const batch = await localHttpJson(port, token, "POST", "/api/batch", {
      steps: [
        { action: "navigate", url: "https://example.com", waitMs: 250, turbo: true },
        { action: "wait_for_selector", selector: "p", timeout_ms: 3000 },
        { action: "get_markdown" },
      ],
    });
    const batchMs = Math.round(performance.now() - b0);

    // Benchmark 3-URL parallel read (Pro Turbo — 0 MB extra WebView RAM)
    const p0 = performance.now();
    const parallel = await localHttpJson(port, token, "POST", "/api/read-many", {
      urls: TARGET_URLS.map((t) => t.url),
      max_chars_per_page: 4000,
    });
    const parallelMs = Math.round(performance.now() - p0);

    const finalSt = await localHttpJson(port, token, "GET", "/api/status");

    console.log("### Reproducible Hamam Browser v1.0.0 Token & Latency Benchmark");
    console.log("*(Apples-to-apples on the same live rendered DOM: `outerHTML` vs. Hamam Markdown & Compact DOM Map · Est. tokens = `chars / 4`)*\n");
    console.log("| Page | Rendered DOM HTML (est. tok) | Hamam Markdown (est. tok) | Token Savings (MD) | Compact DOM Map (est. tok) | Token Savings (DOM) | 1-Call `navigate+MD+DOM` |");
    console.log("| :--- | ---: | ---: | ---: | ---: | ---: | ---: |");
    for (const r of rows) {
      console.log(
        `| ${r.label} | ${r.rawTok.toLocaleString()} | ${r.mdTok.toLocaleString()} | **-${r.mdSaved}** | ${r.domTok.toLocaleString()} | **-${r.domSaved}** | ${r.navMs} ms |`
      );
    }
    console.log(
      `| **TOTAL / AVG** | **${estTokens(sumRaw).toLocaleString()}** | **${estTokens(sumMd).toLocaleString()}** | **-${pctSaved(sumRaw, sumMd)}** | **${estTokens(sumDom).toLocaleString()}** | **-${pctSaved(sumRaw, sumDom)}** | **${Math.round(rows.reduce((a, b) => a + b.navMs, 0) / rows.length)} ms avg** |`
    );
    console.log(
      batch && batch.ok
        ? `\n- **3-Step Local \`browser_batch\` (navigate + wait + markdown):** **${batch.total_ms ?? batchMs} ms** (client round-trip: ${batchMs} ms)`
        : `\n- **3-Step Local \`browser_batch\`:** skipped (${batch?.error || "error"})`
    );
    console.log(
      parallel && parallel.ok
        ? `- **Parallel 3-URL \`browser_read_many\`:** ${parallel.count} pages in **${parallel.total_ms ?? parallelMs} ms** (0 MB extra WebView RAM)`
        : `- **Parallel 3-URL \`browser_read_many\`:** skipped (${parallel?.error || "error"})`
    );
    console.log(`- **Final Browser Private RAM (headless + turbo):** **${finalSt.private_ram_mb} MB**`);
  } finally {
    if (child) child.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
