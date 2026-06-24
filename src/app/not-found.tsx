import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-white">
      <div className="text-center px-6">
        <p className="font-heading text-display-xl text-brand-navy/10">404</p>
        <h1 className="font-heading text-display-md text-brand-navy-dark -mt-8">
          Wrong route.
        </h1>
        <p className="font-body text-lg text-gray-600 mt-4 mb-10">
          Looks like you veered off course. Let&apos;s get you back on track.
        </p>
        <Button href="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </section>
  );
}
