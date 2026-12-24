---
name: clinic-redesign
description: Redesign childandwellnesscare.com in the layout style, type scale and image proportions of skinlaundry.com. Use for any design, redesign, styling or image task on this clinic website.
---

# Clinic redesign, Skin Laundry style

## Rules
- Match the reference's layout rhythm, type scale, spacing, button shapes, image proportions and motion as closely as possible.
- Never copy its logo, photos, text, code or font files. Content and photos come from childandwellnesscare.com only.
- No black. Where the reference uses very dark brown or black, use navy #143A5A. Background white, soft tints #EAF5F8 and #FDF1EC.
- Do not invent reviews, numbers, prices or medical claims.

## Workflow (do not skip a step)
1. Install: `npm i -D playwright && npx playwright install chromium && npm i sharp`
2. Run `node scripts/measure.mjs`. Open the screenshots in `reference/` and read `reference/styles.json`.
3. Write `DESIGN.md`: fonts, sizes at 390px and 1440px, spacing, radii, section order, image ratios. Use measured values only.
4. Fonts: if the measured font is paid or custom, pick the closest free Google Font and say which.
5. Run `node scripts/images.mjs`. Look at every crop; fix any that cut a face. Never AI-alter a doctor or patient photo.
6. Build the home page only (Next.js, Tailwind), following DESIGN.md. Order: announcement bar, header, large image hero, services grid, how a visit works, doctors, image and text blocks, reviews, locations, blog, booking, footer. Reorder to match what you measured.
7. Screenshot your page at 390px and 1440px, compare side by side with `reference/`, fix the three biggest differences, and repeat twice.
