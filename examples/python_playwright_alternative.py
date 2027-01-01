"""
Hamam Browser v1.1.9 — Zero-Dependency Python Playwright Alternative (Windows 10/11)

Replaces heavy multi-instance Playwright/Chrome workers (3.5–8 GB RAM) with ONE
isolated headless Hamam Browser (1.25 MB native WebView2 Evergreen) sharing a
single browser engine across concurrent worker threads with:
  - Per-thread isolated tabs via `X-Hamam-Agent-Id`
  - Native C++ Turbo Mode (blocks images/fonts/media, keeps CSS/JS/anti-bot intact)
  - Genuine Microsoft Edge Evergreen fingerprint (`navigator.webdriver === false`)
  - Automatic tab recycling via `POST /api/mcp-disconnect` for flat 24/7 RAM

Case Study & Benchmark:
  https://hamam.shiklikofficial.com/article-playwright-vs-hamam.html

Install Hamam Browser (Free Forever):
  Microsoft Store: https://apps.microsoft.com/detail/9MSX4TQ9LW9W
  GitHub Releases: https://github.com/ecfc2015/hamam-browser-dev-docs/releases/latest
"""

import json
import os
import secrets
import subprocess
import threading
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor


def find_hamam_exe() -> str:
    candidates = [
        os.getenv("HAMAM_BROWSER_EXE", "").strip(),
        os.path.expandvars(r"%LOCALAPPDATA%\HamamBrowser\App\HamamBrowser.exe"),
        os.path.expandvars(r"%LOCALAPPDATA%\HamamBrowser\HamamBrowser.exe"),
        r"C:\Program Files\HamamBrowser\HamamBrowser.exe",
    ]
    for path in candidates:
        if path and os.path.isfile(path):
            return path
    raise FileNotFoundError(
        "HamamBrowser.exe not found. Install from https://hamam.shiklikofficial.com/ "
        "or set HAMAM_BROWSER_EXE."
    )


class HamamScraperClient:
    """Thread-safe local REST client for one isolated headless Hamam Browser."""

    def __init__(self, port: int = 9235, profile_name: str = "python_scraper"):
        self.port = port
        self.profile_name = profile_name
        self.token = secrets.token_hex(16)
        self.proc = None

    def start(self):
        exe = find_hamam_exe()
        self.proc = subprocess.Popen(
            [
                exe,
                "--headless",
                f"--profile-name={self.profile_name}",
                f"--api-port={self.port}",
                f"--api-token={self.token}",
                "--turbo",
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            creationflags=0x08000000,  # CREATE_NO_WINDOW
        )
        for _ in range(60):
            try:
                if self.call("GET", "/api/status", timeout=2).get("ok"):
                    return self
            except Exception:
                time.sleep(0.25)
        raise RuntimeError(f"Hamam Browser did not start on port {self.port}")

    def call(self, method: str, path: str, payload=None, session_id: str = "worker_1", timeout: float = 20.0):
        headers = {
            "Authorization": f"Bearer {self.token}",
            "Content-Type": "application/json",
            "X-Hamam-Agent-Id": session_id,
            "Connection": "close",
        }
        data = json.dumps(payload).encode("utf-8") if payload is not None else None
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.port}{path}",
            data=data,
            headers=headers,
            method=method,
        )
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8", errors="replace"))

    def scrape(self, url: str, js_extractor: str, session_id: str = None) -> dict:
        sid = session_id or f"w_{threading.get_ident() % 100000}"
        # Navigate with C++ Turbo Mode (blocks images/fonts/media, keeps CSS & JS)
        self.call("POST", "/api/navigate", {"url": url, "waitMs": 300, "turbo": True, "session_id": sid}, sid)
        # Extract structured data in 1 round-trip
        ev = self.call("POST", "/api/eval", {"script": js_extractor, "session_id": sid}, sid)
        # Park on about:blank immediately to drop page DOM memory
        self.call("POST", "/api/navigate", {"url": "about:blank", "waitMs": 0, "turbo": True, "session_id": sid}, sid)
        return json.loads(ev.get("result") or "{}")

    def recycle_worker(self, session_id: str):
        """Dispose worker's WebView2 tab completely (call every 10-20 jobs for flat 24/7 RAM)."""
        self.call("POST", "/api/mcp-disconnect", {"session_id": session_id}, session_id)

    def stop(self):
        if self.proc and self.proc.poll() is None:
            subprocess.run(["taskkill", "/F", "/PID", str(self.proc.pid), "/T"], capture_output=True)


if __name__ == "__main__":
    urls = [
        "https://example.com",
        "https://news.ycombinator.com/",
        "https://en.wikipedia.org/wiki/Model_Context_Protocol",
    ]
    extractor = "JSON.stringify({title: document.title, url: location.href, webdriver: navigator.webdriver})"

    client = HamamScraperClient(port=9235, profile_name="demo_scraper").start()
    try:
        t0 = time.perf_counter()
        with ThreadPoolExecutor(max_workers=3) as pool:
            futs = [pool.submit(client.scrape, u, extractor, f"worker_{i}") for i, u in enumerate(urls)]
            for f in futs:
                print(f.result())
            for i in range(3):
                client.recycle_worker(f"worker_{i}")
        print(f"Scraped {len(urls)} pages concurrently in {time.perf_counter() - t0:.2f}s")
    finally:
        client.stop()
