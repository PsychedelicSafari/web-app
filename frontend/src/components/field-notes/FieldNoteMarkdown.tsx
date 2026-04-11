"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function isCalloutBlockquote(children: React.ReactNode): {
  variant: "warning" | "info" | "tip";
} | null {
  const text =
    typeof children === "string"
      ? children
      : Array.isArray(children)
        ? children
            .map((c) => {
              if (typeof c === "string") return c;
              if (c && typeof c === "object" && "props" in c) {
                const props = c.props as { children?: React.ReactNode };
                return typeof props.children === "string" ? props.children : "";
              }
              return "";
            })
            .join("")
        : "";

  if (!text) return null;

  const warningPrefixes = ["⚠️", "🔴", "❌", "⛔", "🚨"];
  const infoPrefixes = ["ℹ️", "❓", "🔵"];
  const tipPrefixes = ["✅", "💚", "🟢", "📝", "💡"];

  for (const prefix of warningPrefixes) {
    if (text.includes(prefix)) return { variant: "warning" };
  }
  for (const prefix of tipPrefixes) {
    if (text.includes(prefix)) return { variant: "tip" };
  }
  for (const prefix of infoPrefixes) {
    if (text.includes(prefix)) return { variant: "info" };
  }

  // Detect bold-start blockquotes as callouts (e.g. "> **Logistics:**")
  if (text.match(/^\*\*[^*]+:\*\*/)) return { variant: "info" };

  return null;
}

const calloutStyles = {
  warning: "border-l-4 border-[var(--color-neon-pink)] bg-[var(--color-neon-pink)]/5",
  info: "border-l-4 border-[var(--color-neon-cyan)] bg-[var(--color-neon-cyan)]/5",
  tip: "border-l-4 border-[var(--color-mustard)] bg-[var(--color-mustard)]/10",
};

const components: Components = {
  h2: ({ children }) => {
    const text = typeof children === "string" ? children : String(children);
    const id = slugify(text);
    return (
      <h2 id={id} className="scroll-mt-24">
        {children}
      </h2>
    );
  },
  h3: ({ children }) => {
    const text = typeof children === "string" ? children : String(children);
    const id = slugify(text);
    return (
      <h3 id={id} className="scroll-mt-24">
        {children}
      </h3>
    );
  },
  blockquote: ({ children }) => {
    const callout = isCalloutBlockquote(children);
    if (callout) {
      return (
        <div
          className={`not-prose my-6 rounded-sm p-5 text-sm leading-relaxed ${calloutStyles[callout.variant]}`}
        >
          {children}
        </div>
      );
    }
    return <blockquote>{children}</blockquote>;
  },
  a: ({ href, children }) => {
    const isExternal = href?.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return <a href={href}>{children}</a>;
  },
};

export function FieldNoteMarkdown({ content }: { content: string }) {
  return (
    <div className="prose prose-lg max-w-none prose-headings:font-[family-name:var(--font-syne)] prose-headings:font-bold prose-headings:tracking-tight prose-a:text-[var(--color-teal-frame)] prose-a:underline-offset-4 prose-blockquote:border-[var(--color-neon-pink)] prose-blockquote:text-[var(--color-ink)]/80 prose-hr:border-[var(--color-ink)]/15 prose-strong:text-[var(--color-ink)] text-[var(--color-ink)]/85">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
