"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";

const partners = [
  "Nike Run Club",
  "Asics",
  "GoPro",
  "Garmin",
  "Cult.fit",
  "Red Bull",
  "Hoka",
  "New Balance",
];

export function CollabStrip() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="border-y border-gray-200 py-12 overflow-hidden">
      <div className="mx-auto max-w-content px-6 lg:px-12 mb-8">
        <p className="font-body text-xs uppercase tracking-[0.2em] text-gray-400">
          Trusted by
        </p>
      </div>

      {reducedMotion ? (
        <div className="mx-auto max-w-content px-6 lg:px-12">
          <div className="flex flex-wrap gap-12 items-center justify-center">
            {partners.map((name) => (
              <span
                key={name}
                className="font-body text-lg font-semibold text-gray-300 hover:text-brand-navy transition-colors duration-300"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="group relative flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
            {[...partners, ...partners].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="whitespace-nowrap font-body text-xl font-semibold text-gray-300 hover:text-brand-navy transition-colors duration-300 cursor-default"
              >
                {/* TODO: CLIENT-CONFIRM — Replace with actual partner logos */}
                {name}
              </span>
            ))}
          </div>
          <div
            className="animate-marquee flex shrink-0 items-center gap-16 pr-16 group-hover:[animation-play-state:paused]"
            aria-hidden="true"
          >
            {[...partners, ...partners].map((name, i) => (
              <span
                key={`dup-${name}-${i}`}
                className="whitespace-nowrap font-body text-xl font-semibold text-gray-300 hover:text-brand-navy transition-colors duration-300 cursor-default"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
