import json
import os
from playwright.sync_api import sync_playwright

os.makedirs("reference", exist_ok=True)
URL = "https://www.skinlaundry.com/"

INSPECT_SCROLL_JS = """() => {
  const candidates = [...document.querySelectorAll('*')].filter((el) => {
    const s = getComputedStyle(el);
    return (s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 200;
  }).map((el) => ({
    tag: el.tagName,
    id: el.id,
    className: (el.className || '').toString().slice(0, 120),
    scrollHeight: el.scrollHeight,
    clientHeight: el.clientHeight,
    overflowY: getComputedStyle(el).overflowY
  }));
  return {
    docScrollH: document.documentElement.scrollHeight,
    docClientH: document.documentElement.clientHeight,
    bodyScrollH: document.body.scrollHeight,
    bodyOverflow: getComputedStyle(document.body).overflow,
    htmlOverflow: getComputedStyle(document.documentElement).overflow,
    candidates
  };
}"""

EXTRACT_ALL_JS = """() => {
  const sOf = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      text: (el.innerText || el.getAttribute('alt') || '').trim().replace(/\\s+/g, ' ').slice(0, 120),
      font: s.fontFamily,
      size: s.fontSize,
      weight: s.fontWeight,
      line: s.lineHeight,
      spacing: s.letterSpacing,
      transform: s.textTransform,
      color: s.color,
      bg: s.backgroundColor,
      border: s.border,
      radius: s.borderRadius,
      padding: s.padding,
      gap: s.gap,
      display: s.display,
      w: Math.round(r.width),
      h: Math.round(r.height),
      ratio: r.height > 0 ? +(r.width / r.height).toFixed(2) : null
    };
  };

  // Find scrollable main container
  let scroller = document.documentElement;
  let maxScroll = document.documentElement.scrollHeight;
  for (const el of document.querySelectorAll('*')) {
    const s = getComputedStyle(el);
    if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > maxScroll) {
      scroller = el;
      maxScroll = el.scrollHeight;
    }
  }
  const topY = scroller === document.documentElement ? window.scrollY : scroller.scrollTop;

  // Color palette counts
  const bgCounts = {};
  const textCounts = {};
  for (const el of document.querySelectorAll('section, div, a, button, footer, p, h1, h2, h3')) {
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 16) continue;
    const s = getComputedStyle(el);
    if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent') {
      bgCounts[s.backgroundColor] = (bgCounts[s.backgroundColor] || 0) + 1;
    }
    if (['h1','h2','h3','p','a','button'].includes(el.tagName.toLowerCase())) {
      textCounts[s.color] = (textCounts[s.color] || 0) + 1;
    }
  }

  // Distinct sections
  const sections = [...document.querySelectorAll('section')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 200 && r.height > 60;
    })
    .map((el, i) => {
      const st = sOf(el);
      const r = el.getBoundingClientRect();
      const headings = [...el.querySelectorAll('h1, h2, h3')].slice(0, 4).map((h) => ({
        tag: h.tagName.toLowerCase(),
        text: (h.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 90),
        font: getComputedStyle(h).fontFamily,
        size: getComputedStyle(h).fontSize,
        weight: getComputedStyle(h).fontWeight,
        line: getComputedStyle(h).lineHeight,
        spacing: getComputedStyle(h).letterSpacing,
        color: getComputedStyle(h).color,
      }));
      const btns = [...el.querySelectorAll('a, button')]
        .filter((b) => {
          const br = b.getBoundingClientRect();
          const bs = getComputedStyle(b);
          return br.width > 50 && br.height > 28 && (bs.backgroundColor !== 'rgba(0, 0, 0, 0)' || bs.borderWidth !== '0px');
        })
        .slice(0, 4)
        .map((b) => ({
          text: (b.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 50),
          font: getComputedStyle(b).fontFamily,
          size: getComputedStyle(b).fontSize,
          weight: getComputedStyle(b).fontWeight,
          color: getComputedStyle(b).color,
          bg: getComputedStyle(b).backgroundColor,
          radius: getComputedStyle(b).borderRadius,
          padding: getComputedStyle(b).padding,
          border: getComputedStyle(b).border,
          h: Math.round(b.getBoundingClientRect().height),
        }));
      const imgs = [...el.querySelectorAll('img')]
        .filter((img) => img.getBoundingClientRect().width > 80)
        .slice(0, 8)
        .map((img) => {
          const ir = img.getBoundingClientRect();
          return {
            alt: (img.alt || '').slice(0, 50),
            w: Math.round(ir.width),
            h: Math.round(ir.height),
            ratio: ir.height > 0 ? +(ir.width / ir.height).toFixed(2) : null,
            radius: getComputedStyle(img).borderRadius,
          };
        });
      return {
        index: i,
        absY: Math.round(r.top + topY),
        w: st.w,
        h: st.h,
        bg: st.bg,
        padding: st.padding,
        headings,
        btns,
        imgs,
        preview: (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 140),
      };
    });

  // Top bars & announcement
  const topEls = [...document.querySelectorAll('div, header, a, p')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.top >= -5 && r.top < 140 && r.width > 600 && r.height >= 24 && r.height <= 90;
    })
    .slice(0, 10)
    .map((el) => {
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        text: (el.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 90),
        top: Math.round(r.top),
        h: Math.round(r.height),
        bg: s.backgroundColor,
        color: s.color,
        font: s.fontFamily,
        size: s.fontSize,
        weight: s.fontWeight,
      };
    });

  // Footer info
  const footer = document.querySelector('footer');
  const footerInfo = footer ? sOf(footer) : null;

  // All buttons/CTAs
  const ctas = [...document.querySelectorAll('a, button')]
    .filter((b) => {
      const r = b.getBoundingClientRect();
      const s = getComputedStyle(b);
      return r.width > 60 && r.height >= 32 && r.height <= 70 && s.backgroundColor !== 'rgba(0, 0, 0, 0)' && s.backgroundColor !== 'transparent';
    })
    .slice(0, 15)
    .map(sOf);

  const loadedFonts = [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight} ${f.style}`);

  const topBg = Object.entries(bgCounts).sort((a,b) => b[1]-a[1]).slice(0, 18);
  const topTxt = Object.entries(textCounts).sort((a,b) => b[1]-a[1]).slice(0, 12);

  return {
    totalScrollHeight: maxScroll,
    loadedFonts: [...new Set(loadedFonts)],
    topBars: topEls,
    topBgColors: topBg,
    topTextColors: topTxt,
    sectionsCount: sections.length,
    sections,
    ctas,
    footerInfo,
    h1s: [...document.querySelectorAll('h1')].slice(0, 6).map(sOf),
    h2s: [...document.querySelectorAll('h2')].slice(0, 12).map(sOf),
    h3s: [...document.querySelectorAll('h3')].slice(0, 10).map(sOf),
    ps: [...document.querySelectorAll('p')].filter(p => p.innerText.trim().length > 25).slice(0, 10).map(sOf),
  };
}"""

