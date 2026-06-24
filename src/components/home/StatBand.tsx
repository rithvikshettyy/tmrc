"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { StatNumber } from "@/components/ui/StatNumber";
import { STATS } from "@/lib/constants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function StatBand() {
  const { ref, isInView } = useInView(0.2);
  const reducedMotion = useReducedMotion();

  return (
    <section ref={ref} className="relative overflow-hidden bg-brand-navy py-section-lg">
      <motion.div
        className="absolute inset-0 bg-brand-navy"
        initial={reducedMotion ? undefined : { scaleX: 0 }}
        animate={reducedMotion || isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        style={{ originX: 0 }}
      />
      <div className="relative z-10 mx-auto max-w-content px-6 lg:px-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/20">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex justify-center px-4">
              <StatNumber
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
