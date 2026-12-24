import Image from "next/image";
import Link from "next/link";

interface PillarCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href: string;
}

const CARE_PILLARS: PillarCard[] = [
  {
    id: "newborn",
    title: "Newborn Care",
    subtitle: "High-risk neonatal support, jaundice, lactation & feeding guidance.",
    image: "/images/editorial/newborn-care.png",
    alt: "Parent hands gently cradling a swaddled newborn baby's feet",
    href: "/services#newborn",
  },
  {
    id: "vaccination",
    title: "Vaccination",
    subtitle: "WHO & IAP schedules with strict cold chain & digital records.",
    image: "/images/editorial/vaccination.png",
    alt: "Relaxed young Indian child sitting on a parent's lap with a small upper-arm bandage",
    href: "/vaccination",
  },
  {
    id: "nutrition",
    title: "Growth & Nutrition",
    subtitle: "Meal plans, weight monitoring, vitamins & holistic development.",
    image: "/images/editorial/nutrition.png",
    alt: "Happy school-age Indian child eating fresh fruit at a bright wooden table",
    href: "/services#nutrition",
  },
  {
    id: "adult-care",
    title: "Adult Medicine",
    subtitle: "Diabetes, thyroid, heart, lung & gastro care by Dr. Murshed Alam.",
    image: "/images/editorial/adult-care.png",
    alt: "Middle-aged Indian man speaking calmly with a doctor seen from behind",
    href: "/adult-care",
  },
];

/**
 * Matches Skin Laundry's "Correct. Prevent. Maintain." 4-column portrait band:
 * Full-bleed navy #143A5A (replacing brown #5E3217), centered light serif H2 + thin sky accent rule,
 * 4 crisp 0px-radius 4:5 portrait cards (measured 314×361 = 0.87:1), serif labels below, white 52px CTA.
 */
export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-navy py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mx-auto flex max-w-[640px] flex-col items-center text-center">
          <h2
            id="services-heading"
            className="font-display text-[36px] leading-[1.03] font-light text-sky lg:text-[42px]"
          >
            Prevent. Care. Support.
          </h2>
          <span className="sl-accent-rule mt-5" aria-hidden="true" />
          <p className="mt-5 text-[16px] leading-[24px] text-white/85">
            Comprehensive pediatric, neonatal, and internal medicine services built for
            lasting family health.
          </p>
        </div>

        {/* 4-column sharp 4:5 portrait grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {CARE_PILLARS.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="group flex flex-col text-center"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-sky/15">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <h3 className="font-display mt-5 text-[24px] leading-[1.1] font-light text-white transition-opacity group-hover:opacity-80">
                {pillar.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[26ch] text-[12px] leading-[18px] text-white/75">
                {pillar.subtitle}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/services" className="sl-btn-white">
            Explore All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
