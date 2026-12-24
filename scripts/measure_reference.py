import json
import os
from playwright.sync_api import sync_playwright

os.makedirs("reference", exist_ok=True)

URL = "https://www.skinlaundry.com/"

EXTRACT_JS = """() => {
  const toStyle = (el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      text: (el.innerText || el.getAttribute('alt') || '').trim().replace(/\\s+/g, ' ').slice(0, 100),
      className: (el.className && typeof el.className === 'string') ? el.className.slice(0, 100) : '',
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
      margin: s.margin,
      gap: s.gap,
      display: s.display,
      x: Math.round(r.x),
      y: Math.round(r.y + window.scrollY),
      w: Math.round(r.width),
      h: Math.round(r.height),
      ratio: r.height > 0 ? +(r.width / r.height).toFixed(2) : null
    };
  };

  const pick = (sel, limit = 20) =>
    [...document.querySelectorAll(sel)]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      })
      .slice(0, limit)
      .map(toStyle);

  const loadedFonts = [...document.fonts]
    .filter((f) => f.status === 'loaded')
    .map((f) => ({ family: f.family, weight: f.weight, style: f.style }));

  const uniqueFonts = [];
  const seen = new Set();
  for (const f of loadedFonts) {
    const key = `${f.family}|${f.weight}|${f.style}`;
    if (!seen.has(key)) {
      seen.add(key);
      uniqueFonts.push(f);
    }
  }

  // Root CSS variables
  const cssVars = {};
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules || []) {
        if (rule.selectorText === ':root' && rule.style) {
          for (const prop of rule.style) {
            if (prop.startsWith('--')) {
              cssVars[prop] = rule.style.getPropertyValue(prop).trim();
            }
          }
        }
      }
    } catch (e) {}
  }

  // Top-level sections inside main/body
  const sections = [...document.querySelectorAll('main > section, main > div > section, section, header, footer')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 100 && r.height > 40;
    })
    .slice(0, 35)
    .map((el) => {
      const st = toStyle(el);
      const imgs = [...el.querySelectorAll('img')]
        .filter((i) => i.getBoundingClientRect().width > 40)
        .slice(0, 6)
        .map((i) => {
          const ir = i.getBoundingClientRect();
          return {
            alt: (i.alt || '').slice(0, 60),
            w: Math.round(ir.width),
            h: Math.round(ir.height),
            natW: i.naturalWidth,
            natH: i.naturalHeight,
            ratio: ir.height > 0 ? +(ir.width / ir.height).toFixed(2) : null,
            radius: getComputedStyle(i).borderRadius,
            objectFit: getComputedStyle(i).objectFit,
          };
        });
      const headings = [...el.querySelectorAll('h1, h2, h3')]
        .slice(0, 5)
        .map((h) => ({
          tag: h.tagName.toLowerCase(),
          text: (h.innerText || '').trim().replace(/\\s+/g, ' ').slice(0, 80),
          font: getComputedStyle(h).fontFamily,
          size: getComputedStyle(h).fontSize,
          weight: getComputedStyle(h).fontWeight,
        }));
      return { ...st, headings, imgs };
    });

  // Check if any font-face declarations exist
  const fontFaces = [];
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules || []) {
        if (rule.type === CSSRule.FONT_FACE_RULE) {
          fontFaces.push({
            family: rule.style.getPropertyValue('font-family'),
            weight: rule.style.getPropertyValue('font-weight'),
            style: rule.style.getPropertyValue('font-style'),
            src: rule.style.getPropertyValue('src').slice(0, 140),
          });
        }
      }
    } catch (e) {}
  }

  return {
    title: document.title,
    url: location.href,
    scrollHeight: document.body.scrollHeight,
    loadedFonts: uniqueFonts,
    fontFaces: fontFaces.slice(0, 40),
    cssVarsCount: Object.keys(cssVars).length,
    cssVarsSample: Object.fromEntries(Object.entries(cssVars).slice(0, 80)),
    elements: Object.fromEntries(
      ['body', 'header', 'nav', 'h1', 'h2', 'h3', 'h4', 'p', 'a', 'button', 'footer', 'img'].map((k) => [k, pick(k, k === 'img' ? 25 : 15)])
    ),
    sections,
  };
}"""

def dismiss_overlays(page):
    # Try common close buttons gently
    for sel in [
        "button[aria-label*='close' i]",
        "button[aria-label*='dismiss' i]",
        ".needsclick button[aria-label*='Close' i]",
        "#onetrust-accept-btn-handler",
        "button:has-text('Accept')",
        "button:has-text('No thanks')",
        "button:has-text('Maybe later')",
        "button:has-text('Close')",
    ]:
        try:
            loc = page.locator(sel).first
            if loc.is_visible(timeout=400):
                loc.click(timeout=1000)
                page.wait_for_timeout(400)
        except Exception:
            pass

def main():
    out = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--disable-blink-features=AutomationControlled"],
        )
        for width in [1440, 390]:
            context = browser.new_context(
                viewport={"width": width, "height": 900},
                device_scale_factor=1,
                user_agent=(
                    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
                    if width == 1440
                    else "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) "
                    "AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
                ),
            )
            page = context.new_page()
            print(f"[{width}] Navigating to {URL}...")
            page.goto(URL, wait_until="domcontentloaded", timeout=90000)
            page.wait_for_timeout(7000)
            try:
                page.wait_for_load_state("networkidle", timeout=10000)
            except Exception:
                pass
            dismiss_overlays(page)
            page.wait_for_timeout(1000)

            # Capture above-the-fold first
            page.screenshot(path=f"reference/{width}-hero.png", full_page=False)

            # Scroll through the page to trigger lazy images & animations
            scroll_h = page.evaluate("document.body.scrollHeight")
            y = 0
            step = 700
            for _ in range(30):
                if y > scroll_h:
                    break
                page.evaluate(f"window.scrollTo(0, {y})")
                page.wait_for_timeout(350)
                y += step
                scroll_h = page.evaluate("document.body.scrollHeight")

            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(1000)
            dismiss_overlays(page)

            # Take mid-page band screenshots at 1440 for crisp visual inspection
            if width == 1440:
                total_h = page.evaluate("document.body.scrollHeight")
                print(f"[1440] Total scrollHeight: {total_h}")
                for idx, frac in enumerate([0.15, 0.30, 0.45, 0.60, 0.75, 0.90]):
                    ty = int(total_h * frac)
                    page.evaluate(f"window.scrollTo(0, {ty})")
                    page.wait_for_timeout(600)
                    page.screenshot(path=f"reference/1440-band-{idx+1}.png", full_page=False)
                page.evaluate("window.scrollTo(0, 0)")
                page.wait_for_timeout(600)

            page.screenshot(path=f"reference/{width}.png", full_page=True)
            data = page.evaluate(EXTRACT_JS)
            out[str(width)] = data
            print(f"[{width}] Title: {data['title']}, height: {data['scrollHeight']}, fonts: {len(data['loadedFonts'])}, sections: {len(data['sections'])}")
            context.close()
        browser.close()

    with open("reference/styles.json", "w") as f:
        json.dump(out, f, indent=2)
    print("Saved reference/styles.json and screenshots.")

if __name__ == "__main__":
    main()
