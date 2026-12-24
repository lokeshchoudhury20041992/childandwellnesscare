import json
import os
import re
import ssl
import urllib.parse
import urllib.request
from pathlib import Path

BASE = "https://childandwellnesscare.com"
PAGES = {
    "home": "/",
    "pediatric": "/pediatric-services-in-newtown-kolkata/",
    "vaccination": "/child-vaccination-centre-in-newtown-kolkata/",
    "adult": "/endocrine-and-other/",
    "doctor": "/best-child-specialist-in-kolkata/",
}

OUT_DIR = Path("/Users/shyanilmishra/childandwellnesscare/content/raw_html")
OUT_DIR.mkdir(parents=True, exist_ok=True)

ctx = ssl.create_default_context()
headers = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36"
}

for name, path in PAGES.items():
    url = BASE + path
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=25, context=ctx) as resp:
            html = resp.read().decode("utf-8", errors="replace")
            (OUT_DIR / f"{name}.html").write_text(html, encoding="utf-8")
            print(f"OK {name}: {resp.status} ({len(html)} bytes) -> {resp.url}")
    except Exception as e:
        print(f"ERR {name} ({url}): {e}")
