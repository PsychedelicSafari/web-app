import Image from "next/image";
import Link from "next/link";

import type { FieldNote } from "@/lib/field-notes";

function formatDate(dateStr: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(dateStr));
}

export function FieldNoteCard({ note }: { note: FieldNote }) {
  return (
    <Link
      href={`/field-notes/${note.slug}`}
      className="frame-ink shadow-hard group flex flex-col overflow-hidden bg-[var(--color-cream-warm)] transition-shadow hover:shadow-hard-mustard"
    >
      {note.featuredImage && (
        <div className="relative h-48 overflow-hidden">
          <Image
            src={note.featuredImage.url}
            alt={note.featuredImage.alt || note.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="memphis-dots pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <span className="w-fit rounded-full border border-[var(--color-ink)] bg-[var(--color-cream)] px-3 py-1 text-[0.6rem] font-bold tracking-[0.15em] uppercase">
          {note.category}
        </span>
        <h3 className="font-display mt-3 text-lg leading-snug group-hover:text-[var(--color-neon-pink)]">
          {note.title}
        </h3>
        {note.subtitle && (
          <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">{note.subtitle}</p>
        )}
        <div className="mt-auto flex items-center gap-3 pt-4 text-[0.65rem] text-[var(--color-muted)]">
          <span>{formatDate(note.publishedAt)}</span>
          <span>·</span>
          <span>{note.readingTime} min read</span>
        </div>
      </div>
    </Link>
  );
}
