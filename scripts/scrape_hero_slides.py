import json
import os
from playwright.sync_api import sync_playwright

os.makedirs("reference/hero_slides", exist_ok=True)
URL = "https://www.skinlaundry.com/"

def inspect_hero(page):
    return page.evaluate("""() => {
      const hero = document.querySelector('section');
      const slides = [...document.querySelectorAll('section')]
        .filter((s) => {
          const r = s.getBoundingClientRect();
          return r.top < 250 && r.height >= 400;
        })
        .slice(0, 8)
        .map((s, idx) => {
          const r = s.getBoundingClientRect();
          const h = s.querySelector('h1, h2');
          const p = s.querySelector('p');
          const imgs = [...s.querySelectorAll('img')].map((i) => ({
            src: i.currentSrc || i.src,
            alt: i.alt,
            w: Math.round(i.getBoundingClientRect().width),
            h: Math.round(i.getBoundingClientRect().height),
            natW: i.naturalWidth,
            natH: i.naturalHeight,
            objFit: getComputedStyle(i).objectFit,
          }));
          const vids = [...s.querySelectorAll('video, source')].map((v) => ({
            tag: v.tagName,
            src: v.currentSrc || v.src || v.getAttribute('src'),
            poster: v.getAttribute('poster'),
          }));
          return {
            idx,
            h: Math.round(r.height),
            w: Math.round(r.width),
            bg: getComputedStyle(s).backgroundColor,
            bgImg: getComputedStyle(s).backgroundImage?.slice(0, 120),
            heading: h ? h.innerText.replace(/\\s+/g, ' ').trim() : '',
            body: p ? p.innerText.replace(/\\s+/g, ' ').trim().slice(0, 120) : '',
            imgs,
            vids,
          };
        });
      // Find slide dot/progress buttons inside hero area
      const controls = [...document.querySelectorAll('button')]
        .filter((b) => {
          const r = b.getBoundingClientRect();
          return r.top > 300 && r.top < 950 && r.width < 120 && r.height < 60;
        })
        .map((b, i) => ({
          i,
          text: b.innerText.trim(),
          aria: b.getAttribute('aria-label'),
          x: Math.round(b.getBoundingClientRect().x),
          y: Math.round(b.getBoundingClientRect().y),
          w: Math.round(b.getBoundingClientRect().width),
          h: Math.round(b.getBoundingClientRect().height),
        }));
      return { slides, controls };
    }""")

def main():
    meta = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--disable-blink-features=AutomationControlled"],
        )
        for label, width, height in [("desktop", 1440, 900), ("tablet", 768, 1024), ("mobile", 390, 844)]:
            ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1)
            page = ctx.new_page()
            print(f"[{label} {width}x{height}] Loading {URL}...")
            page.goto(URL, wait_until="domcontentloaded", timeout=90000)
            page.wait_for_timeout(6000)
            try:
                page.wait_for_load_state("networkidle", timeout=8000)
            except Exception:
                pass

            # Dismiss cookie banner & accessibility badge visually so hero is clean
            page.evaluate("""() => {
              document.querySelectorAll('#onetrust-consent-sdk, .onetrust-pc-dark-filter, [class*="acsb"], [class*="cookie" i], #userwayAccessibilityIcon').forEach(el => el.remove());
            }""")
            page.wait_for_timeout(500)

            info = inspect_hero(page)
            # Capture slide dots by clicking bottom-left progress bars if present
            # First pause autoplay if pause button exists
            pause_btn = page.evaluate("""() => {
              const btns = [...document.querySelectorAll('button')];
              for (const b of btns) {
                const a = (b.getAttribute('aria-label') || '').toLowerCase();
                if (a.includes('pause')) { b.click(); return a; }
              }
              return null;
            }""")
            print(f"[{label}] Paused:", pause_btn, "controls:", len(info["controls"]))

            # Find slider indicator bar buttons (bottom-left bars)
            bar_btns = page.evaluate("""() => {
              return [...document.querySelectorAll('button')]
                .filter((b) => {
                  const r = b.getBoundingClientRect();
                  return r.left < 300 && r.top > 350 && r.top < 950 && r.height <= 24 && r.width >= 10 && r.width <= 100;
                })
                .map((b, idx) => {
                  const r = b.getBoundingClientRect();
                  return { idx, x: r.x + r.width/2, y: r.y + r.height/2, w: Math.round(r.width), h: Math.round(r.height), aria: b.getAttribute('aria-label') };
                });
            }""")
            print(f"[{label}] Found bar buttons:", bar_btns)

            # Screenshot all 3 slides using dot clicks (or natural wait fallback)
            for s_idx in range(3):
                if len(bar_btns) >= 3:
                    b = bar_btns[s_idx]
                    page.mouse.click(b["x"], b["y"])
                    page.wait_for_timeout(1200)
                else:
                    # Wait for transition / check next dot
                    page.evaluate(f"""(i) => {{
                      const bars = [...document.querySelectorAll('button')].filter(b => {{
                        const r = b.getBoundingClientRect();
                        return r.left < 350 && r.top > 300 && r.top < 950 && r.width < 120 && r.height < 40;
                      }});
                      if (bars[i]) bars[i].click();
                    }}""", s_idx)
                    page.wait_for_timeout(1500)
                path = f"reference/hero_slides/{label}-slide-{s_idx+1}.png"
                page.screenshot(path=path, clip={"x": 0, "y": 0, "width": width, "height": min(height, 900)})
                print(f"[{label}] Saved {path}")

            meta[label] = info
            ctx.close()
        browser.close()

    with open("reference/hero_slides/meta.json", "w") as f:
        json.dump(meta, f, indent=2)
    print("Done! Saved meta.json and all slide screenshots.")

if __name__ == "__main__":
    main()
