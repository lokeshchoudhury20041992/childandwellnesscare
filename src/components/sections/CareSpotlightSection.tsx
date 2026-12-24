import Image from "next/image";
import { Star } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

/**
 * Matches Skin Laundry Section 2 ("Discover Skin Laundry's medical-grade treatments"):
 * Full-bleed navy #143A5A (replacing brown #5E3217), left sharp 0px-radius 4:5 studio editorial image
 * with quiet real Google rating seal top-left (zero invented awards!), right light serif H2 +
 * thin #BFE3F5 accent rule + white 52px 4px-radius CTA.
 *
 * NOTE: Ready to swap in the custom side-profile baby + stethoscope studio photo once image-gen quota resets.
 */
export function CareSpotlightSection() {
  return (
    <section
      aria-labelledby="care-spotlight-heading"
      className="w-full bg-navy py-16 lg:py-16"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-16">
        {/* Left: 4:5 sharp-edged minimalist studio portrait (measured 657×807 = 0.81:1) */}
        <div className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-sky">
            <Image
              src="/images/editorial/hero-mobile.png"
              alt="Calm, smiling Indian mother gently holding her baby in soft natural studio daylight"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-[50%_75%]"
            />

            {/* Real verified Google rating badge (mirrors Skin Laundry's clean top-left trust seal — zero fake awards) */}
            <div className="absolute top-5 left-5 flex h-[108px] w-[108px] flex-col items-center justify-center rounded-full bg-navy text-center text-white sm:top-7 sm:left-7 sm:h-[120px] sm:w-[120px]">
              <div className="flex items-center gap-0.5 text-sky-accent" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-sky-accent stroke-sky-accent" />
                ))}
              </div>
              <p className="font-display mt-1 text-[28px] leading-none font-light tabular-nums sm:text-[30px]">
                {CLINIC_CONFIG.google.rating}
              </p>
              <p className="mt-1 text-[10px] leading-[12px] tracking-[0.06em] text-sky uppercase">
                {CLINIC_CONFIG.google.reviewCount} Google
                <br />
                Reviews
              </p>
            </div>
          </div>
        </div>

        {/* Right: Light serif headline + signature thin rule + crisp white CTA */}
        <div className="lg:col-span-5 lg:col-start-8">
          <h2
            id="care-spotlight-heading"
            className="font-display text-[36px] leading-[1.06] font-light text-sky lg:text-[42px]"
          >
            Discover Child &amp; Wellness Care’s compassionate, clinical approach for growing
            families
          </h2>
          <span className="sl-accent-rule mt-6" aria-hidden="true" />
          <p className="mt-6 max-w-[46ch] text-[16px] leading-[24px] text-white/85">
            From your newborn’s first check-up and timely WHO &amp; IAP vaccinations to
            adult internal medicine, every visit is unhurried, reassuring, and rooted in
            decades of hospital experience.
          </p>
          <div className="mt-8">
            <a href="#services" className="sl-btn-white">
              Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
