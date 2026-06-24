"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";

export function JoinCTA() {
  const { ref, isInView } = useInView(0.3);
  const reducedMotion = useReducedMotion();

  return (
    <section ref={ref} className="relative overflow-hidden bg-brand-navy py-section-lg">
      <motion.div
        className="absolute inset-0 bg-brand-navy"
        initial={reducedMotion ? undefined : { scaleY: 0 }}
        animate={reducedMotion || isInView ? { scaleY: 1 } : { scaleY: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        style={{ originY: 1 }}
      />
      <div className="relative z-10 mx-auto max-w-content px-6 text-center lg:px-12">
        <motion.h2
          className="font-heading text-display-lg text-white mb-6"
          initial={reducedMotion ? undefined : { opacity: 0, y: 30 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 30 }
          }
          transition={
            reducedMotion
              ? undefined
              : { delay: 0.3, duration: 0.6, ease: EASE_OUT_EXPO }
          }
        >
          Ready to run?
        </motion.h2>
        <motion.p
          className="mx-auto max-w-narrow font-body text-lg text-white/70 mb-10"
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={
            reducedMotion
              ? undefined
              : { delay: 0.5, duration: 0.6, ease: EASE_OUT_EXPO }
          }
        >
          No fees. No gatekeeping. Just show up at 6 AM and find your people.
        </motion.p>
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={
            reducedMotion
              ? undefined
              : { delay: 0.7, duration: 0.5, ease: EASE_OUT_EXPO }
          }
        >
          <Button
            href="/join"
            className="bg-brand-yellow text-brand-navy-dark hover:bg-brand-yellow-light"
          >
            Join TMRC
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
