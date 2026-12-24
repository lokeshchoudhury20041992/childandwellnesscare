import Image from "next/image";
import Link from "next/link";
import { CLINIC_CONFIG } from "@/config/clinic";

const FOOTER_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Vaccination", href: "/vaccination" },
  { label: "Adult Care", href: "/adult-care" },
  { label: "Locations", href: "/locations" },
  { label: "Journal", href: "/journal" },
  { label: "Book Appointment", href: "/book" },
] as const;

/**
 * Matches Skin Laundry's compact sleek dark footer (~216px desktop):
 * Navy #143A5A background, crisp hairline divider, single-row inline links, copyright.
 */
export function Footer() {
  return (
    <footer className="w-full bg-navy pb-20 text-white lg:pb-10">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-8 sm:px-8 lg:px-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link
              href="/"
              className="inline-flex items-center bg-white px-3 py-1.5"
              aria-label="Child and Wellness Care — Home"
            >
              <Image
                src={CLINIC_CONFIG.logo.src}
                alt={CLINIC_CONFIG.logo.alt}
                width={150}
                height={49}
                className="h-[30px] w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-[52ch] text-[13px] leading-[20px] text-white/80">
              {CLINIC_CONFIG.address.full}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/85">
            <a
              href={CLINIC_CONFIG.phones.primary.tel}
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              {CLINIC_CONFIG.phones.primary.display}
            </a>
            <a
              href={`mailto:${CLINIC_CONFIG.email}`}
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              {CLINIC_CONFIG.email}
            </a>
            <a
              href={CLINIC_CONFIG.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              Facebook
            </a>
            <a
              href={CLINIC_CONFIG.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-white/40 underline-offset-4 hover:text-white"
            >
              YouTube
            </a>
          </div>
        </div>

        {/* Signature hairline divider */}
        <hr className="my-7 border-white/20" />

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] text-white/90 underline decoration-white/40 underline-offset-4 transition-opacity hover:opacity-75"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="text-[12px] text-white/75">
            &copy; {new Date().getFullYear()} {CLINIC_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
