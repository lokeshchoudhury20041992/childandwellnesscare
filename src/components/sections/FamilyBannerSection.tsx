import Image from "next/image";

/**
 * Matches Skin Laundry's full-bleed atmospheric banner
 * ("Four Months from Now You'll Wish You Started Today"):
 * 3:2 wide sunlit editorial consultation room, bottom-left serif H2 + short line + white 52px CTA.
 */
export function FamilyBannerSection() {
  return (
    <section
      aria-labelledby="family-banner-heading"
      className="relative w-full overflow-hidden bg-navy"
    >
      <div className="relative h-[500px] w-full sm:h-[580px] lg:h-[680px]">
        <Image
          src="/images/editorial/wide-banner.png"
          alt="Calm, sunlit pediatric consultation room with a stethoscope and soft wooden toys"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle navy scrim for accessible bottom-left serif headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent"
        />

        <div className="absolute inset-0 mx-auto flex max-w-[1440px] flex-col justify-end px-5 pb-12 sm:px-8 lg:px-16 lg:pb-16">
          <div className="max-w-[600px]">
            <h2
              id="family-banner-heading"
              className="font-display text-[36px] leading-[1.03] font-light text-white lg:text-[46px]"
            >
              A Calm Space Built for Growing Families
            </h2>
            <p className="mt-3 max-w-[46ch] text-[16px] leading-[24px] text-white/90">
              Thoughtful consultations without the rush, right in the heart of Newtown.
            </p>
            <div className="mt-7">
              <a href="#book-appointment" className="sl-btn-white">
                Book Your Visit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
