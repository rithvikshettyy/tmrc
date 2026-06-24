"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";
import { WEEKLY_SCHEDULE } from "@/lib/constants";

export function WeeklySchedule() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          Weekly Schedule
        </SectionHeading>

        <StaggerContainer>
          <div className="hidden md:grid md:grid-cols-5 gap-4 pb-4 border-b-2 border-brand-navy-dark mb-2">
            {["Day", "Time", "Route", "Distance", "Difficulty"].map((h) => (
              <span
                key={h}
                className="font-body text-xs uppercase tracking-[0.2em] text-gray-400"
              >
                {h}
              </span>
            ))}
          </div>
          {/* TODO: CLIENT-CONFIRM — Verify schedule details */}
          {WEEKLY_SCHEDULE.map((run) => (
            <StaggerItem key={run.day}>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2 md:gap-4 py-6 border-b border-gray-100 items-center">
                <span className="font-heading text-xl text-brand-navy-dark">
                  {run.day}
                </span>
                <span className="font-body text-gray-600">{run.time}</span>
                <span className="font-body text-gray-600 font-medium">
                  {run.route}
                </span>
                <span className="font-heading text-lg text-brand-navy">
                  {run.distance}
                </span>
                <span className="inline-flex items-center">
                  <span className="bg-brand-yellow/20 text-brand-navy-dark font-body text-xs font-semibold uppercase tracking-wider px-3 py-1">
                    {run.difficulty}
                  </span>
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
