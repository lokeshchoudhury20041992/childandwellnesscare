import json
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/Users/shyanilmishra/.gemini/antigravity-cli/brain/8deb7e17-b4eb-4c7d-9142-b43c03477ff3/scratch/qa")
OUT.mkdir(parents=True, exist_ok=True)
URL = "http://127.0.0.1:3099/"

with sync_playwright() as p:
    browser = p.chromium.launch(
        executable_path="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        headless=True,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"],
    )

    report = {}

    # === 1440px Desktop ===
    ctx = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    page = ctx.new_page()
    errors = []
    page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))

    page.goto(URL, wait_until="networkidle", timeout=45000)
    page.wait_for_timeout(1800)
    page.screenshot(path=str(OUT / "d_01_hero.png"))

    scroll_stops = [
        ("d_02_services.png", "#services", 400),
        ("d_03_growth_top.png", "#growth-journey", 200),
        ("d_04_growth_mid.png", "#growth-journey", 950),
        ("d_05_doctors.png", "#doctors", 0),
        ("d_06_vaccination.png", "#vaccination", 0),
        ("d_07_urgent.png", "#urgent-care", 0),
        ("d_08_reviews.png", "#reviews", 0),
        ("d_09_chambers.png", "#chambers", 0),
        ("d_10_blog.png", "#blog", 0),
        ("d_11_form.png", "#book-appointment", 0),
    ]
    for fname, sel, offset in scroll_stops:
        page.evaluate(f"""() => {{
          const el = document.querySelector('{sel}');
          if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + {offset} - 60);
        }}""")
        page.wait_for_timeout(950)
        page.screenshot(path=str(OUT / fname))

    # Footer
    page.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "d_12_footer.png"))

    # Check images, overflow, maps not loaded initially, form test
    audit_d = page.evaluate("""() => {
      const brokenImgs = [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src);
      const totalImgs = document.querySelectorAll('img').length;
      const iframes = [...document.querySelectorAll('iframe')].map(f => f.src);
      const canvases = document.querySelectorAll('canvas').length;
      const hostingerLinks = [...document.querySelectorAll('a[href]')].filter(a => /hostingersite/i.test(a.href)).map(a => a.href);
      return {
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        scrollHeight: document.documentElement.scrollHeight,
        totalImgs,
        brokenImgs,
        iframesLoadedOnInit: iframes,
        canvases,
        hostingerLinks,
      };
    }""")

    # Test form validation (empty submit then valid submit shows honest NOT SENT notice)
    page.evaluate("document.querySelector('#book-appointment').scrollIntoView()")
    page.wait_for_timeout(400)
    page.click("button[type='submit']")
    page.wait_for_timeout(300)
    empty_err_count = page.locator("[role='alert']").count()
    page.fill("#appt-name", "Aarav Sen")
    page.fill("#appt-phone", "9876543210")
    page.select_option("#appt-doctor", index=1)
    page.select_option("#appt-type", "OPD at clinic")
    page.click("button[type='submit']")
    page.wait_for_timeout(300)
    not_sent_visible = page.locator("text=not sent").is_visible()
    page.screenshot(path=str(OUT / "d_13_form_notice.png"))

    # Test click-to-load map
    page.evaluate("document.querySelector('#chambers').scrollIntoView()")
    page.wait_for_timeout(400)
    page.get_by_role("button", name="Load interactive map").first.click()
    page.wait_for_timeout(500)
    iframes_after_click = page.locator("iframe").count()

    report["desktop"] = {
        **audit_d,
        "errors": errors,
        "emptyErrCount": empty_err_count,
        "notSentNoticeVisible": not_sent_visible,
        "iframesAfterMapClick": iframes_after_click,
    }
    ctx.close()

    # === 390px Mobile ===
    ctx_m = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True)
    pm = ctx_m.new_page()
    m_errors = []
    pm.on("pageerror", lambda e: m_errors.append(str(e)))
    pm.goto(URL, wait_until="networkidle", timeout=45000)
    pm.wait_for_timeout(1500)
    pm.screenshot(path=str(OUT / "m_01_hero.png"))

    for fname, sel in [("m_02_services.png", "#services"), ("m_03_growth.png", "#growth-journey"), ("m_04_doctors.png", "#doctors"), ("m_05_form.png", "#book-appointment")]:
        pm.evaluate(f"document.querySelector('{sel}').scrollIntoView()")
        pm.wait_for_timeout(900)
        pm.screenshot(path=str(OUT / fname))

    pm.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)")
    pm.wait_for_timeout(700)
    pm.screenshot(path=str(OUT / "m_06_footer.png"))

    audit_m = pm.evaluate("""() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      brokenImgs: [...document.querySelectorAll('img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src),
    })""")
    report["mobile"] = {**audit_m, "errors": m_errors}
    ctx_m.close()
    browser.close()

    (OUT / "report.json").write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))
