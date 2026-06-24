"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";

export function WorkWithUsCTA() {
  const { ref, isInView } = useInView(0.3);
  const reducedMotion = useReducedMotion();

  return (
    <section ref={ref} className="py-section-lg">
      <div className="mx-auto max-w-narrow px-6 text-center lg:px-12">
        <motion.h2
          className="font-heading text-display-lg text-brand-navy-dark mb-6"
          initial={reducedMotion ? undefined : { opacity: 0, y: 30 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 30 }
          }
          transition={
            reducedMotion
              ? undefined
              : { duration: 0.6, ease: EASE_OUT_EXPO }
          }
        >
          Let&apos;s Build Something Together
        </motion.h2>
        <motion.p
          className="font-body text-lg text-gray-600 mb-10 leading-relaxed"
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={
            reducedMotion || isInView
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 20 }
          }
          transition={
            reducedMotion
              ? undefined
              : { delay: 0.2, duration: 0.6, ease: EASE_OUT_EXPO }
          }
        >
          Whether you&apos;re a sports brand, a local business, or a wellness
          company — if you believe in community and movement, we should talk.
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
              : { delay: 0.4, duration: 0.5, ease: EASE_OUT_EXPO }
          }
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button href="mailto:collab@tmrc.run" variant="primary">
            Get in Touch
          </Button>
          <Button href="/join" variant="secondary">
            Join as a Runner
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
