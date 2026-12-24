import Image from "next/image";
import { CLINIC_CONFIG } from "@/config/clinic";
import { URGENT_SIGNS } from "@/data/home-content";

/**
 * Matches Skin Laundry's wide centered dark band ("Discover What Makes Skin Laundry Different"):
 * Full-bleed navy #143A5A, centered light serif H2 + short subtitle,
 * centered wide editorial visual frame paired with urgent care signs, white 52px CTA.
 */
export function UrgentCareSection() {
  return (
    <section
      id="urgent-care"
      aria-labelledby="urgent-heading"
      className="w-full bg-navy py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[700px] text-center">
          <h2
            id="urgent-heading"
            className="font-display text-[36px] leading-[1.06] font-light text-white lg:text-[42px]"
          >
            Prompt Pediatric Care When Every Minute Matters
          </h2>
          <p className="mt-4 text-[16px] leading-[24px] text-white/85">
            Unexpected illnesses and injuries can be overwhelming. Reach our team directly
            for urgent guidance instead of waiting in a crowded queue.
          </p>
        </div>

        {/* Wide editorial stage mirroring Skin Laundry's centered video block */}
        <div className="mt-12 grid grid-cols-1 gap-8 bg-white/5 p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-hover">
              <Image
                src="/images/Newtown-2.jpg"
                alt="Dr. Sovana Hoque providing attentive newborn and critical neonatal care"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            {URGENT_SIGNS.map((sign) => (
              <div
                key={sign.id}
                className="border-t border-sky-accent/35 pt-4 text-left"
              >
                <h3 className="text-[16px] leading-[22px] font-medium text-sky">
                  {sign.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[20px] text-white/80">
                  {sign.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={CLINIC_CONFIG.phones.primary.tel} className="sl-btn-white">
            Call {CLINIC_CONFIG.phones.primary.display}
          </a>
        </div>
        <p className="mt-4 text-center text-[12px] text-white/70">
          For life-threatening emergencies, please go immediately to the nearest hospital
          emergency department.
        </p>
      </div>
    </section>
  );
}
