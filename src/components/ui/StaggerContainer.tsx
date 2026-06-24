"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}

export function StaggerContainer({
  children,
  className,
  threshold = 0.15,
}: StaggerContainerProps) {
  const { ref, isInView } = useInView(threshold);

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={staggerContainer}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {children}
    </motion.div>
  );
}
