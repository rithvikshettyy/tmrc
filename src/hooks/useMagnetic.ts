"use client";

import { useMotionValue, useSpring } from "framer-motion";
import { useCallback, useRef } from "react";
import { springConfig } from "@/lib/motion";
import { useReducedMotion } from "./useReducedMotion";

export function useMagnetic(maxDisplacement = 10) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, springConfig.magnetic);
  const springY = useSpring(y, springConfig.magnetic);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reducedMotion || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);
      x.set(deltaX * maxDisplacement);
      y.set(deltaY * maxDisplacement);
    },
    [maxDisplacement, reducedMotion, x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return { ref, springX, springY, handleMouseMove, handleMouseLeave };
}
