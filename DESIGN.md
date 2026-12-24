# DESIGN.md — Child & Wellness Care (Skin Laundry–Inspired Editorial Redesign)

Measured live from `https://www.skinlaundry.com/` on **2026-12-24** in headless Chrome at **1440×900** (total scroll height `7887px`) and **390×900** (total scroll height `9202px`).
Reference screenshots & raw measurements live in [`reference/`](file:///Users/shyanilmishra/Code%20-%20Tag%20Easy/childandwellnesscare/reference).

> **Strict Originality Rule:** We follow Skin Laundry's layout rhythm, type scale, spacing, button geometry, image proportions, and restrained editorial motion. We do **not** copy any logo, photo, copy, code, or font file from the reference.

---

## 1. Typography

### Measured Reference Fonts (Proprietary / Paid)
Detected via `document.fonts` & `@font-face` rules:
- **Display / Headings:** `Apris` (custom loaded woff2: `300 Light`, `400 Regular`, plus italics). Characterized by delicate low-to-moderate contrast strokes, tall x-height, sharp refined serifs, and ultra-tight leading (`1.03`).
- **Body / UI / Buttons / Nav:** `articulat-cf` (Adobe Fonts: `400 Regular`, `500 Medium`, `700 Bold`). Clean neo-grotesque sans with open bowls and calm clinical clarity.

### Closest Free Google Fonts Replacement (To Load via `next/font/google`)
| Role | Measured Reference | Replacement (Google Fonts) | Weights | Notes |
| --- | --- | --- | --- | --- |
| Display / Serif (`--font-display`) | `Apris` | **`Cormorant Garamond`** | `300`, `400`, `500` (normal + italic) | Closest free editorial serif in stroke delicacy, light-weight elegance, and tight headline proportion. |
| Body / UI Sans (`--font-sans`) | `articulat-cf` | **`DM Sans`** | `400`, `500`, `600`, `700` | Clean geometric-humanist sans matching `articulat-cf`'s calm proportions at 12–16px. |

### Measured Type Scale (390px vs 1440px)
| Element | Font Role | 1440px Desktop | 390px Mobile | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- | --- |
| Announcement bar | Sans | `14px` | `14px` | `400` | `21px` (`1.5`) | `normal` |
| Nav links | Sans | `14px–16px` | Drawer | `400` | `21px–24px` | `normal` |
| Header CTA (`Book Now`) | Sans | `14px` | `14px` | `400` | `1` | `normal` |
| **H1 (Hero headline)** | Serif | **`48px`** | **`42px`** | **`300`** | **`49.44px` / `43.26px` (`1.03`)** | `normal` |
| **H2 (Section headings)** | Serif | **`36px`** | **`36px`** | **`300`** | **`37.08px` (`1.03`)** | `normal` |
| **H3 (Card / sub-headings)** | Sans | **`18px`** | **`16px–18px`** | **`700`** | **`21.6px` (`1.2`)** | `normal` |
| **Body / Subtitle** | Sans | **`16px`** | **`16px`** | `400` | **`24px` (`1.5`)** | `normal` |
| **Microcopy / Card text** | Sans | **`12px`** | **`12px`** | `400` | **`18px` (`1.5`)** | `normal` |
| **Primary / Secondary Buttons** | Sans | **`16px`** | **`16px`** | `400` | `1` | `normal` |
| **Filter pills** | Sans | **`14px`** | **`14px`** | `400` | `1` | `normal` |

> Note: Keep body lines under 75 characters. No random single-word accent styling inside headlines. No unnecessary all-caps eyebrow labels above headings.

---

## 2. Color System (Zero Black, Zero Brown)

Every dark brown/black surface from Skin Laundry is replaced strictly with **Clinic Navy `#143A5A`**. Light surfaces alternate cleanly between **White `#FFFFFF`**, **Soft Sky `#EAF5F8`**, and **Soft Blush `#FDF1EC`**.

| Reference Role (Skin Laundry) | Measured Reference Value | Clinic Token | Clinic Hex | Usage |
| --- | --- | --- | --- | --- |
| Primary Dark (espresso-black) | `rgb(26, 19, 18)` (`#1A1312`) | `--color-navy` | **`#143A5A`** | Dark sections, footer, primary dark buttons, body/heading ink on light |
| Rich Dark Band (warm brown) | `rgb(94, 50, 23)` (`#5E3217`) | `--color-navy` | **`#143A5A`** | Split showcase band, 4-col feature band, dark feature band (unified calm navy — zero black/brown) |
| Secondary Dark (deep mahogany) | `rgb(60, 32, 29)` (`#3C201D`) | `--color-navy-deep` | **`#143A5A`** (with subtle `1px` white/15% hairline rules) | Footer |
| Warm Cream Surface | `rgb(246, 237, 228)` (`#F6EDE4`) | `--color-blush` | **`#FDF1EC`** | Reviews carousel, locations cards, membership/journey split band |
| Crisp White Surface | `rgb(255, 255, 255)` (`#FFFFFF`) | `--color-white` | **`#FFFFFF`** | Sticky header, blog split band, light buttons on dark |
| Soft Tint Alternate | *(brand balance)* | `--color-sky` | **`#EAF5F8`** | Announcement bar (calm pediatric alternative to neon lime), subtle alternating surfaces |
| Accent Heading on Dark | `rgb(231, 180, 143)` (`#E7B48F`) | `--color-sky-text` | **`#EAF5F8`** / **`#FFFFFF`** | High-contrast light editorial serif headings on `#143A5A` |
| Thin Accent Bar / Underline | `rgb(205, 247, 101)` (`#CDF765`) | `--color-accent-rule` | **`#BFE3F5`** (on navy) / **`#143A5A`** (on light) | Crisp `2px` editorial rule under key headings (no neon lime) |
| Muted Body Text (on light) | *(WCAG AA on white/blush)* | `--color-muted` | **`#355570`** | Secondary captions, addresses, dates (>7:1 contrast on white) |

> **Decision Flag for Approval:** Skin Laundry uses neon lime (`#CDF765`) for the top announcement bar and thin heading underline. For a calm pediatric & family clinic, we propose **`#EAF5F8` Pale Sky** with `#143A5A` navy text for the announcement bar (plus a `#BFE3F5` `2px` underline rule on navy sections). Confirm if you prefer `#FDF1EC` blush or `#1C8C8C` teal instead.

---

## 3. Spacing, Layout Rhythm, Radii & Buttons

### Chrome Heights
- **Announcement bar:** `45px` height desktop & mobile, centered `14px` text
- **Header:** `72px` height desktop (`56px` mobile), sticky top white bar, single row:
  - Left: Clinic logo mark (`Child and Wellness Care`)
  - Center: Nav links (`Services`, `Vaccination`, `Doctors`, `Locations`, `Reviews`, `Journal`) — concise single-line
  - Right: Primary `Book Now` button + `Call` link (desktop) / `Book Now` + hamburger menu (mobile)
- **Fixed Mobile Bottom Bar:** `Call` · `WhatsApp` · `Book` (explicitly required; `pb-20` bottom clearance on mobile so footer never hides behind it)

### Measured Geometry & Border Radii
| Element | Border Radius | Height / Padding | Border |
| --- | --- | --- | --- |
| **Editorial photos (hero, splits, 1:1 pairs, 4-col grid)** | **`0px`** (sharp) | Full-bleed or container flush | None |
| **Primary / Secondary Buttons** | **`4px`** | `h-[52px]`, `px-8` (`0 32px`) | None (solid fill) or `1px` |
| **Header `Book Now` Button** | **`3.5px`** (`rounded-[4px]`) | `h-[46px]` desktop (`px-7`), `h-[39px]` mobile (`px-6`) | None |
| **Filter Pills (Locations tabs)** | **`20px`** (`rounded-full`) | `h-[40px]`, `px-4` (`0 16px`) | `1px solid #143A5A` |
| **Location Carousel Cards** | **`8px`** | Card image flush top, content below + bottom full-width `#143A5A` `Book Now` button (`h-[46px]`) | None |
| **Appointment Form Inputs** | **`4px`** | `h-[48px]`, `px-4` | `1px solid #143A5A/25` |

### No Extras Rule
- **No** 3D WebGL objects, floating spheres, or tilted cards.
- **No** glassmorphism / backdrop-blur card effects.
- **No** extra decorative gradients or soft drop shadows (only a subtle neutral bottom scrim on full-bleed hero/banner photography where white text needs WCAG contrast).
- **No** emoji in UI copy.

### Motion Principles
- Calm, restrained transitions only: smooth image crossfade / slide indicator on hero if multi-slide, gentle `250ms` hover opacity/button transition, smooth carousel horizontal scroll, and accordion/filter pill state transitions. Respect `prefers-reduced-motion`.

---

## 4. Measured Image Proportions & Complete Media Plan

### Measured Ratios from Skin Laundry
| Slot | Desktop Measured (`1440px`) | Desktop Ratio | Mobile Measured (`390px`) | Mobile Ratio | Target Asset Ratio |
| --- | --- | --- | --- | --- | --- |
| Hero (full-bleed) | `1440 × 800` | `1.80:1` (~16:9) | `390 × 500` | `0.78:1` (~3:4) | **`16:9`** desktop / **`3:4`** mobile |
| Split Feature (dark/navy band) | `657 × 807` | `0.81:1` (~4:5) | `328 × 403` | `0.81:1` (~4:5) | **`4:5`** portrait |
| Square Paired Cards (Reviews/Evidence) | `445 × 445` | `1.00:1` (1:1) | `290 × 290` | `1.00:1` (1:1) | **`1:1`** square |
| 50/50 Split — Right Image | `720 × 608` | `1.18:1` (~6:5) | `392 × 392` | `1.00:1` (1:1) | **`4:3` / `1:1`** |
| 4-Column Portrait Cards (navy band) | `314 × 361` | `0.87:1` (~4:5) | `360 × 414` | `0.87:1` (~4:5) | **`4:5`** portrait |
| Wide Full-Bleed Atmospheric Banner | `1440 × 917` | `1.57:1` (~3:2) | `390 × 571` | `0.68:1` | **`3:2`** desktop |
| 50/50 Split — Left Image | `720 × 601` | `1.20:1` (~6:5) | `392 × 392` | `1.00:1` (1:1) | **`4:3` / `1:1`** |

### A. Real Clinic Photos Audited (`public/images/audit.json`) — Never AI-Altered
| File | Dimensions | Ratio | Usage / Status |
| --- | --- | --- | --- |
| `OPD-2.jpg` | `1600 × 1624` | `0.99` | Sharp real clinic photo — Dr. Sovana Hoque examining a baby. Ideal for **1:1 / 4:5** real-care slot. |
| `roland-samuel-12.jpg` | `1600 × 1624` | `0.99` | Sharp real clinic photo — Dr. Sovana Hoque with smiling toddler. Ideal for **1:1 / 4:5** real-care slot. |
| `Newtown-2.jpg` | `1600 × 1624` | `0.99` | Sharp real clinic photo — Dr. Sovana Hoque providing neonatal care. Ideal for **1:1** clinical trust slot. |
| `Child-Care-01.jpg` | `980 × 980` | `1.00` | Good resolution — Dr. Sovana Hoque beside growth chart. Usable for **1:1** card. |
| `Child-Care-02.jpg` | `980 × 980` | `1.00` | Good resolution — Dr. Sovana Hoque with baby. Usable for **1:1** card. |
| `Child-Care-03.jpg` | `980 × 980` | `1.00` | Good resolution — Dr. Sovana Hoque with mother & swaddled baby. Usable for **1:1** card. |
| `Mam.png` | `1000 × 562` | `1.78` | Good resolution — Dr. Sovana Hoque with parents & newborn. |
| `SB-MAM.jpg` | `580 × 698` | `0.83` | Moderate resolution — Dr. Sovana Hoque in OT holding newborn. |
| **`Subhana-Mam.jpg`** | **`400 × 400`** | `1.00` | **LOW RES — TODO:** Ask clinic for high-res original portrait of Dr. Sovana Hoque. Keep un-stretched (`max-w-[400px]` or framed cleanly). |
| **`Sir.jpg`** | **`400 × 400`** | `1.00` | **LOW RES — TODO:** Ask clinic for high-res original portrait of Dr. Murshed Alam. Keep un-stretched. |
| `Best-Child-Specialist-in-Kolkata.png` | `1536 × 1024` | `1.50` | Real blog cover — sharp `3:2`. |
| `ChatGPT-Image-Jun-23-2026-12_03_17-PM.png` | `1600 × 780` | `2.05` | Real blog cover. |
| `image_2026-02-09_151919321.png` | `600 × 400` | `1.50` | Real blog cover (moderate resolution). |
| `Airbrush-IMAGE-ENHANCER-...png` | `873 × 286` | `3.05` | Real clinic logo mark. |

### B. New Editorial Images to Generate (`public/images/editorial/`)
> **Status (2026-12-24):** Image generation returned a server capacity error (`HTTP 503 UNAVAILABLE: No capacity available for model gemini-nano-banana-3`). Prompts are ready below; once capacity is available, generate at `16:9` / `3:4` / `3:2` and crop portrait slots cleanly to exact `4:5` with `sharp` into `public/images/editorial/`.

All styled in bright natural daylight, soft white and pale sky-blue (`#EAF5F8`) palette, calm editorial photography featuring Indian families, zero text/logos/watermarks. **Must include a subtle `"Representative image"` caption wherever visitors could mistake them for actual patients, staff, or rooms.**

| File | Target Aspect Ratio | Intended Section | Status | Label Required |
| --- | --- | --- | --- | --- |
| `hero-desktop.png` | `16:9` | Hero (desktop full-bleed) | Pending (503 capacity) | `Representative image` |
| `hero-mobile.png` | `3:4` | Hero (mobile full-bleed) | Pending (503 capacity) | `Representative image` |
| `newborn-care.png` | `4:5` (generate `3:4`, crop `4:5`) | 4-Col Care Grid & Split Feature | Pending (503 capacity) | `Representative image` |
| `vaccination.png` | `4:5` (generate `3:4`, crop `4:5`) | 4-Col Care Grid | Pending (503 capacity) | `Representative image` |
| `nutrition.png` | `4:5` (generate `3:4`, crop `4:5`) | 4-Col Care Grid | Pending (503 capacity) | `Representative image` |
| `adult-care.png` | `4:5` (generate `3:4`, crop `4:5`) | 4-Col Care Grid | Pending (503 capacity) | `Representative image` |
| `wide-banner.png` | `3:2` | Full-Bleed Atmospheric Banner | Pending (503 capacity) | `Representative image` |

---

## 5. Section-by-Section Mapping (Skin Laundry → Child & Wellness Care)

| # | Skin Laundry Reference Section (Measured) | Height (Desktop) | Ref BG | Clinic Section Replacing It | Clinic BG | Real Data / Media Source |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Announcement Bar | `45px` | Lime `#CDF765` | Quick Info Bar: Newtown Pediatric & Family Clinic · Call / Appointment | `#EAF5F8` | `CLINIC_CONFIG` (TODO: confirm clinic hours to show here) |
| 1 | Sticky Header + `Book Now` | `72px` | `#FFFFFF` | Sticky Header: Logo, nav links (`Services`, `Doctors`, `Vaccination`, `Locations`, `Reviews`, `Journal`), `Book Now` | `#FFFFFF` | `CLINIC_CONFIG.logo`, anchor links |
| 2 | Full-Bleed Hero (`1440×800`, H1 bottom-left, white `4px` CTA) | `800px` | Photo | Full-Bleed Hero: "Compassionate care for your child & family" + `Book Appointment` & `Call Clinic` | Photo (`hero-desktop.png` / `hero-mobile.png`) | Editorial generated hero + subtle `"Representative image"` note |
| 3 | Split Feature (left `4:5` portrait image, right serif H2 + underline + white CTA) | `735px` | Brown `#5E3217` | **Care Philosophy & Real Clinic Spotlight** — Dr. Sovana Hoque & Pediatric Services intro + `Explore Services` | Navy `#143A5A` | Real photo `OPD-2.jpg` (`1600×1624`), scraped intro copy |
| 4 | Centered Heading + Paired `1:1` Showcase Carousel + Dark CTA | `1031px` | Cream `#F6EDE4` | **Meet Our Doctors** (real doctors side-by-side in crisp editorial `1:1` cards + credentials, focus areas) — followed by **Patient Reviews** (`4.9★ · 395 Google reviews`, 5 verbatim reviews) | Blush `#FDF1EC` | Real `Subhana-Mam.jpg` & `Sir.jpg` (TODO high-res), verbatim `GOOGLE_REVIEWS` |
| 5 | Heading + Filter Pills (`rounded-full`) + Horizontal Location Cards w/ full-width dark `Book Now` | `873px` | `#FFFFFF` | **Our Clinic & Chambers** — interactive filter pills (`All`, `Newtown`, `Baguiati`, `Dumdum`, `Rajarhat`) + chamber cards with address, schedule, click-to-load map & `Book Now` | `#FFFFFF` | `CHAMBERS` (5 real locations + TODO flags) |
| 6 | Centered Heading + Wide Media Stage + White CTA | `~850px` | Brown `#5E3217` | **Urgent & Emergency Pediatric Care** — clear signs (High Fever, Breathing Trouble, Injuries, Allergies) + real clinic care photo + immediate `Call Now` CTA | Navy `#143A5A` | `URGENT_SIGNS`, `CLINIC_CONFIG.phones`, `Newtown-2.jpg` |
| 7 | 50/50 Split (text left + dark CTA, right `6:5`/`1:1` image) | `608px` | Cream `#F6EDE4` | **WHO & IAP Vaccination Centre** — Core & Additional vaccines list, cold chain compliance, digital records + `View Schedule` / `Book Vaccine` | Blush `#FDF1EC` | `VACCINES_CORE`, `VACCINES_ADDITIONAL`, `VACCINATION_PILLARS`, real `Child-Care-02.jpg` |
| 8 | Centered Serif Heading + Underline + 4-Col `4:5` Portrait Grid + White CTA | `816px` | Brown `#5E3217` | **Four Pillars of Care** — 4 crisp `0px`-radius `4:5` cards: Newborn Care · Vaccination · Growth & Nutrition · Adult Medicine | Navy `#143A5A` | 4 generated editorial images (`newborn-care.png`, `vaccination.png`, `nutrition.png`, `adult-care.png`) labeled `"Representative image"` |
| 9 | Full-Bleed `3:2` Banner (bottom-left serif H2 + short line + white CTA) | `720–900px` | Photo | **A Calm Space for Growing Families** — Consultation room banner leading smoothly into appointment booking | Photo (`wide-banner.png`) | Generated editorial `wide-banner.png` (`3:2`), `"Representative image"` note |
| 10 | 50/50 Split (left `6:5` image, right serif H2 + copy + dark CTA) | `601px` | `#FFFFFF` | **Health Journal & Parent Guides** — Latest 3 real clinic blog posts + featured guide image | `#FFFFFF` | `BLOG_POSTS` (3 real articles & covers) |
| 11 | *(Added per brief)* Booking Section | Auto | `#EAF5F8` | **Book an Appointment** — Real validated form: Name, Phone, Doctor, Consultation Type, Message (NEVER fakes success without real submission endpoint!) | `#EAF5F8` | Clearly flags submission endpoint TODO / offers direct WhatsApp or phone fallback |
| 12 | Compact Dark Footer (logo, hairline divider, inline links, copyright) | `216px+` | Mahogany `#3C201D` | **Footer** — Logo, inline nav links, clinic address, emails, phone numbers, social links, copyright | Navy `#143A5A` | `CLINIC_CONFIG` |

---

## 6. Open TODOs (For Clinic Confirmation Before Launch)

1. **Phone numbers** (`src/config/clinic.ts`): Confirm official primary booking number and which number has WhatsApp enabled — website lists `8017315512` & `7076288135`, Google Business Profile lists `9007046904`.
2. **Primary clinic hours:** Days and consultation hours for `Child and Wellness Care` (BMC-276, Noapara, Hatiara, Newtown) are not listed on the live website.
3. **Apollo Clinic Baguiati address discrepancy:** Live site text says `Identity, Jessore Rd, Amarpalli, South Dumdum, 700055`, while its embedded Google Map points to `Krishnapur, Narayantala, Kolkata, 700101`.
4. **High-resolution doctor portraits:** `Subhana-Mam.jpg` (Dr. Sovana Hoque) and `Sir.jpg` (Dr. Murshed Alam) are both `400×400px`. Request original high-res vertical portraits (`>= 800×1000px`).
5. **Appointment form backend endpoint:** Confirm backend API / email service / Formspree / WhatsApp handoff URL so the form submits genuinely (never fake a success message).
6. **Announcement bar accent color & copy:** Confirm `#EAF5F8` calm pale-blue bar (vs `#FDF1EC` blush or `#1C8C8C` teal) and preferred short announcement message.
7. **Inner page URLs & Instagram:** Confirm live URLs for `/about-us/`, `/gallery/`, `/contact/`, and whether the clinic has an active Instagram handle.
