import type { Metadata } from "next";
import { StorySection } from "@/components/about/StorySection";
import { MissionValues } from "@/components/about/MissionValues";
import { CommunityGallery } from "@/components/about/CommunityGallery";
import { FoundersGrid } from "@/components/about/FoundersGrid";
import { RouteMapVibe } from "@/components/about/RouteMapVibe";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story behind TMRC — Mumbai's largest independent running community. Our mission, values, and the crew that keeps it moving.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-section bg-white">
        <div className="mx-auto max-w-content px-6 lg:px-12">
          <h1 className="font-heading text-display-xl text-brand-navy-dark">
            About TMRC
          </h1>
          <p className="mt-6 max-w-narrow font-body text-xl text-gray-600">
            What started as a morning run became a movement.
          </p>
        </div>
      </section>
      <StorySection />
      <MissionValues />
      <CommunityGallery />
      <FoundersGrid />
      <RouteMapVibe />
    </>
  );
}