def main():
    summary = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--disable-blink-features=AutomationControlled"],
        )
        for width in [1440, 390]:
            ctx = browser.new_context(viewport={"width": width, "height": 900}, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(URL, wait_until="domcontentloaded", timeout=90000)
            page.wait_for_timeout(7000)
            info = page.evaluate(INSPECT_SCROLL_JS)
            print(f"[{width}] scroll info:", json.dumps(info, indent=2))

            # Scroll via the actual scrollable container or remove overflow lock to capture full page
            max_h = max([info["docScrollH"], info["bodyScrollH"]] + [c["scrollHeight"] for c in info["candidates"]])
            if info["candidates"]:
                # Hide cookie/a11y floating badges just for cleaner reading? No, keep real screenshot.
                # Capture bands by scrolling the deepest/tallest scrollable candidate
                target = max(info["candidates"], key=lambda c: c["scrollHeight"])
                print(f"[{width}] Using scroller {target['tag']} #{target['id']} .{target['className']} ({target['scrollHeight']}px)")
                scroll_js = """(y) => {
                  let sc = document.documentElement;
                  let max = 0;
                  for (const el of document.querySelectorAll('*')) {
                    const s = getComputedStyle(el);
                    if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > max) {
                      sc = el; max = el.scrollHeight;
                    }
                  }
                  sc.scrollTop = y;
                  return { y: sc.scrollTop, h: sc.scrollHeight };
                }"""
                # Step through entire page to load lazy images
                total = target["scrollHeight"]
                cur = 0
                while cur < total:
                    page.evaluate(scroll_js, cur)
                    page.wait_for_timeout(250)
                    cur += 800
                page.evaluate(scroll_js, 0)
                page.wait_for_timeout(800)

                if width == 1440:
                    num_bands = min(14, max(6, total // 850))
                    step = max(800, int((total - 900) / max(1, num_bands - 1)))
                    for i in range(num_bands):
                        y = min(total - 900, i * step)
                        page.evaluate(scroll_js, y)
                        page.wait_for_timeout(500)
                        page.screenshot(path=f"reference/1440-scroll-{i:02d}.png", full_page=False)
                    print(f"[1440] Saved {num_bands} band screenshots.")
                else:
                    for i in range(6):
                        y = min(total - 900, int(i * (total - 900) / 5))
                        page.evaluate(scroll_js, y)
                        page.wait_for_timeout(450)
                        page.screenshot(path=f"reference/390-scroll-{i:02d}.png", full_page=False)
                    print("[390] Saved 6 mobile scroll screenshots.")

                # Extract full styles
                page.evaluate(scroll_js, 0)
                page.wait_for_timeout(400)
                summary[str(width)] = page.evaluate(EXTRACT_ALL_JS)

                # Also expand body height temporarily so we get a true full-page screenshot at reference/{width}.png
                page.evaluate("""() => {
                  let sc = null, max = 0;
                  for (const el of document.querySelectorAll('*')) {
                    const s = getComputedStyle(el);
                    if ((s.overflowY === 'auto' || s.overflowY === 'scroll') && el.scrollHeight > max) {
                      sc = el; max = el.scrollHeight;
                    }
                  }
                  if (sc) {
                    sc.style.overflow = 'visible';
                    sc.style.height = 'auto';
                    sc.style.maxHeight = 'none';
                  }
                  document.documentElement.style.overflow = 'visible';
                  document.documentElement.style.height = 'auto';
                  document.body.style.overflow = 'visible';
                  document.body.style.height = 'auto';
                }""")
                page.wait_for_timeout(800)
                page.screenshot(path=f"reference/{width}.png", full_page=True)
            else:
                summary[str(width)] = page.evaluate(EXTRACT_ALL_JS)
                page.screenshot(path=f"reference/{width}.png", full_page=True)

            ctx.close()
        browser.close()

    with open("reference/summary.json", "w") as f:
        json.dump(summary, f, indent=2)
    print("Done! Saved reference/summary.json")

if __name__ == "__main__":
    main()
