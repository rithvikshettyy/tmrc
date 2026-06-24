import type { Metadata } from "next";
import { JoinForm } from "@/components/join/JoinForm";

export const metadata: Metadata = {
  title: "Join",
  description:
    "Join TMRC — The Mumbai Run Club. No fees, no barriers. Sign up and find your first run.",
};

export default function JoinPage() {
  return (
    <section className="pt-32 pb-section-lg bg-white min-h-screen">
      <div className="mx-auto max-w-narrow px-6 lg:px-12">
        <h1 className="font-heading text-display-xl text-brand-navy-dark">
          Join TMRC
        </h1>
        <p className="mt-6 font-body text-xl text-gray-600 mb-16">
          No fees. No gatekeeping. Just fill this in and show up at 6 AM.
        </p>
        <JoinForm />
      </div>
    </section>
  );
}
