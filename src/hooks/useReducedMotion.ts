"use client";

import { useReducedMotion as useFMReducedMotion } from "framer-motion";

export function useReducedMotion(): boolean {
  return useFMReducedMotion() ?? false;
}
