"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { clipRevealBottom, EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: React.ReactNode;
  as?: "h2" | "h3";
  accent?: boolean;
  className?: string;
}

export function SectionHeading({
  children,
  as: Tag = "h2",
  accent = true,
  className,
}: SectionHeadingProps) {
  const { ref, isInView } = useInView(0.3);
  const reducedMotion = useReducedMotion();

  return (
    <div ref={ref}>
      <div className="overflow-hidden">
        <motion.div
          initial={reducedMotion ? undefined : "hidden"}
          animate={reducedMotion || isInView ? "visible" : "hidden"}
          variants={clipRevealBottom}
        >
          <Tag
            className={cn(
              "font-heading text-display-md text-brand-navy-dark",
              className
            )}
          >
            {children}
          </Tag>
        </motion.div>
      </div>
      {accent && (
        <motion.div
          className="mt-4 h-[3px] w-16 bg-brand-yellow origin-left"
          initial={reducedMotion ? undefined : { scaleX: 0 }}
          animate={
            reducedMotion || isInView ? { scaleX: 1 } : { scaleX: 0 }
          }
          transition={{ delay: 0.6, duration: 0.6, ease: EASE_OUT_EXPO }}
        />
      )}
    </div>
  );
}
