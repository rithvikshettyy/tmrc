"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { useCountUp } from "@/hooks/useCountUp";
import { formatNumber } from "@/lib/utils";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface StatNumberProps {
  value: number;
  suffix?: string;
  label: string;
}

export function StatNumber({ value, suffix = "", label }: StatNumberProps) {
  const { ref, isInView } = useInView(0.3);
  const count = useCountUp(value, isInView);

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-display-xl text-white">
        {formatNumber(count)}
        {suffix && (
          <motion.span
            className="text-brand-yellow"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 2.1, duration: 0.3, ease: EASE_OUT_EXPO }}
          >
            {suffix}
          </motion.span>
        )}
      </div>
      <p className="mt-2 font-body text-sm uppercase tracking-[0.2em] text-white/70">
        {label}
      </p>
    </div>
  );
}
