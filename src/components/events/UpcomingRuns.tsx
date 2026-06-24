"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";
import { Button } from "@/components/ui/Button";

const upcomingRuns = [
  {
    title: "Mumbai Marathon Prep Run",
    date: "July 12, 2026",
    location: "Marine Drive → Haji Ali → Worli",
    distance: "30K",
    image: "/images/event-marine-drive.jpg",
    description: "Official long run in prep for the Mumbai Marathon. Pacers at 5:00, 5:30, and 6:00/km.",
  },
  {
    title: "Sunrise Trail Series #8",
    date: "July 19, 2026",
    location: "Sanjay Gandhi National Park",
    distance: "12K Trail",
    image: "/images/event-powai.jpg",
    description: "Monthly trail run through SGNP. Moderate terrain with elevation. Bring headlamp.",
  },
];

export function UpcomingRuns() {
  return (
    <section className="bg-gray-50 py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          Upcoming Runs
        </SectionHeading>

        <StaggerContainer className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* TODO: CLIENT-CONFIRM — Replace with real upcoming events */}
          {upcomingRuns.map((run) => (
            <StaggerItem key={run.title}>
              <article className="bg-white overflow-hidden group">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={run.image}
                    alt={run.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 right-4 bg-white px-4 py-2">
                    <span className="font-heading text-lg text-brand-navy-dark">
                      {run.distance}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <p className="font-body text-sm text-brand-yellow font-semibold uppercase tracking-wider">
                    {run.date}
                  </p>
                  <h3 className="font-heading text-2xl text-brand-navy-dark mt-2">
                    {run.title}
                  </h3>
                  <p className="font-body text-sm text-gray-400 mt-1">
                    {run.location}
                  </p>
                  <p className="font-body text-gray-600 mt-4 leading-relaxed">
                    {run.description}
                  </p>
                  <Button variant="ghost" className="mt-6">
                    RSVP
                  </Button>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
