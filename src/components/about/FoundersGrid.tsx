"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

const founders = [
  {
    name: "Arjun Mehta",
    role: "Founder & Head Pacer",
    bio: "Marathon runner, community builder. Started TMRC because he was tired of running alone.",
    image: "/images/about-founders.jpg",
  },
  {
    name: "Priya Sharma",
    role: "Co-Founder & Events Lead",
    bio: "Ultra runner and logistics wizard. If there's a route in Mumbai, she's mapped it.",
    image: "/images/about-founders.jpg",
  },
  {
    name: "Vikram Desai",
    role: "Community Manager",
    bio: "The voice of TMRC's WhatsApp groups. Keeps 2,500+ runners in sync, somehow.",
    image: "/images/about-founders.jpg",
  },
];

export function FoundersGrid() {
  return (
    <section className="bg-gray-50 py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          The Crew Behind the Crew
        </SectionHeading>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* TODO: CLIENT-CONFIRM — Replace names, roles, bios, and images */}
          {founders.map((person) => (
            <StaggerItem key={person.name}>
              <div className="group">
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-heading text-xl text-brand-navy-dark">
                  {person.name}
                </h3>
                <p className="font-body text-sm text-brand-yellow font-semibold uppercase tracking-wider mt-1">
                  {person.role}
                </p>
                <p className="font-body text-sm text-gray-600 mt-3 leading-relaxed">
                  {person.bio}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
