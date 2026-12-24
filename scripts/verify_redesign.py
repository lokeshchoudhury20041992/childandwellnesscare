import json
import os
from playwright.sync_api import sync_playwright

os.makedirs("verify", exist_ok=True)
URL = "http://localhost:3000/"

def main():
    results = {}
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        for width in [1440, 390]:
            ctx = browser.new_context(viewport={"width": width, "height": 900}, device_scale_factor=1)
            page = ctx.new_page()
            console_errors = []
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda err: console_errors.append(str(err)))

            page.goto(URL, wait_until="networkidle", timeout=60000)
            page.wait_for_timeout(1200)
            page.screenshot(path=f"verify/{width}-hero.png", full_page=False)

            # Scroll through to trigger all lazy images
            total_h = page.evaluate("document.body.scrollHeight")
            for y in range(0, total_h + 700, 700):
                page.evaluate(f"window.scrollTo(0, {y})")
                page.wait_for_timeout(180)
            page.evaluate("window.scrollTo(0, 0)")
            page.wait_for_timeout(800)

            page.screenshot(path=f"verify/{width}-full.png", full_page=True)

            # Save key band shots on desktop
            if width == 1440:
                total_h = page.evaluate("document.body.scrollHeight")
                for i, frac in enumerate([0.12, 0.25, 0.42, 0.56, 0.69, 0.84, 0.96]):
                    page.evaluate(f"window.scrollTo(0, {int(total_h * frac)})")
                    page.wait_for_timeout(350)
                    page.screenshot(path=f"verify/1440-band-{i+1}.png", full_page=False)
                page.evaluate("window.scrollTo(0, 0)")

            metrics = page.evaluate("""() => {
              const h1 = document.querySelector('h1');
              const h2 = document.querySelector('h2');
              const btn = document.querySelector('.sl-btn-navy, .sl-btn-white');
              const imgs = [...document.querySelectorAll('img')];
              const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
              const fonts = [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight}`);
              const s = (el) => el ? { font: getComputedStyle(el).fontFamily, size: getComputedStyle(el).fontSize, weight: getComputedStyle(el).fontWeight, line: getComputedStyle(el).lineHeight, radius: getComputedStyle(el).borderRadius, h: Math.round(el.getBoundingClientRect().height) } : null;
              return {
                scrollH: document.body.scrollHeight,
                overflowX: document.documentElement.scrollWidth > window.innerWidth,
                scrollW: document.documentElement.scrollWidth,
                innerW: window.innerWidth,
                imgCount: imgs.length,
                brokenImgs,
                loadedFonts: [...new Set(fonts)],
                h1: s(h1),
                h2: s(h2),
                btn: s(btn),
              };
            }""")
            metrics["consoleErrors"] = console_errors
            results[str(width)] = metrics
            ctx.close()
        browser.close()

    with open("verify/metrics.json", "w") as f:
        json.dump(results, f, indent=2)
    print(json.dumps(results, indent=2))

if __name__ == "__main__":
    main()
