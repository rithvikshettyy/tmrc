"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

const collabs = [
  {
    partner: "Nike Run Club",
    project: "Monsoon Miles 2025",
    description: "Co-hosted a 10K rain run through South Mumbai with 800+ runners. Custom Nike merch and hydration stations.",
    image: "/images/collab-brand-01.jpg",
  },
  {
    partner: "Garmin India",
    project: "GPS & Go Series",
    description: "Monthly race-simulation events with Garmin pace tracking. Runners tested new Forerunner models on real routes.",
    image: "/images/collab-brand-02.jpg",
  },
  {
    partner: "Cult.fit",
    project: "Strength for Runners",
    description: "Eight-week cross-training programme pairing TMRC runs with Cult.fit strength sessions.",
    image: "/images/collab-brand-03.jpg",
  },
];

export function PastCollabs() {
  return (
    <section className="bg-gray-50 py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          Past Collaborations
        </SectionHeading>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* TODO: CLIENT-CONFIRM — Replace with real collaboration details */}
          {collabs.map((collab) => (
            <StaggerItem key={collab.partner}>
              <article className="bg-white group">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={collab.image}
                    alt={`${collab.partner} x TMRC — ${collab.project}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="font-body text-xs uppercase tracking-[0.15em] text-brand-yellow font-semibold">
                    {collab.partner}
                  </p>
                  <h3 className="font-heading text-xl text-brand-navy-dark mt-2">
                    {collab.project}
                  </h3>
                  <p className="font-body text-sm text-gray-600 mt-3 leading-relaxed">
                    {collab.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
