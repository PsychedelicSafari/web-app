"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <h2 className="mb-4 text-xl font-semibold text-stone-900">Something went wrong</h2>
      <p className="mb-6 text-sm text-stone-600">{error.message}</p>
      <button
        onClick={() => reset()}
        className="rounded bg-emerald-700 px-4 py-2 text-sm text-white hover:bg-emerald-800"
      >
        Try again
      </button>
    </div>
  );
}
