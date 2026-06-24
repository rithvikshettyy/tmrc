"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

const values = [
  {
    title: "Inclusive by Default",
    description:
      "Every pace is the right pace. We don't gatekeep fitness — we open the gate wider.",
  },
  {
    title: "Consistent, Not Casual",
    description:
      "Four days a week, every week, rain or shine. Consistency builds community.",
  },
  {
    title: "City as Playground",
    description:
      "Mumbai is our track. From its seafronts to its trails, we run every corner of it.",
  },
];

export function MissionValues() {
  return (
    <section className="bg-gray-50 py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          What We Stand For
        </SectionHeading>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {values.map((val) => (
            <StaggerItem key={val.title}>
              <div className="border-t-[3px] border-brand-yellow pt-8">
                <h3 className="font-heading text-2xl text-brand-navy-dark mb-4">
                  {val.title}
                </h3>
                <p className="font-body text-gray-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
