import json
import re
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse

BASE = "https://childandwellnesscare.com"
RAW_DIR = Path("/Users/shyanilmishra/childandwellnesscare/content/raw_html")
OUT_DIR = Path("/Users/shyanilmishra/childandwellnesscare/content")

def clean_text(el):
    return re.sub(r"\s+", " ", el.get_text(" ", strip=True)).strip()

all_images = {}
all_links = set()

for html_file in sorted(RAW_DIR.glob("*.html")):
    name = html_file.stem
    html = html_file.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html, "html.parser")

    # Meta
    title = soup.title.string.strip() if soup.title and soup.title.string else ""
    meta_desc = ""
    md = soup.find("meta", attrs={"name": "description"})
    if md and md.get("content"):
        meta_desc = md["content"].strip()

    canonical = ""
    cl = soup.find("link", attrs={"rel": "canonical"})
    if cl and cl.get("href"):
        canonical = cl["href"].strip()

    # Open graph / schema
    schemas = []
    for s in soup.find_all("script", attrs={"type": "application/ld+json"}):
        try:
            schemas.append(json.loads(s.string or "{}"))
        except Exception:
            pass

    # Extract images before decomposing
    page_images = []
    for img in soup.find_all("img"):
        src = img.get("src") or img.get("data-src") or img.get("data-lazy-src") or ""
        srcset = img.get("srcset") or img.get("data-srcset") or ""
        alt = img.get("alt") or ""
        if src.startswith("data:") or not src:
            # try srcset
            if srcset:
                parts = [p.strip().split(" ")[0] for p in srcset.split(",") if p.strip()]
                if parts:
                    src = parts[-1]
        if not src or src.startswith("data:"):
            continue
        full_src = urljoin(BASE, src)
        # Prefer highest-res from srcset if available
        best_src = full_src
        if srcset:
            candidates = []
            for p in srcset.split(","):
                toks = p.strip().split()
                if not toks:
                    continue
                u = urljoin(BASE, toks[0])
                w = 0
                if len(toks) > 1 and toks[1].endswith("w"):
                    try:
                        w = int(toks[1][:-1])
                    except ValueError:
                        w = 0
                candidates.append((w, u))
            if candidates:
                candidates.sort(reverse=True)
                if candidates[0][0] >= 400:
                    best_src = candidates[0][1]

        rec = {
            "src": full_src,
            "best_src": best_src,
            "alt": alt.strip(),
            "width": img.get("width"),
            "height": img.get("height"),
            "page": name,
        }
        page_images.append(rec)
        if best_src not in all_images:
            all_images[best_src] = {"alt": alt.strip(), "pages": [name], "orig": full_src}
        else:
            if name not in all_images[best_src]["pages"]:
                all_images[best_src]["pages"].append(name)

    # Extract CSS background images from style tags and inline styles
    for m in re.findall(r"url\(['\"]?(https?://[^'\")\s]+(?:jpg|jpeg|png|webp|svg)[^'\")\s]*)['\"]?\)", html, re.I):
        if "fonts." not in m and m not in all_images:
            if "childandwellnesscare" in m or "hostingersite" in m or "wp-content" in m:
                all_images[m] = {"alt": "", "pages": [name], "orig": m, "bg": True}

    # Links (blogs, socials, maps, phones, emails)
    links = []
    for a in soup.find_all("a", href=True):
        href = a["href"].strip()
        text = clean_text(a)
        if href.startswith(("tel:", "mailto:")) or any(d in href for d in ["google.com/maps", "goo.gl/maps", "g.page", "facebook.com", "instagram.com", "youtube.com", "wa.me", "whatsapp.com", "linkedin.com", "twitter.com", "x.com"]):
            links.append({"text": text, "href": href})
            all_links.add((text, href))

    # Strip noise for readable content extraction
    for tag in soup(["script", "style", "noscript", "svg"]):
        tag.decompose()

    headings = []
    for h in soup.find_all(["h1", "h2", "h3", "h4", "h5", "h6"]):
        t = clean_text(h)
        if t:
            headings.append({"tag": h.name, "text": t})

    # Extract blocks in order (headings, paragraphs, list items)
    blocks = []
    seen = set()
    for el in soup.find_all(["h1", "h2", "h3", "h4", "p", "li"]):
        t = clean_text(el)
        if not t or len(t) < 2:
            continue
        # avoid exact duplicates from Elementor mobile/desktop duplicated wrappers
        key = (el.name, t)
        if key in seen:
            continue
        seen.add(key)
        blocks.append({"tag": el.name, "text": t})

    # Hostingersite mentions check
    staging_refs = re.findall(r"https?://[^\s\"'<>]*hostingersite\.com[^\s\"'<>]*", html, re.I)

    # Blog links on home page
    blog_links = []
    if name == "home":
        for a in soup.find_all("a", href=True):
            href = a["href"].strip()
            t = clean_text(a)
            if t and len(t) > 15 and "childandwellnesscare.com" in href and not any(x in href for x in ["/wp-", "/category/", "/author/", "/tag/", "pediatric-services", "vaccination", "endocrine", "best-child-specialist", "about", "contact", "gallery", "blog/"]):
                if href not in [b["href"] for b in blog_links]:
                    blog_links.append({"title": t, "href": href})

    data = {
        "page": name,
        "title": title,
        "meta_description": meta_desc,
        "canonical": canonical,
        "headings": headings,
        "blocks": blocks,
        "images": page_images,
        "special_links": links,
        "blog_links": blog_links,
        "staging_refs_count": len(staging_refs),
        "schemas": schemas,
    }
    (OUT_DIR / f"{name}.json").write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"PARSED {name}: title={title!r}, headings={len(headings)}, blocks={len(blocks)}, imgs={len(page_images)}, staging_refs={len(staging_refs)}")

(OUT_DIR / "all_images_manifest.json").write_text(json.dumps(all_images, indent=2, ensure_ascii=False), encoding="utf-8")
(OUT_DIR / "all_special_links.json").write_text(
    json.dumps([{"text": t, "href": h} for t, h in sorted(all_links)], indent=2, ensure_ascii=False),
    encoding="utf-8"
)
print(f"TOTAL unique images found: {len(all_images)}")
print(f"TOTAL special links found: {len(all_links)}")
