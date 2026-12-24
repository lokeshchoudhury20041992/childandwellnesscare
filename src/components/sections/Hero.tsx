"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

interface HeroSlide {
  id: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  tone: "light" | "dark";
  type: "collage" | "responsive-image";
  desktopImage?: string;
  tabletImage?: string;
  mobileImage?: string;
  imageAlt?: string;
}

/**
 * Hero slide order (updated per user request):
 * Slide 1 — Sunlit Joyful Child Portrait on Clear Sky Blue (16:9 desktop / 4:3 tablet / 9:16 mobile)
 * Slide 2 — Sculptural White Linen Macro Waves + Minimalist Stethoscope (16:9 desktop / 4:3 tablet / 9:16 mobile)
 * Slide 3 — Editorial Multi-Panel Bento Collage (responsive CSS grid + solid Navy #143A5A brand card)
 */
const HERO_SLIDES: HeroSlide[] = [
  {
    id: "sky-portrait",
    headline: "Bright, healthy beginnings for growing kids",
    body: "Well-child check-ups, WHO & IAP vaccinations, and attentive milestone guidance in a calm, welcoming clinic.",
    ctaLabel: "Explore Services",
    ctaHref: "#services",
    tone: "dark",
    type: "responsive-image",
    desktopImage: "/images/hero/slide2-desktop.jpg",
    tabletImage: "/images/hero/slide2-tablet.jpg",
    mobileImage: "/images/hero/slide2-mobile.jpg",
    imageAlt: "Joyfully smiling young Indian child in golden daylight against a clear sky-blue background",
  },
  {
    id: "linen-stethoscope",
    headline: "Unhurried clinical care under one roof",
    body: "From newborn follow-ups and emergency fever checks to adult internal medicine across Newtown & Kolkata.",
    ctaLabel: "Find a Location",
    ctaHref: "#locations",
    tone: "light",
    type: "responsive-image",
    desktopImage: "/images/hero/slide3-desktop.jpg",
    tabletImage: "/images/hero/slide3-tablet.jpg",
    mobileImage: "/images/hero/slide3-mobile.jpg",
    imageAlt: "Minimalist brushed-silver stethoscope with navy tubing resting on softly rippled white cotton linen",
  },
  {
    id: "editorial-collage",
    headline: "Gentle, attentive care for every stage of childhood",
    body: "Pediatric, neonatal, and family healthcare led by Dr.\u00A0Sovana Hoque and Dr.\u00A0Murshed Alam in Newtown, Kolkata.",
    ctaLabel: "Book Now",
    ctaHref: "#book-appointment",
    tone: "dark",
    type: "collage",
  },
];

