"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

export function EditorialSection() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24 items-start">
          <SectionHeading className="text-display-lg">
            We run the city.
          </SectionHeading>

          <StaggerContainer className="space-y-6">
            <StaggerItem>
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                From the salt air of Marine Drive at dawn to the quiet trails
                around Powai Lake, TMRC is where Mumbai&apos;s runners find their
                rhythm. We don&apos;t just log kilometres — we build a community
                that shows up, rain or shine.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                Whether you&apos;re chasing a personal best or finding your first
                5K, there&apos;s a run for you. Four days a week, every week. No
                membership fees, no barriers — just show up and run.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>

      <div className="mt-section">
        <ParallaxImage
          src="/images/event-marine-drive.jpg"
          alt="Runners on Marine Drive at sunrise"
          className="h-[50vh] md:h-[70vh]"
          speed={15}
        />
      </div>
    </section>
  );
}
