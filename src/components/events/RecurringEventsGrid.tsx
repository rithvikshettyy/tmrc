"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

const eventTypes = [
  {
    title: "Tempo Run",
    frequency: "Tuesdays",
    description: "Speed-focused 5K with structured intervals. Push your pace in a group setting.",
    icon: "⚡",
  },
  {
    title: "Easy Run",
    frequency: "Thursdays",
    description: "Conversational pace 8K along the waterfront. Perfect for recovery or beginners.",
    icon: "🌊",
  },
  {
    title: "Long Run",
    frequency: "Saturdays",
    description: "15K+ with pacers. The backbone of marathon training. Fuelling station at midpoint.",
    icon: "🏃",
  },
  {
    title: "Trail Run",
    frequency: "Monthly Sundays",
    description: "Off-road adventures in SGNP, Tungareshwar, and beyond. Different terrain each time.",
    icon: "🌿",
  },
  {
    title: "Social Run",
    frequency: "First Friday",
    description: "5K followed by breakfast. Where new friendships are forged over idli and coffee.",
    icon: "☕",
  },
  {
    title: "Race Prep",
    frequency: "Pre-event",
    description: "Structured sessions before major races. Pacing strategy, nutrition, and group rehearsals.",
    icon: "🎯",
  },
];

export function RecurringEventsGrid() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          Run Types
        </SectionHeading>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {eventTypes.map((event) => (
            <StaggerItem key={event.title}>
              <div className="border border-gray-100 p-8 hover:border-brand-yellow transition-colors duration-300">
                <span className="text-3xl">{event.icon}</span>
                <h3 className="font-heading text-xl text-brand-navy-dark mt-4">
                  {event.title}
                </h3>
                <p className="font-body text-xs uppercase tracking-[0.15em] text-brand-yellow font-semibold mt-1">
                  {event.frequency}
                </p>
                <p className="font-body text-sm text-gray-600 mt-4 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
