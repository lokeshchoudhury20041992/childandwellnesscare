"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const SERVICE_MENU_ITEMS = [
  {
    title: "Pediatric Services",
    subtitle: "OPD visits, newborn care & growth monitoring",
    href: "/services",
  },
  {
    title: "Child Vaccination",
    subtitle: "WHO & IAP schedules with digital records",
    href: "/vaccination",
  },
  {
    title: "Adult Medicine",
    subtitle: "Diabetes, thyroid, heart, BP & gastro care",
    href: "/adult-care",
  },
  {
    title: "Urgent & Emergency Care",
    subtitle: "Prompt pediatric support for fever & injuries",
    href: "/services#emergency",
  },
  {
    title: "Growth & Nutrition",
    subtitle: "Meal plans, vitamins & development checks",
    href: "/services#nutrition",
  },
  {
    title: "Newborn & Neonatal Care",
    subtitle: "First-hour care, jaundice & lactation support",
    href: "/services#newborn",
  },
] as const;

const HELP_MENU_ITEMS = [
  {
    title: "Meet Our Doctors",
    subtitle: "Dr. Sovana Hoque & Dr. Murshed Alam",
    href: "/doctors",
  },
  {
    title: "Clinic Locations",
    subtitle: "Newtown clinic & 4 Kolkata chambers",
    href: "/locations",
  },
  {
    title: "Book Appointment",
    subtitle: "Request a visit or message on WhatsApp",
    href: "/book",
  },
] as const;

const TOP_LINKS = [
  { label: "Doctors", href: "/doctors" },
  { label: "Vaccination", href: "/vaccination" },
  { label: "Adult Care", href: "/adult-care" },
  { label: "Locations", href: "/locations" },
  { label: "Journal", href: "/journal" },
] as const;

export function Header() {
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 w-full bg-white"
      onMouseLeave={() => setMegaOpen(false)}
    >
      {/* Announcement Bar — 45px height, pale sky #EAF5F8 */}
      <div className="flex h-[45px] w-full items-center justify-center bg-sky px-4 text-center">
        <p className="truncate text-[14px] leading-[21px] font-normal text-navy">
          Pediatric, Neonatal &amp; Family Care in Newtown, Kolkata{" "}
          <span className="hidden sm:inline">
            — Call{" "}
            <a
              href={CLINIC_CONFIG.phones.primary.tel}
              className="underline decoration-navy/50 underline-offset-4 hover:decoration-navy"
            >
              {CLINIC_CONFIG.phones.primary.display}
            </a>
          </span>
        </p>
      </div>

      {/* Main Navigation — 72px desktop / 56px mobile */}
      <div className="relative border-b border-border/70 bg-white">
        <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:h-[72px] lg:px-10">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="Child and Wellness Care — Home"
          >
            <Image
              src={CLINIC_CONFIG.logo.src}
              alt={CLINIC_CONFIG.logo.alt}
              width={168}
              height={55}
              priority
              className="h-[34px] w-auto object-contain lg:h-[40px]"
            />
          </Link>

          {/* Center Nav matching Skin Laundry */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((prev) => !prev)}
              aria-expanded={megaOpen}
              aria-controls="services-mega-menu"
              className={`border-b-[1.5px] py-1 text-[15px] font-normal whitespace-nowrap text-navy transition-opacity duration-200 ${
                megaOpen
                  ? "border-navy opacity-100"
                  : "border-transparent hover:opacity-65"
              }`}
            >
              Services
            </button>
            {TOP_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setMegaOpen(false)}
                className="py-1 text-[15px] font-normal whitespace-nowrap text-navy transition-opacity duration-200 hover:opacity-65"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="flex items-center gap-3 lg:gap-5">
            <Link
              href="/book"
              className="inline-flex h-[39px] items-center justify-center rounded-[3.5px] bg-navy px-6 text-[14px] font-normal whitespace-nowrap text-white transition-colors duration-200 hover:bg-navy-hover lg:h-[46px] lg:px-7"
            >
              Book Now
            </Link>
            <a
              href={CLINIC_CONFIG.phones.primary.tel}
              className="hidden text-[15px] font-normal whitespace-nowrap text-navy transition-opacity duration-200 hover:opacity-65 lg:inline-flex"
            >
              Call
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center text-navy lg:hidden"
            >
              {drawerOpen ? (
                <X className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Skin Laundry–Style Full-Width Blush Desktop Mega Menu */}
        {megaOpen && (
          <div
            id="services-mega-menu"
            className="absolute inset-x-0 top-full z-50 hidden border-b border-border bg-blush lg:block"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-10 px-10 py-12">
              <div className="col-span-7">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-navy uppercase">
                  Care Services
                </p>
                <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-6">
                  {SERVICE_MENU_ITEMS.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMegaOpen(false)}
                      className="group block"
                    >
                      <span className="font-display block text-[24px] leading-[1.1] font-light text-navy transition-opacity group-hover:opacity-70">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[12px] leading-[18px] text-navy-muted">
                        {item.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-span-4 col-start-9 border-l border-navy/10 pl-10">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-navy uppercase">
                  Plan Your Visit
                </p>
                <div className="mt-6 space-y-6">
                  {HELP_MENU_ITEMS.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setMegaOpen(false)}
                      className="group block"
                    >
                      <span className="font-display block text-[24px] leading-[1.1] font-light text-navy transition-opacity group-hover:opacity-70">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[12px] leading-[18px] text-navy-muted">
                        {item.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Full-Width Blush/White Mobile Drawer matching Skin Laundry calm aesthetic */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="max-h-[calc(100vh-101px)] overflow-y-auto border-b border-border bg-blush px-5 pt-7 pb-24 overscroll-contain lg:hidden"
        >
          <p className="text-[11px] font-semibold tracking-[0.12em] text-navy uppercase">
            Care Services
          </p>
          <nav aria-label="Mobile services" className="mt-3 flex flex-col">
            {SERVICE_MENU_ITEMS.slice(0, 4).map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="border-b border-navy/10 py-3"
              >
                <span className="font-display block text-[24px] leading-[1.1] font-light text-navy">
                  {item.title}
                </span>
                <span className="mt-0.5 block text-[12px] text-navy-muted">
                  {item.subtitle}
                </span>
              </Link>
            ))}
          </nav>

          <p className="mt-6 text-[11px] font-semibold tracking-[0.12em] text-navy uppercase">
            Clinic &amp; Info
          </p>
          <nav aria-label="Mobile clinic links" className="mt-2 flex flex-col">
            {TOP_LINKS.filter((l) => l.href !== "/vaccination" && l.href !== "/adult-care").map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="border-b border-navy/10 py-3 font-display text-[24px] leading-[1.1] font-light text-navy"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={CLINIC_CONFIG.phones.primary.tel}
              className="sl-btn-outline-navy w-full"
            >
              Call {CLINIC_CONFIG.phones.primary.raw}
            </a>
            <a
              href={CLINIC_CONFIG.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sl-btn-navy w-full gap-2.5"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" colored={true} />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
