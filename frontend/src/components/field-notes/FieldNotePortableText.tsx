"use client";

import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { PortableTextReactComponents } from "@portabletext/react";
import type { TypedObject } from "@portabletext/types";
import { urlFor } from "@/lib/sanity/image";
import type { SanityImageSource } from "@sanity/image-url";

interface PortableImage {
  _type: "image";
  asset?: SanityImageSource;
  alt?: string;
  caption?: string;
}

const components: Partial<PortableTextReactComponents> = {
  block: {
    h2: ({ children }) => (
      <h2 className="font-funk mt-10 mb-4 text-2xl font-bold tracking-tight md:text-3xl scroll-mt-24">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-funk mt-8 mb-3 text-xl font-bold scroll-mt-24">{children}</h3>
    ),
    h4: ({ children }) => <h4 className="font-funk mt-6 mb-2 text-lg font-bold">{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-[var(--color-neon-pink)] bg-[var(--color-neon-pink)]/5 px-5 py-4 text-sm italic leading-relaxed">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="my-4 text-sm leading-relaxed text-[var(--color-ink)]/85 md:text-base">
        {children}
      </p>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-[var(--color-ink)]">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    code: ({ children }) => (
      <code className="rounded bg-[var(--color-vacation-mint)] px-1.5 py-0.5 font-mono text-sm">
        {children}
      </code>
    ),
    link: ({ value, children }) => {
      const href = value?.href ?? "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-[var(--color-teal-frame)] underline underline-offset-4"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: PortableImage }) => {
      if (!value.asset) return null;
      const src = urlFor(value as SanityImageSource)
        .width(800)
        .url();
      return (
        <figure className="my-8">
          <div className="frame-ink relative aspect-[16/10] overflow-hidden">
            <Image
              src={src}
              alt={value.alt ?? ""}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          {value.caption && (
            <figcaption className="mt-3 text-center text-xs italic text-[var(--color-muted)]">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export function FieldNotePortableText({ content }: { content: TypedObject[] }) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:font-[family-name:var(--font-syne)]">
      <PortableText value={content} components={components} />
    </div>
  );
}
