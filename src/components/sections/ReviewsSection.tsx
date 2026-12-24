"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";
import { GOOGLE_REVIEWS } from "@/data/home-content";

/**
 * Matches Skin Laundry's warm-cream carousel rhythm on blush #FDF1EC:
 * Centered light serif H2, verbatim Google reviews (zero invented text),
 * keyboard-accessible horizontal carousel arrows, crisp navy 52px 4px-radius CTA.
 */
export function ReviewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="w-full border-t border-navy/8 bg-sky py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-[600px] text-center">
          <h2
            id="reviews-heading"
            className="font-display text-[36px] leading-[1.03] font-light text-navy"
          >
            Trusted by Parents Across Newtown
          </h2>
          <p className="mt-3 inline-flex items-center justify-center gap-2 text-[16px] leading-[24px] text-navy-muted">
            <span className="inline-flex items-center gap-0.5 text-navy" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-navy stroke-navy" />
              ))}
            </span>
            <span className="tabular-nums">
              {CLINIC_CONFIG.google.rating} rating &middot; {CLINIC_CONFIG.google.reviewCount}{" "}
              Google reviews
            </span>
          </p>
        </div>

        {/* Horizontal Carousel with Left/Right Controls */}
        <div className="relative mt-12">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll to previous review"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-navy/25 bg-white text-navy transition-colors hover:bg-navy hover:text-white lg:absolute lg:top-1/2 lg:-left-5 lg:z-10 lg:inline-flex lg:-translate-y-1/2"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>

          <div
            ref={scrollerRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
          >
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex w-[310px] shrink-0 snap-start flex-col justify-between bg-white p-7 sm:w-[360px]"
              >
                <div>
                  <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars on Google">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-navy stroke-navy"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-[14px] leading-[22px] text-navy">
                    “{review.text}”
                  </blockquote>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-[14px] font-medium text-navy">{review.author}</p>
                  <p className="mt-0.5 text-[12px] text-navy-muted">
                    {review.meta} &middot; {review.relativeDate}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll to next review"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-navy/25 bg-white text-navy transition-colors hover:bg-navy hover:text-white lg:absolute lg:top-1/2 lg:-right-5 lg:z-10 lg:inline-flex lg:-translate-y-1/2"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 text-center">
          <a
            href={CLINIC_CONFIG.google.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sl-btn-navy"
          >
            See All Google Reviews
          </a>
          <p className="mt-3 text-[12px] text-navy-muted">
            Count checked {CLINIC_CONFIG.google.checkedDate} &middot; Excerpts transcribed
            verbatim from Google review screenshots on the clinic website.
          </p>
        </div>
      </div>
    </section>
  );
}
