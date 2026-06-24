import { Hero } from "@/components/home/Hero";
import { StatBand } from "@/components/home/StatBand";
import { EditorialSection } from "@/components/home/EditorialSection";
import { EventCards } from "@/components/home/EventCards";
import { ManifestoTeaser } from "@/components/home/ManifestoTeaser";
import { CollabStrip } from "@/components/home/CollabStrip";
import { JoinCTA } from "@/components/home/JoinCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatBand />
      <EditorialSection />
      <EventCards />
      <ManifestoTeaser />
      <CollabStrip />
      <JoinCTA />
    </>
  );
}
