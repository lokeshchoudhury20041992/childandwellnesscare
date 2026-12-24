import json
import re
import ssl
import urllib.request
from pathlib import Path
from urllib.parse import urlparse

manifest_path = Path("/Users/shyanilmishra/childandwellnesscare/content/all_images_manifest.json")
out_dir = Path("/Users/shyanilmishra/childandwellnesscare/public/images")
out_dir.mkdir(parents=True, exist_ok=True)

manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
ctx = ssl.create_default_context()
headers = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"}

# Friendly filenames map for clarity
url_to_local = {}
for url, info in manifest.items():
    parsed = urlparse(url)
    fname = Path(parsed.path).name
    # sanitize
    fname = re.sub(r"[^a-zA-Z0-9._-]", "-", fname)
    dest = out_dir / fname
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=25, context=ctx) as resp:
            data = resp.read()
            dest.write_bytes(data)
            url_to_local[url] = {"file": f"/images/{fname}", "size": len(data), "alt": info.get("alt", ""), "pages": info.get("pages", [])}
            print(f"DL {fname} ({len(data)//1024} KB)")
    except Exception as e:
        print(f"FAIL {url}: {e}")

Path("/Users/shyanilmishra/childandwellnesscare/content/downloaded_images.json").write_text(
    json.dumps(url_to_local, indent=2, ensure_ascii=False), encoding="utf-8"
)
print(f"Downloaded {len(url_to_local)}/{len(manifest)} images.")
