"use client";

import { useState } from "react";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

interface ContactData {
  eyebrow?: string | null;
  heading?: string | null;
  body?: string | null;
  whatsappNumber?: string | null;
  whatsappMessage?: string | null;
  baseCampLabel?: string | null;
  baseCampName?: string | null;
  baseCampAddress?: string | null;
  responseTimeText?: string | null;
  newsletterHeading?: string | null;
  newsletterBody?: string | null;
  legalDisclaimer?: string | null;
}

export function ContactCTA({ data }: { data?: ContactData | null }) {
  const eyebrow = data?.eyebrow ?? "Get in touch";
  const heading = data?.heading ?? "Ready when you are";
  const body =
    data?.body ??
    "WhatsApp is fastest. We reply within 24 hours, often sooner. Your ego has been notified.";
  const waNumber = data?.whatsappNumber ?? "27795236855";
  const waMessage =
    data?.whatsappMessage ?? "Hi%2C+I%27d+like+to+book+a+Psychedelic+Safari+experience";
  const baseCampLabel = data?.baseCampLabel ?? "Base camp";
  const baseCampName = data?.baseCampName ?? "Panorama Guest House and Forest Sanctuary";
  const baseCampAddress = data?.baseCampAddress ?? "10 Orchard Heights, Newlands, Cape Town";
  const responseTimeText = data?.responseTimeText ?? "Within 24 hours · WhatsApp preferred";
  const newsletterHeading = data?.newsletterHeading ?? "Trip notes in your inbox";
  const newsletterBody =
    data?.newsletterBody ?? 'Mention "updates" in your enquiry. No automated newsletter yet.';
  const legalDisclaimer =
    data?.legalDisclaimer ??
    "This website does not provide medical advice. Psychedelic experiences carry real risks. Always consult a qualified healthcare professional. Screening is mandatory for facilitated experiences we help arrange.";

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "contact_cta" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Something went wrong, please try again.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong, please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-[var(--color-ink)] bg-[var(--color-cream)] px-4 py-16 text-[var(--color-ink)] md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center md:mb-16">
          <p className="font-funk text-[0.65rem] font-bold tracking-[0.35em] text-[var(--color-neon-pink)] uppercase">
            <span className="text-[var(--color-neon-cyan)]">◆</span> {eyebrow}{" "}
            <span className="text-[var(--color-neon-cyan)]">◆</span>
          </p>
          <h2 className="font-funk mt-4 text-3xl font-extrabold md:text-5xl">{heading}</h2>
          <p className="mx-auto mt-6 max-w-lg text-sm text-[var(--color-muted)]">{body}</p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center space-y-8">
            <a
              href={`https://wa.me/${waNumber}?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="frame-ink shadow-hard inline-flex items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 py-4 font-display text-sm font-semibold text-white"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>

            <div className="space-y-4">
              <div className="frame-ink bg-[var(--color-vacation-mint)] p-6">
                <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-[var(--color-teal-frame)] uppercase">
                  {baseCampLabel}
                </p>
                <p className="mt-2 font-display text-sm">{baseCampName}</p>
                <p className="mt-2 text-xs text-[var(--color-muted)]">{baseCampAddress}</p>
              </div>
              <div className="frame-ink bg-[var(--color-cream-warm)] p-6">
                <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-[var(--color-muted)] uppercase">
                  Response time
                </p>
                <p className="mt-2 text-sm">{responseTimeText}</p>
              </div>
            </div>
          </div>

          <div id="enquiry-form" className="frame-ink shadow-hard bg-[var(--color-cream)] p-8">
            <p className="font-display text-xl">Send an enquiry</p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              We reply within 24 hours, usually sooner.
            </p>

            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="font-display text-xl">Enquiry received</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  We will reply within 24 hours, WhatsApp is fastest.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-[0.65rem] font-semibold tracking-[0.2em] text-[var(--color-muted)] uppercase"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="First name is fine"
                    className="frame-ink w-full bg-[var(--color-cream)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-teal-frame)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[0.65rem] font-semibold tracking-[0.2em] text-[var(--color-muted)] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="frame-ink w-full bg-[var(--color-cream)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-teal-frame)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-[0.65rem] font-semibold tracking-[0.2em] text-[var(--color-muted)] uppercase"
                  >
                    What are you looking for?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Dates, group size, what you're drawn to"
                    className="frame-ink w-full resize-none bg-[var(--color-cream)] px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[var(--color-teal-frame)]"
                  />
                </div>

                {error ? (
                  <p role="alert" className="text-sm text-red-700">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={submitting}
                  aria-busy={submitting}
                  className="frame-ink shadow-hard-mustard w-full rounded-full bg-[var(--color-mustard)] py-3.5 font-display text-sm font-semibold tracking-wide text-[var(--color-ink)] disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send enquiry"}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="frame-ink shadow-hard mt-14 flex flex-col gap-6 bg-[var(--color-mustard)] px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="font-display text-lg font-semibold md:text-xl">{newsletterHeading}</p>
            <p className="mt-2 max-w-md text-sm text-[var(--color-ink-soft)]">{newsletterBody}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#enquiry-form"
              className="frame-ink inline-flex items-center justify-center rounded-full bg-[var(--color-ink)] px-8 py-3 text-center font-display text-sm font-semibold text-[var(--color-cream)]"
            >
              Use enquiry form
            </a>
            <a
              href="mailto:kshetra@psychedelicsafari.guide"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-ink)] bg-transparent px-8 py-3 text-center font-display text-sm font-semibold text-[var(--color-ink)]"
            >
              Email directly
            </a>
          </div>
        </div>

        <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-[var(--color-muted)]">
          {legalDisclaimer}
        </p>
      </div>
    </section>
  );
}
