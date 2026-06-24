"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO, DURATION } from "@/lib/motion";
import { Button } from "@/components/ui/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const headlineWords = ["THE", "MUMBAI", "RUN", "CLUB"];

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-navy-dark">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/hero-run.jpg)" }}
      >
        <div className="absolute inset-0 bg-brand-black/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-content px-6 py-32 text-center lg:px-12">
        <h1 className="font-heading text-display-xl text-white mb-6">
          {headlineWords.map((word, wordIndex) => (
            <span key={word} className="inline-block mr-[0.25em] overflow-hidden">
              {word.split("").map((letter, letterIndex) => {
                const totalIndex = headlineWords
                  .slice(0, wordIndex)
                  .reduce((acc, w) => acc + w.length, 0) + letterIndex;

                return (
                  <motion.span
                    key={`${word}-${letterIndex}`}
                    className="inline-block"
                    initial={reducedMotion ? undefined : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={
                      reducedMotion
                        ? undefined
                        : {
                            duration: 0.8,
                            ease: EASE_OUT_EXPO,
                            delay: totalIndex * 0.04,
                          }
                    }
                  >
                    {letter}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          className="mx-auto max-w-narrow font-body text-lg text-white/80 md:text-xl"
          initial={reducedMotion ? undefined : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? undefined
              : { delay: 1.0, duration: DURATION.normal, ease: EASE_OUT_EXPO }
          }
        >
          Mumbai&apos;s largest independent running community. Every pace. Every
          route. Every sunrise.
        </motion.p>

        <motion.div
          className="mt-10"
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? undefined
              : { delay: 1.3, duration: 0.5, ease: EASE_OUT_EXPO }
          }
        >
          <Button href="/join" variant="primary" className="bg-brand-yellow text-brand-navy-dark hover:bg-brand-yellow-light">
            Join the Crew
          </Button>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={reducedMotion ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reducedMotion ? undefined : { delay: 2, duration: 1 }}
      >
        <motion.div
          className="h-12 w-[1px] bg-white/40"
          animate={reducedMotion ? undefined : { scaleY: [0, 1, 0] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
          style={{ originY: 0 }}
        />
      </motion.div>
    </section>
  );
}
