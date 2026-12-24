"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  y = 26,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let done = false;
    const triggerReveal = () => {
      if (done) return;
      done = true;
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          delay: Math.min(delay, 0.08),
          ease: "power2.out",
          clearProps: "opacity,transform",
        }
      );
      observer.disconnect();
    };

    // Start subtly faded only after JS mounts so no content is hidden without JS
    el.style.opacity = "0.001";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) triggerReveal();
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.02 }
    );

    observer.observe(el);

    // Keyboard safeguard: never focus an invisible element
    const onFocusIn = (e: FocusEvent) => {
      if (el.contains(e.target as Node)) triggerReveal();
    };
    document.addEventListener("focusin", onFocusIn);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
