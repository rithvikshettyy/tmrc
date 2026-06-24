import type { Metadata } from "next";
import { WeeklySchedule } from "@/components/events/WeeklySchedule";
import { UpcomingRuns } from "@/components/events/UpcomingRuns";
import { RecurringEventsGrid } from "@/components/events/RecurringEventsGrid";
import { LocationBlock } from "@/components/events/LocationBlock";

export const metadata: Metadata = {
  title: "Events",
  description:
    "TMRC weekly run schedule, upcoming events, and meeting points across Mumbai. Find your run.",
};

export default function EventsPage() {
  return (
    <>
      <section className="pt-32 pb-section bg-white">
        <div className="mx-auto max-w-content px-6 lg:px-12">
          <h1 className="font-heading text-display-xl text-brand-navy-dark">
            Events
          </h1>
          <p className="mt-6 max-w-narrow font-body text-xl text-gray-600">
            Four days a week, every week. Find your run.
          </p>
        </div>
      </section>
      <WeeklySchedule />
      <UpcomingRuns />
      <RecurringEventsGrid />
      <LocationBlock />
    </>
  );
}
