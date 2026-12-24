"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { CHAMBERS } from "@/data/home-content";

const AREA_FILTERS = [
  { id: "all", label: "All Locations" },
  { id: "newtown", label: "Newtown" },
  { id: "baguiati", label: "Baguiati" },
  { id: "dumdum", label: "Dumdum" },
  { id: "rajarhat", label: "Rajarhat" },
] as const;

type AreaFilter = (typeof AREA_FILTERS)[number]["id"];

function matchesArea(id: string, filter: AreaFilter): boolean {
  if (filter === "all") return true;
  if (filter === "newtown") return id === "main-clinic" || id === "charnock";
  if (filter === "baguiati") return id === "apollo-baguiati";
  if (filter === "dumdum") return id === "suraksha";
  if (filter === "rajarhat") return id === "nidaan";
  return true;
}

/**
 * Matches Skin Laundry's "Find a Skin Laundry Location Near You":
 * White background, rounded-full filter pills (h-[40px], rounded-[20px], 1px solid navy),
 * horizontal scrollable blush cards (#FDF1EC, rounded-[8px]) with full-width bottom navy Book Now CTA.
 */
export function ChambersSection() {
  const [activeFilter, setActiveFilter] = useState<AreaFilter>("all");
  const [loadedMaps, setLoadedMaps] = useState<Record<string, boolean>>({});
  const scrollerRef = useRef<HTMLDivElement>(null);

  const visibleChambers = CHAMBERS.filter((c) => matchesArea(c.id, activeFilter));

  const scrollByCard = (dir: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 350, behavior: "smooth" });
  };

  return (
    <section
      id="locations"
      aria-labelledby="locations-heading"
      className="w-full bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="max-w-[680px]">
          <h2
            id="locations-heading"
            className="font-display text-[36px] leading-[1.03] font-light text-navy"
          >
            Find a Clinic &amp; Chamber Near You
          </h2>
          <p className="mt-3 text-[16px] leading-[24px] text-navy-muted">
            Primary clinic in Newtown plus four hospital and diagnostic chambers across
            Kolkata.
          </p>
        </div>

        {/* Filter Pills — exact Skin Laundry geometry: h-40px, rounded-full, 1px solid navy */}
        <div
          role="tablist"
          aria-label="Filter clinic locations by area"
          className="no-scrollbar mt-8 flex items-center gap-2.5 overflow-x-auto pb-2"
        >
          {AREA_FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f.id)}
                className={`inline-flex h-[40px] shrink-0 items-center justify-center rounded-[20px] border border-navy px-4 text-[14px] font-normal whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? "bg-navy text-white"
                    : "bg-transparent text-navy hover:bg-sky"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal snap-scroll carousel mirroring Skin Laundry (zero orphan card row) */}
        <div className="relative mt-8">
          {visibleChambers.length > 3 && (
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll to previous location"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-navy/25 bg-white text-navy transition-colors hover:bg-navy hover:text-white lg:absolute lg:top-1/2 lg:-left-5 lg:z-10 lg:inline-flex lg:-translate-y-1/2"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}

          <div
            ref={scrollerRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {visibleChambers.map((chamber) => {
              const mapOpen = !!loadedMaps[chamber.id];
              return (
                <article
                  key={chamber.id}
                  className="flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[8px] bg-blush sm:w-[325px] lg:w-[320px] xl:w-[335px]"
                >
                {/* Top visual: click-to-load interactive map or clean hospital/clinic mark */}
                <div className="relative flex h-[200px] w-full flex-col items-center justify-center border-b border-navy/8 bg-sky/45 p-5">
                  {mapOpen ? (
                    <iframe
                      title={`Map showing ${chamber.name}`}
                      src={chamber.mapEmbedUrl}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full border-0"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <Image
                        src={chamber.logo}
                        alt={chamber.logoAlt}
                        width={160}
                        height={64}
                        className="h-12 w-auto object-contain"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setLoadedMaps((prev) => ({ ...prev, [chamber.id]: true }))
                        }
                        className="mt-5 inline-flex items-center gap-1.5 rounded-[4px] border border-navy/35 bg-white px-4 py-2 text-[12px] font-normal text-navy transition-colors hover:border-navy hover:bg-sky"
                      >
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        Load Interactive Map
                      </button>
                    </div>
                  )}
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[16px] leading-[22px] font-semibold text-navy">
                        {chamber.name}
                      </h3>
                      {chamber.badge && (
                        <span className="shrink-0 text-[11px] font-medium text-navy-muted">
                          {chamber.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-[13px] leading-[19px] text-navy underline decoration-navy/25 underline-offset-2">
                      <a
                        href={chamber.mapLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:decoration-navy"
                      >
                        {chamber.address}
                      </a>
                    </p>
                    <p className="mt-3 text-[12px] leading-[18px] text-navy-muted">
                      {chamber.schedule}
                    </p>
                    {chamber.todo && !chamber.schedule.startsWith("TODO:") && (
                      <p className="mt-2 text-[11px] leading-[16px] text-navy-muted/90">
                        TODO: {chamber.todo}
                      </p>
                    )}
                  </div>
                </div>

                  {/* Full-width bottom navy bar button — exact Skin Laundry signature */}
                  <a
                    href="#book-appointment"
                    className="inline-flex h-[46px] w-full items-center justify-center bg-navy text-[14px] font-normal text-white transition-colors duration-200 hover:bg-navy-hover"
                  >
                    Book Now
                  </a>
                </article>
              );
            })}
          </div>

          {visibleChambers.length > 3 && (
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll to next location"
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-navy/25 bg-white text-navy transition-colors hover:bg-navy hover:text-white lg:absolute lg:top-1/2 lg:-right-5 lg:z-10 lg:inline-flex lg:-translate-y-1/2"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
