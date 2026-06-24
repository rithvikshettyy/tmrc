"use client";

import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";

interface MagneticWrapperProps {
  children: React.ReactNode;
  maxDisplacement?: number;
  className?: string;
}

export function MagneticWrapper({
  children,
  maxDisplacement = 10,
  className,
}: MagneticWrapperProps) {
  const { ref, springX, springY, handleMouseMove, handleMouseLeave } =
    useMagnetic(maxDisplacement);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
