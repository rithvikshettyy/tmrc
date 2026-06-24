"use client";

import { useInView as useFMInView } from "framer-motion";
import { useRef } from "react";

export function useInView(threshold = 0.3, once = true) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useFMInView(ref, { amount: threshold, once });
  return { ref, isInView };
}
