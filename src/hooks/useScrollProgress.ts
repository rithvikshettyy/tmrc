"use client";

import { useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

export function useScrollProgress(
  offset: ["start end", "end start"] = ["start end", "end start"]
): { ref: React.RefObject<HTMLDivElement>; progress: MotionValue<number> } {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref as React.RefObject<HTMLElement>,
    offset,
  });
  return { ref, progress: scrollYProgress };
}

export function useParallax(progress: MotionValue<number>, range = 10) {
  return useTransform(progress, [0, 1], [-range, range]);
}
