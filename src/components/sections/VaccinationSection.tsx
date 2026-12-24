"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, ChevronDown } from "lucide-react";
import {
  VACCINATION_PILLARS,
  VACCINES_ADDITIONAL,
  VACCINES_CORE,
} from "@/data/home-content";

/**
 * Matches Skin Laundry's "Choose Your Skin Cycle" 50/50 split band:
 * Blush #FDF1EC background, left light serif H2 + concise text + expandable vaccine list + navy 52px CTA,
 * right flush 0px-radius square/6:5 editorial photograph (measured 720×608 desktop, 392×392 mobile).
 */
export function VaccinationSection() {
  const [showVaccines, setShowVaccines] = useState(false);

  return (
    <section
      id="vaccination"
      aria-labelledby="vaccination-heading"
      className="w-full bg-blush"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
        {/* Left: Calm editorial copy */}
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-16 lg:py-20">
          <div className="max-w-[500px]">
            <h2
              id="vaccination-heading"
              className="font-display text-[36px] leading-[1.03] font-light text-navy lg:text-[42px]"
            >
              Safe, Gentle Immunization
            </h2>
            <p className="mt-4 text-[16px] leading-[24px] text-navy-muted">
              Complete childhood, adolescent, and adult vaccination following WHO and IAP
              guidelines under strict cold chain compliance.
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {VACCINATION_PILLARS.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-navy"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-navy">{pillar.title}</p>
                    <p className="mt-0.5 text-[12px] leading-[18px] text-navy-muted">
                      {pillar.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Expandable vaccine schedule */}
            <div className="mt-7 border-t border-navy/15 pt-4">
              <button
                type="button"
                onClick={() => setShowVaccines((prev) => !prev)}
                aria-expanded={showVaccines}
                className="inline-flex w-full items-center justify-between py-1 text-[14px] font-medium text-navy transition-opacity hover:opacity-75"
              >
                <span>View available vaccines (core &amp; additional)</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showVaccines ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {showVaccines && (
                <div className="mt-4 grid grid-cols-1 gap-5 text-[13px] text-navy-muted sm:grid-cols-2">
                  <div>
                    <p className="font-medium text-navy">Core Immunization</p>
                    <ul className="mt-2 space-y-1">
                      {VACCINES_CORE.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-navy">Additional &amp; Booster</p>
                    <ul className="mt-2 space-y-1">
                      {VACCINES_ADDITIONAL.map((v) => (
                        <li key={v}>{v}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#book-appointment" className="sl-btn-navy">
                Book Vaccination
              </a>
            </div>
          </div>
        </div>

        {/* Right: Flush sharp 0px-radius image (measured 720×608 / 1:1 mobile) */}
        <div className="relative aspect-square w-full overflow-hidden bg-sky/40 lg:aspect-auto lg:min-h-[608px]">
          <Image
            src="/images/child-immunization-clinic.png"
            alt="Dr. Sovana Hoque warmly comforting a baby during a routine immunization visit"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
