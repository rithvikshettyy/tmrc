"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";
import { StatNumber } from "@/components/ui/StatNumber";

const pitchStats = [
  { value: 2500, suffix: "+", label: "Active Runners" },
  { value: 50000, suffix: "+", label: "Monthly Social Reach" },
  { value: 520, suffix: "+", label: "Events Hosted" },
  { value: 95, suffix: "%", label: "Retention Rate" },
];

export function PartnershipPitch() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading className="text-display-md mb-8">
              Why Partner with TMRC?
            </SectionHeading>
            <div className="space-y-6">
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                TMRC isn&apos;t a brand — it&apos;s a community with a pulse.
                Our runners are engaged, active, and fiercely loyal. When we
                partner, we don&apos;t slap logos — we build experiences.
              </p>
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                From co-branded runs and product testing to pop-up events and
                content creation, we bring your brand to the streets of Mumbai —
                literally.
              </p>
            </div>
          </div>

          <StaggerContainer className="grid grid-cols-2 gap-8">
            {/* TODO: CLIENT-CONFIRM — Verify stats */}
            {pitchStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="bg-brand-navy p-6 text-center">
                  <StatNumber
                    value={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
