"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import { GROWTH_STAGES } from "@/data/home-content";
import { CanvasErrorBoundary } from "@/components/CanvasErrorBoundary";
import { useMotionCapability } from "@/components/useMotionCapability";
import { RevealOnScroll } from "@/components/RevealOnScroll";

gsap.registerPlugin(ScrollTrigger);

const GrowthRibbon3D = dynamic(() => import("@/components/three/GrowthRibbon3D"), {
  ssr: false,
  loading: () => null,
});

function StaticRibbonFallback() {
  return (
    <svg
      viewBox="0 0 320 960"
      fill="none"
      className="mx-auto h-full w-auto max-w-[260px] opacity-85"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path
        d="M160 12 C 45 140, 275 260, 160 360 C 45 460, 275 580, 160 690 C 65 785, 225 870, 160 948"
        stroke="url(#staticRibbonGrad)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="160" cy="145" r="10" fill="#1C8C8C" />
      <circle cx="160" cy="360" r="10" fill="#5AAED8" />
      <circle cx="160" cy="610" r="10" fill="#FF8A70" />
      <circle cx="160" cy="840" r="10" fill="#143A5A" />
      <defs>
        <linearGradient id="staticRibbonGrad" x1="160" y1="0" x2="160" y2="960" gradientUnits="userSpaceOnUse">
          <stop stopColor="#88CBEB" />
          <stop offset="0.35" stopColor="#1C8C8C" />
          <stop offset="0.7" stopColor="#7ED0B0" />
          <stop offset="1" stopColor="#FF9E88" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GrowthJourney() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef(0.08);
  const { ready, canRender3D } = useMotionCapability();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 75%",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = Math.max(0.05, Math.min(1, self.progress));
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      id="growth-journey"
      ref={sectionRef}
      aria-labelledby="growth-journey-heading"
      className="relative bg-gradient-to-b from-bg via-[#EEF7FA] to-bg py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <RevealOnScroll>
          <div className="mx-auto mb-16 max-w-2xl text-center lg:mb-24">
            <p className="mb-3 text-[13px] font-bold tracking-[0.14em] text-teal-dark uppercase">
              Growth Journey
            </p>
            <h2
              id="growth-journey-heading"
              className="font-display text-[clamp(2.4rem,5.2vw,4.35rem)] leading-[1.02] font-semibold tracking-[-0.025em] text-navy"
            >
              Beside you at <span className="text-teal-dark">every milestone</span>
            </h2>
            <p className="mt-4 text-[17px] leading-[1.65] text-navy-soft">
              Scroll to trace our ribbon of care — from a newborn&apos;s first hour through
              confident adolescence.
            </p>
          </div>
        </RevealOnScroll>

        {/* Relative wrapper hosting the sticky viewport-sized 3D Growth Ribbon */}
        <div className="relative">
          {/* Desktop / Tablet Sticky 3D Growth Ribbon Spine */}
          <div
            className="pointer-events-none sticky top-20 z-0 hidden h-[calc(100vh-5rem)] w-full md:block"
            aria-hidden="true"
          >
            <div className="mx-auto h-full max-w-[680px]">
              {ready && canRender3D ? (
                <CanvasErrorBoundary fallback={<StaticRibbonFallback />}>
                  <GrowthRibbon3D progressRef={progressRef} />
                </CanvasErrorBoundary>
              ) : (
                <StaticRibbonFallback />
              )}
            </div>
          </div>

          {/* Stage Cards flowing over & beside the 3D ribbon */}
          <div className="relative z-10 flex flex-col gap-10 md:-mt-[calc(100vh-6rem)] md:gap-24 lg:gap-28">
            {GROWTH_STAGES.map((stage, idx) => {
              const isRight = idx % 2 === 1;
              return (
                <RevealOnScroll
                  key={stage.id}
                  delay={0.05}
                  className={`flex w-full ${
                    isRight ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  <article
                    className={`shadow-calm relative w-full rounded-[2rem] border p-7 backdrop-blur-md transition-shadow duration-300 hover:shadow-calm-hover sm:p-9 md:w-[46%] lg:w-[43%] ${stage.tint}`}
                  >
                    {/* Mobile ribbon node */}
                    <span
                      className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-1 text-[12px] font-bold tracking-wider text-navy uppercase shadow-xs"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: stage.dotColor }}
                        aria-hidden="true"
                      />
                      {stage.stage} · {stage.ageRange}
                    </span>

                    <h3 className="font-display text-[1.65rem] leading-[1.18] font-semibold text-navy sm:text-[1.95rem]">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-[1.65] text-navy-soft">
                      {stage.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {stage.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14.5px] leading-[1.55] font-medium text-navy"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-teal-dark shadow-xs">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
