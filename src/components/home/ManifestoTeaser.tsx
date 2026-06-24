"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";

const lines = [
  "We believe the city is the track.",
  "That the best conversations happen at 6 AM,",
  "between heavy breathing and shared strides.",
  "This is more than running — this is ritual.",
];

export function ManifestoTeaser() {
  const { ref, isInView } = useInView(0.4);
  const reducedMotion = useReducedMotion();

  return (
    <section ref={ref} className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <div className="max-w-narrow">
          {lines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.p
                className="font-heading text-display-md text-brand-navy-dark leading-[1.2] mb-2"
                initial={
                  reducedMotion ? undefined : { clipPath: "inset(0 100% 0 0)" }
                }
                animate={
                  reducedMotion || isInView
                    ? { clipPath: "inset(0 0% 0 0)" }
                    : { clipPath: "inset(0 100% 0 0)" }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : {
                        duration: 0.7,
                        ease: EASE_OUT_EXPO,
                        delay: i * 0.2,
                      }
                }
              >
                {line}
              </motion.p>
            </div>
          ))}
          <motion.div
            className="mt-10"
            initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
            animate={
              reducedMotion || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            transition={
              reducedMotion
                ? undefined
                : { delay: 1.0, duration: 0.6, ease: EASE_OUT_EXPO }
            }
          >
            <Button href="/about" variant="ghost">
              Read our story
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