const SLIDE_DURATION_MS = 6800;

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    if (mq.matches) setPaused(true);
    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setPaused(true);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (paused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  const current = HERO_SLIDES[activeIndex];
  const isLight = current.tone === "light";

  return (
    <section
      aria-label="Featured clinic care"
      className="relative w-full overflow-hidden bg-navy"
    >
      {/* Responsive height matching Skin Laundry:
          Mobile ~600px (vertical 9:16 framing), Tablet ~640px (4:3 framing), Desktop ~760-790px (16:9 framing) */}
      <div className="relative h-[620px] w-full sm:h-[660px] md:h-[640px] lg:h-[min(790px,calc(100vh-117px))] lg:min-h-[640px]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {slide.type === "collage" ? (
                /* Slide 1: Exact Skin Laundry multi-panel Bento Editorial Collage in crisp CSS Grid */
                <div className="grid h-full w-full grid-cols-12 grid-rows-12 gap-[4px] bg-sky-accent/55">
                  {/* Far-left tall portrait tile (mother & baby) */}
                  <div className="relative col-span-6 row-span-6 overflow-hidden md:col-span-4 md:row-span-10">
                    <Image
                      src="/images/editorial/hero-mobile.png"
                      alt="Smiling Indian mother holding her smiling baby in soft natural daylight"
                      fill
                      priority
                      loading="eager"
                      sizes="(max-width: 768px) 50vw, 34vw"
                      className="object-cover object-[50%_72%]"
                    />
                  </div>

                  {/* Center-top solid Navy brand emblem tile (replaces Skin Laundry burgundy gift card) */}
                  <div className="relative col-span-6 row-span-3 flex flex-col items-center justify-center bg-navy px-4 text-center md:col-span-4 md:row-span-5">
                    <div className="inline-flex items-center justify-center bg-white px-4 py-2 sm:px-5 sm:py-3">
                      <Image
                        src={CLINIC_CONFIG.logo.src}
                        alt={CLINIC_CONFIG.logo.alt}
                        width={160}
                        height={52}
                        priority
                        loading="eager"
                        className="h-[24px] w-auto object-contain sm:h-[34px]"
                      />
                    </div>
                    <p className="mt-2.5 text-[10px] tracking-[0.14em] text-sky-accent uppercase sm:text-[12px]">
                      Newtown &middot; Kolkata
                    </p>
                  </div>

                  {/* Top-right serene consultation room tile */}
                  <div className="relative hidden overflow-hidden md:col-span-4 md:row-span-5 md:block">
                    <Image
                      src="/images/editorial/wide-banner.png"
                      alt="Sunlit pediatric consultation room with stethoscope and wooden toys"
                      fill
                      priority
                      loading="eager"
                      sizes="34vw"
                      className="object-cover object-[70%_55%]"
                    />
                  </div>

                  {/* Center-bottom newborn care close-up */}
                  <div className="relative col-span-6 row-span-3 overflow-hidden md:col-span-4 md:row-span-7">
                    <Image
                      src="/images/editorial/newborn-care.png"
                      alt="Parent hands cradling a swaddled newborn baby's tiny feet"
                      fill
                      priority
                      loading="eager"
                      sizes="(max-width: 768px) 50vw, 34vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Bottom-right pair: Vaccination + Growth & Nutrition */}
                  <div className="relative hidden overflow-hidden md:col-span-2 md:row-span-5 md:block">
                    <Image
                      src="/images/editorial/vaccination.png"
                      alt="Calm young child on a parent's lap with a neat upper-arm bandage"
                      fill
                      loading="eager"
                      sizes="17vw"
                      className="object-cover object-[50%_25%]"
                    />
                  </div>
                  <div className="relative hidden overflow-hidden md:col-span-2 md:row-span-5 md:block">
                    <Image
                      src="/images/editorial/nutrition.png"
                      alt="Smiling Indian child eating fresh fruit at a bright table"
                      fill
                      loading="eager"
                      sizes="17vw"
                      className="object-cover object-[50%_25%]"
                    />
                  </div>

                  {/* Bottom solid navy anchor band for zero-overlap mobile headline contrast */}
                  <div className="col-span-12 row-span-6 bg-navy md:col-span-4 md:row-span-2" />
                  <div className="hidden bg-navy/95 md:col-span-4 md:row-span-2 md:block" />
                </div>
              ) : (
                /* Slides 2 & 3: Dedicated Desktop (16:9), Tablet (4:3), and Mobile (9:16) art! */
                <>
                  {/* Desktop 16:9 */}
                  <div className="relative hidden h-full w-full lg:block">
                    <Image
                      src={slide.desktopImage!}
                      alt={slide.imageAlt!}
                      fill
                      priority={idx === 0}
                      loading="eager"
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Tablet 4:3 */}
                  <div className="relative hidden h-full w-full md:block lg:hidden">
                    <Image
                      src={slide.tabletImage!}
                      alt={slide.imageAlt!}
                      fill
                      priority={idx === 0}
                      loading="eager"
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  </div>

                  {/* Mobile 9:16 */}
                  <div className="relative block h-full w-full md:hidden">
                    <Image
                      src={slide.mobileImage!}
                      alt={slide.imageAlt!}
                      fill
                      priority={idx === 0}
                      loading="eager"
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  </div>
                </>
              )}

              {/* Subtle tailored contrast scrim (zero black — pure navy or ice-sky) */}
              {slide.type === "collage" ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/96 via-navy/30 to-transparent md:bg-gradient-to-tr md:from-navy/88 md:via-navy/38 md:to-transparent"
                />
              ) : slide.tone === "dark" ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/45 via-transparent to-navy/25 md:bg-gradient-to-r md:from-navy/68 md:via-navy/20 md:to-transparent"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-white/25 to-transparent md:bg-gradient-to-r md:from-white/75 md:via-white/25 md:to-transparent"
                />
              )}
            </div>
          );
        })}

        {/* Foreground Content:
            Mobile Slide 1 anchors cleanly in the solid bottom navy half;
            Mobile Slides 2 & 3 anchor cleanly in the airy top negative space (zero face/stethoscope overlap!).
            Desktop & Tablet always anchor cleanly at the bottom-left matching Skin Laundry. */}
        <div
          className={`pointer-events-none absolute inset-0 z-20 mx-auto flex h-full max-w-[1440px] flex-col px-5 pb-6 sm:px-8 md:justify-end md:pt-0 lg:px-16 lg:pb-14 ${
            current.type === "responsive-image"
              ? "justify-between pt-12"
              : "justify-end"
          }`}
        >
          <div className="pointer-events-auto max-w-[540px] md:mb-6">
            <h1
              className={`font-display text-[34px] leading-[1.05] font-light sm:text-[44px] lg:text-[52px] ${
                isLight ? "text-navy" : "text-white"
              }`}
            >
              {current.headline}
            </h1>
            <p
              className={`mt-3 max-w-[44ch] text-[15px] leading-[22px] font-normal sm:text-[16px] sm:leading-[24px] ${
                isLight ? "text-navy-muted" : "text-white/90"
              }`}
            >
              {current.body}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-7">
              <a
                href={current.ctaHref}
                className={isLight ? "sl-btn-navy" : "sl-btn-white"}
              >
                {current.ctaLabel}
              </a>
            </div>
          </div>

          {/* Bottom-left slide indicator bars + Bottom-right pause/play button */}
          <div className="pointer-events-auto flex items-center justify-between pt-5">
            <div className="flex items-center gap-2.5" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-[3px] transition-all duration-300 ${
                      isActive
                        ? isLight
                          ? "w-10 bg-navy"
                          : "w-10 bg-sky-accent"
                        : isLight
                          ? "w-5 bg-navy/30 hover:bg-navy/60"
                          : "w-5 bg-white/55 hover:bg-white/90"
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                isLight
                  ? "bg-navy/15 text-navy hover:bg-navy/25"
                  : "bg-white/20 text-white hover:bg-white/35"
              }`}
            >
              {paused ? (
                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
