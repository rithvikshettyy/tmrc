export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin border-2 border-brand-navy border-t-transparent rounded-full" />
        <p className="font-body text-sm text-gray-400 uppercase tracking-[0.2em]">
          Loading
        </p>
      </div>
    </div>
  );
}
