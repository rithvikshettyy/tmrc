"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { clipRevealBottom, EASE_OUT_EXPO, DURATION } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface RevealTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function RevealText({ children, className, delay = 0 }: RevealTextProps) {
  const { ref, isInView } = useInView(0.3);
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        className={className}
        variants={clipRevealBottom}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ delay, duration: DURATION.slow, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.div>
    </div>
  );
}
