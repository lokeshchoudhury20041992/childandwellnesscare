"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/home-content";

export function ScrollingBand() {
  const [playing, setPlaying] = useState(true);

  const trackContent = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Core specialties ticker"
      className="relative overflow-hidden border-y border-navy/10 bg-white py-5 sm:py-6"
    >
      <div className="marquee-wrapper relative flex items-center">
        <div
          className={`marquee-track flex items-center ${playing ? "is-playing" : ""}`}
        >
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center"
            >
              {trackContent.map((item, i) => (
                <div key={`${dup}-${i}`} className="flex shrink-0 items-center">
                  <span className="font-display px-6 text-[clamp(1.4rem,2.6vw,2.15rem)] font-medium tracking-[-0.015em] text-navy sm:px-9">
                    {item}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                      i % 3 === 0
                        ? "bg-teal"
                        : i % 3 === 1
                          ? "bg-coral"
                          : "bg-sky"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Accessible Pause / Play control (WCAG 2.2.2) */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center bg-gradient-to-l from-white via-white/95 to-transparent pr-4 pl-10 sm:pr-6">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause scrolling specialties" : "Play scrolling specialties"}
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-navy/15 bg-white text-navy shadow-sm transition-colors hover:border-teal hover:bg-sky/30"
          >
            {playing ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
