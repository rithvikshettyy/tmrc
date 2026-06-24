"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealText } from "@/components/ui/RevealText";
import { ParallaxImage } from "@/components/ui/ParallaxImage";

export function StorySection() {
  return (
    <section className="py-section-lg">
      <div className="mx-auto max-w-content px-6 lg:px-12">
        <SectionHeading className="text-display-lg mb-16">
          Our Story
        </SectionHeading>

        <div className="grid grid-cols-1 gap-section lg:grid-cols-2 lg:gap-24">
          <div className="space-y-8">
            <RevealText>
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                {/* TODO: CLIENT-CONFIRM */}
                TMRC started in 2019 with a simple idea: what if Mumbai&apos;s
                runners had a crew that felt like home? No memberships, no
                cliques — just a WhatsApp group, a meeting point, and the open
                road.
              </p>
            </RevealText>
            <RevealText delay={0.2}>
              <p className="font-body text-lg text-gray-600 leading-relaxed">
                What began as a handful of friends running Marine Drive at dawn
                grew into a movement. Today, TMRC is 2,500+ runners strong,
                spanning every neighbourhood from Colaba to Thane, every pace
                from 4-minute kilometres to walk-run combos.
              </p>
            </RevealText>
          </div>

          <ParallaxImage
            src="/images/about-community.jpg"
            alt="TMRC runners gathering before a morning run"
            className="aspect-[3/4] lg:mt-12"
          />
        </div>
      </div>
    </section>
  );
}
