import type { Metadata } from "next";
import { PartnershipPitch } from "@/components/collab/PartnershipPitch";
import { PastCollabs } from "@/components/collab/PastCollabs";
import { WorkWithUsCTA } from "@/components/collab/WorkWithUsCTA";

export const metadata: Metadata = {
  title: "Collaborate",
  description:
    "Partner with TMRC — Mumbai's largest independent running community. Co-branded runs, events, and experiences.",
};

export default function CollabPage() {
  return (
    <>
      <section className="pt-32 pb-section bg-white">
        <div className="mx-auto max-w-content px-6 lg:px-12">
          <h1 className="font-heading text-display-xl text-brand-navy-dark">
            Collaborate
          </h1>
          <p className="mt-6 max-w-narrow font-body text-xl text-gray-600">
            We bring brands to the streets — and runners to your brand.
          </p>
        </div>
      </section>
      <PartnershipPitch />
      <PastCollabs />
      <WorkWithUsCTA />
    </>
  );
}
