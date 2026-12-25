# Hamam Browser v1.0.0 — Zero-Dependency Client Examples & Reproducible Token Benchmark

All examples require **zero external npm/pip dependencies** and connect strictly to Hamam Browser's localhost-only (`127.0.0.1`) REST API & Native MCP server.

## 📊 Reproducible Token & Latency Benchmark (`token_benchmark.mjs`)

Run our open, reproducible benchmark on your own Windows/Linux machine:

```bash
node examples/token_benchmark.mjs
```

*(Or reuse an already-running `--mcp` instance: `node examples/token_benchmark.mjs --port=9229 --token=YOUR_TOKEN`.)*

### Sample Measured Output (Windows 11 · Hamam Browser v1.0.0 · `--headless --turbo --clean-session`)
*(Apples-to-apples on the exact same live rendered DOM: `outerHTML` vs. Hamam Clean Markdown & Compact DOM Map · Est. tokens = `chars / 4`)*

| Page | Rendered DOM HTML (est. tok) | Hamam Markdown (est. tok) | Token Savings (MD) | Compact DOM Map (est. tok) | Token Savings (DOM) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Wikipedia (MCP)** | `107,003` | `7,219` | **`-93.3%`** | `4,074` | **`-96.2%`** |
| **Hacker News** | `8,338` | `1,892` | **`-77.3%`** | `4,186` | **`-49.8%`** |
| **GitHub Repo** | `60,242` | `5,446` | **`-91.0%`** | `4,754` | **`-92.1%`** |
| **TOTAL** | **`175,582`** | **`14,557`** | **`-91.7%`** | **`13,014`** | **`-92.6%`** |

- **3-Step Local `browser_batch` (`navigate` + `wait_for_selector` + `get_markdown` on `example.com`):** **`928 ms`**
- **Parallel 3-URL `browser_read_many` (Wikipedia + Hacker News + GitHub concurrently):** **3 pages in `1,366 ms`** (**`0 MB` extra WebView RAM**)

---

## 🛠️ Included Scripts
- [`token_benchmark.mjs`](./token_benchmark.mjs) — Reproducible apples-to-apples token & latency benchmark (`node examples/token_benchmark.mjs`)
- [`node_quickstart.mjs`](./node_quickstart.mjs) — Zero-dependency Node.js REST & MCP client
- [`python_quickstart.py`](./python_quickstart.py) — Zero-dependency Python 3 client
- [`powershell_demo.ps1`](./powershell_demo.ps1) — Native Windows PowerShell automation demo
