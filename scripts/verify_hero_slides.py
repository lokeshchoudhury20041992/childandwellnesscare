import os
from playwright.sync_api import sync_playwright

os.makedirs("verify/hero", exist_ok=True)
URL = "http://localhost:3000/"

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome", headless=True)
        for label, w, h in [("desktop", 1440, 900), ("tablet", 768, 1024), ("mobile", 390, 844)]:
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(URL, wait_until="networkidle", timeout=60000)
            page.wait_for_timeout(1200)
            # Pause autoplay first
            pause = page.locator("button[aria-label*='Pause hero' i]")
            if pause.count() > 0:
                pause.first.click()
                page.wait_for_timeout(300)

            for idx in range(3):
                tab = page.locator(f"button[aria-label^='Show slide {idx+1}:']")
                if tab.count() > 0:
                    tab.first.click()
                    page.wait_for_timeout(900)
                page.screenshot(path=f"verify/hero/{label}-slide-{idx+1}.png", full_page=False)
                print(f"Saved verify/hero/{label}-slide-{idx+1}.png")
            ctx.close()
        browser.close()

if __name__ == "__main__":
    main()
