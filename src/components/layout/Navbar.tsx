"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "@/lib/constants";
import { EASE_OUT_EXPO, DURATION, STAGGER } from "@/lib/motion";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-brand-yellow focus:text-white focus:px-4 focus:py-2 focus:font-body focus:text-sm"
      >
        Skip to content
      </a>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out-expo",
          scrolled
            ? "bg-brand-navy/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto flex max-w-content items-center justify-between px-6 py-4 lg:px-12">
          <Link href="/" className="relative z-10">
            <Image
              src={scrolled ? "/images/logo-tmrc-white.svg" : "/images/logo-tmrc.svg"}
              alt="TMRC — The Mumbai Run Club"
              width={120}
              height={36}
              priority
            />
          </Link>

          <div className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => (
              <MagneticWrapper key={link.href} maxDisplacement={4}>
                <Link
                  href={link.href}
                  className={cn(
                    "font-body text-sm font-medium uppercase tracking-[0.15em] transition-colors duration-300",
                    scrolled
                      ? "text-white/80 hover:text-brand-yellow"
                      : "text-brand-navy hover:text-brand-yellow"
                  )}
                >
                  {link.label}
                </Link>
              </MagneticWrapper>
            ))}
          </div>

          <div className="hidden md:block">
            <Button
              href="/join"
              variant={scrolled ? "secondary" : "primary"}
              className={cn(
                scrolled && "border-white text-white hover:bg-white hover:text-brand-navy"
              )}
            >
              Join TMRC
            </Button>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <motion.span
              className={cn(
                "block h-[2px] w-6 transition-colors",
                mobileOpen || scrolled ? "bg-white" : "bg-brand-navy"
              )}
              animate={mobileOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            />
            <motion.span
              className={cn(
                "block h-[2px] w-6 transition-colors",
                mobileOpen || scrolled ? "bg-white" : "bg-brand-navy"
              )}
              animate={mobileOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-brand-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast }}
          >
            <motion.div
              className="flex flex-col items-center gap-8"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: STAGGER.normal, delayChildren: 0.1 } },
              }}
            >
              {NAV_LINKS.map((link) => (
                <motion.div
                  key={link.href}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: DURATION.normal, ease: EASE_OUT_EXPO },
                    },
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-heading text-4xl text-white hover:text-brand-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: DURATION.normal, ease: EASE_OUT_EXPO },
                  },
                }}
              >
                <Button
                  href="/join"
                  variant="secondary"
                  className="border-white text-white hover:bg-white hover:text-brand-navy mt-4"
                  onClick={() => setMobileOpen(false)}
                >
                  Join TMRC
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
