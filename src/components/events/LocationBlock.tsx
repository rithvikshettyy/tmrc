"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

const locations = [
  {
    name: "Marine Drive",
    address: "Netaji Subhash Chandra Bose Road, Churchgate",
    meetingPoint: "Near Trident Hotel entrance, south end",
    mapPlaceholder: "bg-brand-navy/10",
  },
  {
    name: "Bandra Waterfront",
    address: "Bandra Bandstand Promenade, Bandra West",
    meetingPoint: "Bandstand fort parking area",
    mapPlaceholder: "bg-brand-navy/10",
  },
  {
    name: "Powai Lake",
    address: "Hiranandani Gardens, Powai",
    meetingPoint: "Galleria entrance, near the lake walkway",
    mapPlaceholder: "bg-brand-navy/10",
  },
];

export function LocationBlock() {
  return (
    <section className="bg-gray-50 py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-md mb-16">
          Meeting Points
        </SectionHeading>

        <StaggerContainer className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* TODO: CLIENT-CONFIRM — Verify meeting point addresses */}
          {locations.map((loc) => (
            <StaggerItem key={loc.name}>
              <div>
                <div
                  className={`aspect-[4/3] ${loc.mapPlaceholder} flex items-center justify-center mb-6`}
                >
                  <div className="text-center">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow mb-2">
                      <svg
                        className="h-5 w-5 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="font-body text-xs text-gray-400">Map placeholder</p>
                  </div>
                </div>
                <h3 className="font-heading text-xl text-brand-navy-dark">
                  {loc.name}
                </h3>
                <p className="font-body text-sm text-gray-600 mt-1">
                  {loc.address}
                </p>
                <p className="font-body text-xs text-brand-yellow font-semibold mt-2">
                  Meeting point: {loc.meetingPoint}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
