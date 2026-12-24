"use client";

import { useEffect, useState } from "react";

interface MotionCapability {
  ready: boolean;
  canRender3D: boolean;
  prefersReducedMotion: boolean;
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function useMotionCapability(): MotionCapability {
  const [state, setState] = useState<MotionCapability>({
    ready: false,
    canRender3D: false,
    prefersReducedMotion: false,
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { deviceMemory?: number };
    const cores = nav.hardwareConcurrency ?? 4;
    const memory = nav.deviceMemory ?? 4;
    const isWeakDevice = cores <= 2 || memory <= 2;
    const hasWebGL = detectWebGL();

    const update = () => {
      const reduce = mq.matches;
      setState({
        ready: true,
        canRender3D: !reduce && !isWeakDevice && hasWebGL,
        prefersReducedMotion: reduce,
      });
    };

    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return state;
}
