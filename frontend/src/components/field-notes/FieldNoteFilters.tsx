"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

import { FIELD_NOTE_CATEGORIES } from "@/lib/field-notes";

export function FieldNoteFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const activeCategory = searchParams.get("category") || "all";
  const [search, setSearch] = useState(searchParams.get("q") || "");

  function updateParams(category: string, q: string) {
    const params = new URLSearchParams();
    if (category && category !== "all") params.set("category", category);
    if (q) params.set("q", q);
    const qs = params.toString();
    startTransition(() => {
      router.replace(`/field-notes${qs ? `?${qs}` : ""}`, { scroll: false });
    });
  }

  return (
    <div className="mb-10 space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => updateParams("all", search)}
          className={`rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition-colors ${
            activeCategory === "all"
              ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-cream)]"
              : "border-[var(--color-ink)]/30 bg-transparent text-[var(--color-ink)] hover:border-[var(--color-ink)]"
          }`}
        >
          All
        </button>
        {FIELD_NOTE_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => updateParams(cat.value, search)}
            className={`rounded-full border px-4 py-1.5 text-xs font-bold tracking-wide transition-colors ${
              activeCategory === cat.value
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-cream)]"
                : "border-[var(--color-ink)]/30 bg-transparent text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Search field notes..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          updateParams(activeCategory, e.target.value);
        }}
        className="frame-ink w-full bg-[var(--color-cream)] px-4 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none"
      />
    </div>
  );
}
