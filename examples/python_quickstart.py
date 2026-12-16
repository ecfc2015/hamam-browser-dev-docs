"""
Hamam Browser v0.6 — Zero-Dependency Python 3 Quickstart (REST API + Native MCP)

1. Start Hamam Browser first:
   HamamBrowser.exe --headless --turbo --mcp --api-port=9229 --clean
2. Run this script:
   python python_quickstart.py
"""
import http.client
import json

HOST = "127.0.0.1"
PORT = 9229
TOKEN = ""  # Optional: match --api-token=... if set


def request_json(path: str, payload=None):
    conn = http.client.HTTPConnection(HOST, PORT, timeout=20)
    try:
        headers = {"Content-Type": "application/json"}
        if TOKEN:
            headers["Authorization"] = f"Bearer {TOKEN}"
        method = "POST" if payload is not None else "GET"
        body = json.dumps(payload).encode("utf-8") if payload is not None else None
        conn.request(method, path, body=body, headers=headers)
        resp = conn.getresponse()
        return json.loads(resp.read().decode("utf-8"))
    finally:
        conn.close()


if __name__ == "__main__":
    print("1. Status:", request_json("/api/status"))

    print("2. Navigating with Turbo Mode...")
    nav = request_json("/api/navigate", {"url": "https://example.com", "turbo": True, "waitMs": 800})
    print("   Loaded:", nav)

    print("3. Extracting CSS selector 'h1'...")
    h1 = request_json("/api/extract", {"selector": "h1", "attribute": "text"})
    print("   Heading:", h1)

    print("4. Extracting LLM-Ready Markdown...")
    md = request_json("/api/markdown")
    print(md["markdown"][:300])

    print("5. Calling Native MCP tools/list...")
    mcp_tools = request_json("/mcp", {"jsonrpc": "2.0", "id": 1, "method": "tools/list"})
    names = [t["name"] for t in mcp_tools["result"]["tools"]]
    print("   MCP Tools:", names)
