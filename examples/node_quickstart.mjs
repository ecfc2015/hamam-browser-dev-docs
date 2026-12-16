/**
 * Hamam Browser v0.6 — Zero-Dependency Node.js 18+ Quickstart (REST API + Native MCP)
 *
 * 1. Start Hamam Browser:
 *    HamamBrowser.exe --headless --turbo --mcp --api-port=9229 --clean
 * 2. Run:
 *    node node_quickstart.mjs
 */

const BASE = "http://127.0.0.1:9229";

async function call(path, payload = null) {
  const opts = payload
    ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }
    : { method: "GET" };
  const res = await fetch(BASE + path, opts);
  return res.json();
}

const status = await call("/api/status");
console.log("Status:", status);

const nav = await call("/api/navigate", { url: "https://example.com", turbo: true, waitMs: 800 });
console.log("Navigate:", nav);

const domMap = await call("/api/dom-map");
console.log("Interactive Elements Count:", domMap.count);

const mcp = await call("/mcp", {
  jsonrpc: "2.0",
  id: 1,
  method: "tools/call",
  params: { name: "browser_extract_selector", arguments: { selector: "h1", attribute: "text" } }
});
console.log("MCP Extract Result:", mcp.result.content[0].text);
