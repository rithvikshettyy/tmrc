"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const routes = [
  { name: "Marine Drive", x: "20%", y: "60%" },
  { name: "Bandra Waterfront", x: "45%", y: "35%" },
  { name: "Sealink Loop", x: "35%", y: "45%" },
  { name: "Powai Lake", x: "70%", y: "25%" },
  { name: "BKC Circuit", x: "55%", y: "50%" },
];

export function RouteMapVibe() {
  const { ref, isInView } = useInView(0.3);
  const reducedMotion = useReducedMotion();

  return (
    <section ref={ref} className="py-section-lg bg-brand-navy-dark overflow-hidden">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <h2 className="font-heading text-display-md text-white mb-16">
          Our Routes
        </h2>

        <div className="relative aspect-[16/9] md:aspect-[21/9]">
          <svg
            viewBox="0 0 1000 400"
            className="absolute inset-0 w-full h-full"
            fill="none"
          >
            <motion.path
              d="M100,300 C200,250 300,200 400,180 S600,200 700,150 S900,100 950,120"
              stroke="#F5A623"
              strokeWidth="2"
              strokeDasharray="8 6"
              initial={reducedMotion ? undefined : { pathLength: 0 }}
              animate={
                reducedMotion || isInView
                  ? { pathLength: 1 }
                  : { pathLength: 0 }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 2, ease: EASE_OUT_EXPO }
              }
            />
          </svg>

          {routes.map((route, i) => (
            <motion.div
              key={route.name}
              className="absolute"
              style={{ left: route.x, top: route.y }}
              initial={reducedMotion ? undefined : { opacity: 0, scale: 0 }}
              animate={
                reducedMotion || isInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0 }
              }
              transition={
                reducedMotion
                  ? undefined
                  : { delay: 0.5 + i * 0.15, duration: 0.5, ease: EASE_OUT_EXPO }
              }
            >
              <div className="relative flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-brand-yellow" />
                <span className="font-body text-sm text-white/80 whitespace-nowrap">
                  {route.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
