"use client";

import Image from "next/image";
import { StaggerContainer } from "@/components/ui/StaggerContainer";
import { StaggerItem } from "@/components/ui/StaggerItem";

const images = [
  { src: "/images/event-marine-drive.jpg", alt: "Runners on Marine Drive", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/event-bandra.jpg", alt: "Bandra waterfront run", span: "" },
  { src: "/images/event-sealink.jpg", alt: "Sealink sunrise view", span: "" },
  { src: "/images/about-community.jpg", alt: "Community gathering post-run", span: "md:col-span-2" },
  { src: "/images/event-powai.jpg", alt: "Powai lake trail runners", span: "" },
];

export function CommunityGallery() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {images.map((img) => (
            <StaggerItem
              key={img.src}
              className={`relative overflow-hidden ${img.span}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
