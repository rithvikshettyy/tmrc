"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const events = [
  {
    title: "Dawn Dash",
    subtitle: "Weekday Run",
    date: "Every Tue & Thu",
    location: "Marine Drive / Bandra",
    distance: "5K – 8K",
    image: "/images/event-marine-drive.jpg",
  },
  {
    title: "Sealink Sunrise",
    subtitle: "Weekend Long Run",
    date: "Every Saturday",
    location: "Bandra–Worli Sealink Loop",
    distance: "15K",
    image: "/images/event-sealink.jpg",
  },
  {
    title: "Trail Sunday",
    subtitle: "Long Run",
    date: "Every Sunday",
    location: "Powai Lake Trail",
    distance: "21K",
    image: "/images/event-powai.jpg",
  },
];

export function EventCards() {
  return (
    <section className="bg-gray-50 py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <div className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading>Weekly Runs</SectionHeading>
          <Button href="/events" variant="ghost">
            See all events
          </Button>
        </div>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <StaggerItem key={event.title}>
              <motion.article
                className="group relative overflow-hidden bg-white"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={event.image}
                    alt={`${event.title} — ${event.location}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-brand-yellow px-3 py-1">
                    <span className="font-body text-xs font-bold uppercase tracking-wider text-brand-navy-dark">
                      {event.subtitle}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl text-brand-navy-dark">
                    {event.title}
                  </h3>
                  <p className="mt-2 font-body text-sm text-gray-600">
                    {event.date}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-body text-xs uppercase tracking-wider text-gray-400">
                      {event.location}
                    </span>
                    <span className="font-heading text-lg text-brand-navy">
                      {event.distance}
                    </span>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
