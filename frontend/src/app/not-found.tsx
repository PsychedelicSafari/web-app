import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4">
      <h2 className="mb-4 text-xl font-semibold text-stone-900">404 — Page Not Found</h2>
      <p className="mb-6 text-sm text-stone-600">The page you are looking for does not exist.</p>
      <Link
        href="/"
        className="rounded bg-emerald-700 px-4 py-2 text-sm text-white hover:bg-emerald-800"
      >
        Return home
      </Link>
    </div>
  );
}
