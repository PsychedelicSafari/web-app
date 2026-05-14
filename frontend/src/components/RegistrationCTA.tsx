"use client";

// RegistrationCTA + Lanyard — all copy comes from the contactSection singleton.

import { useState } from "react";

import type { ContactSectionData } from "@/lib/sanity/types/home";

const DEFAULTS = {
  eyebrow: "Registration",
  headingPre: "Show us you take this",
  headingEm: "seriously",
  headingPost: ".",
  lead: "We screen everyone. Tell us your dates, your group, what you're drawn to. We reply within 24 hours, WhatsApp is fastest.",
  lanyardName: "Robin Mahlangu",
  lanyardCamp: "Camp Lekker · Cell 4",
  lanyardId: "000142",
  lanyardHint: "Tap to flip",
  cardHeading: "Psychedelic Safari · 2026 cohort",
  cardCaption: "9 days · max 6 · screening req.",
  fieldNameLabel: "Your name",
  fieldNamePlaceholder: "First name is fine",
  fieldEmailLabel: "Email",
  fieldEmailPlaceholder: "you@email.com",
  fieldGroupLabel: "Group",
  fieldTrackLabel: "Track",
  fieldMessageLabel: "What are you drawn to?",
  fieldMessagePlaceholder: "Dates, prior experience, what you'd like the week to feel like.",
  primaryCtaLabel: "Send enquiry",
  primaryCtaSubmittingLabel: "Sending...",
  whatsappLabel: "WhatsApp",
  whatsappHref: "https://wa.me/27795236855",
  successHeading: "Enquiry received",
  successBody:
    "We reply within 24 hours, usually sooner. Look for a WhatsApp message from a South African number. Your ego has been notified.",
  successResetLabel: "Send another",
  finePrint:
    "Screening is mandatory for facilitated experiences. This site does not provide medical advice, consult a qualified professional before any psychedelic experience.",
};

function Lanyard({
  name,
  camp,
  id,
  hint,
}: {
  name: string;
  camp: string;
  id: string;
  hint: string;
}) {
  const [flipped, setFlipped] = useState(false);

  const qrCells = Array.from({ length: 36 }, (_, i) => {
    const code = id.charCodeAt(i % id.length) + i * 7;
    return code % 2 === 0;
  });

  const [firstName, ...restName] = name.split(" ");
  const lastName = restName.join(" ");

  return (
    <div className="lanyard-stage">
      <button
        type="button"
        className={`lanyard ${flipped ? "is-back" : ""}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label="Flip lanyard"
      >
        <span className="lanyard-clip" aria-hidden="true" />
        <span className="lanyard-strap" aria-hidden="true" />

        <span className="lanyard-face lanyard-front">
          <span className="lanyard-mark">PS</span>
          <span className="lanyard-eyebrow">
            <span className="diamond">◆</span> Psychedelic Safari <span className="diamond">◆</span>
          </span>
          <span className="lanyard-name">
            {firstName} <em>{lastName}</em>
          </span>
          <span className="lanyard-role">{camp}</span>
          <span className="lanyard-qr" aria-hidden="true">
            {qrCells.map((filled, i) => (
              <span key={i} style={{ background: filled ? "currentColor" : "transparent" }} />
            ))}
          </span>
          <span className="lanyard-num">No. {id}</span>
        </span>

        <span className="lanyard-face lanyard-back">
          <span className="lanyard-mark">PS</span>
          <span className="lanyard-eyebrow cyan">
            <span className="diamond pink">◆</span> In case of{" "}
            <span className="diamond pink">◆</span>
          </span>
          <span className="lanyard-name">
            Call <em>first</em>
          </span>
          <span className="lanyard-role">
            Medic tent · orange flag
            <br />
            WhatsApp +27 79 523 6855
            <br />
            Camp lead · Robin · cell 12
          </span>
          <span className="lanyard-allergies">
            <span className="lab">Allergies</span>
            <span className="val">none on file</span>
          </span>
          <span className="lanyard-num cyan">No. {id}</span>
        </span>
      </button>
      <p className="lanyard-hint">{hint}</p>
    </div>
  );
}

export function RegistrationCTA({ data }: { data: ContactSectionData | null }) {
  const eyebrow = data?.eyebrow?.trim() || DEFAULTS.eyebrow;
  const headingPre = data?.headingPre?.trim() || DEFAULTS.headingPre;
  const headingEm = data?.headingEm?.trim() || DEFAULTS.headingEm;
  const headingPost = data?.headingPost?.trim() || DEFAULTS.headingPost;
  const lead = data?.lead?.trim() || DEFAULTS.lead;
  const lanyardName = data?.lanyardName?.trim() || DEFAULTS.lanyardName;
  const lanyardCamp = data?.lanyardCamp?.trim() || DEFAULTS.lanyardCamp;
  const lanyardId = data?.lanyardId?.trim() || DEFAULTS.lanyardId;
  const lanyardHint = data?.lanyardHint?.trim() || DEFAULTS.lanyardHint;
  const cardHeading = data?.cardHeading?.trim() || DEFAULTS.cardHeading;
  const cardCaption = data?.cardCaption?.trim() || DEFAULTS.cardCaption;
  const fieldNameLabel = data?.fieldNameLabel?.trim() || DEFAULTS.fieldNameLabel;
  const fieldNamePlaceholder = data?.fieldNamePlaceholder?.trim() || DEFAULTS.fieldNamePlaceholder;
  const fieldEmailLabel = data?.fieldEmailLabel?.trim() || DEFAULTS.fieldEmailLabel;
  const fieldEmailPlaceholder =
    data?.fieldEmailPlaceholder?.trim() || DEFAULTS.fieldEmailPlaceholder;
  const fieldGroupLabel = data?.fieldGroupLabel?.trim() || DEFAULTS.fieldGroupLabel;
  const fieldTrackLabel = data?.fieldTrackLabel?.trim() || DEFAULTS.fieldTrackLabel;
  const fieldMessageLabel = data?.fieldMessageLabel?.trim() || DEFAULTS.fieldMessageLabel;
  const fieldMessagePlaceholder =
    data?.fieldMessagePlaceholder?.trim() || DEFAULTS.fieldMessagePlaceholder;
  const primaryCtaLabel = data?.primaryCtaLabel?.trim() || DEFAULTS.primaryCtaLabel;
  const primaryCtaSubmittingLabel =
    data?.primaryCtaSubmittingLabel?.trim() || DEFAULTS.primaryCtaSubmittingLabel;
  const whatsappLabel = data?.whatsappLabel?.trim() || DEFAULTS.whatsappLabel;
  const whatsappHref = data?.whatsappHref?.trim() || DEFAULTS.whatsappHref;
  const successHeading = data?.successHeading?.trim() || DEFAULTS.successHeading;
  const successBody = data?.successBody?.trim() || DEFAULTS.successBody;
  const successResetLabel = data?.successResetLabel?.trim() || DEFAULTS.successResetLabel;
  const finePrint = data?.finePrint?.trim() || DEFAULTS.finePrint;

  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    group: "1",
    track: "festival",
    message: "",
  });

  function update(k: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source: "registration_cta" }),
      });
      if (!res.ok) {
        const responseData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(responseData.error ?? "Something went wrong, please try again.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong, please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="register" id="register" aria-labelledby="register-heading">
      <div className="register-inner">
        <div className="register-text">
          <p className="eyebrow">
            <span className="diamond">◆</span> {eyebrow} <span className="diamond">◆</span>
          </p>
          <h2 id="register-heading" className="h2 register-headline">
            {headingPre} <em>{headingEm}</em>
            {headingPost}
          </h2>
          <p className="lead" style={{ maxWidth: "44ch" }}>
            {lead}
          </p>

          <Lanyard name={lanyardName} camp={lanyardCamp} id={lanyardId} hint={lanyardHint} />
        </div>

        <div className="register-card">
          <div className="register-card-head">
            <p className="ui-strong">{cardHeading}</p>
            <p className="caption">{cardCaption}</p>
          </div>

          {sent ? (
            <div className="register-success">
              <span className="register-success-mark" aria-hidden="true">
                ◆
              </span>
              <h3 className="h3">{successHeading}</h3>
              <p className="p-small">{successBody}</p>
              <button className="btn btn-ghost" onClick={() => setSent(false)}>
                {successResetLabel}
              </button>
            </div>
          ) : (
            <form className="register-form" onSubmit={submit}>
              <label className="field">
                <span className="field-label">{fieldNameLabel}</span>
                <input
                  className="input"
                  type="text"
                  required
                  value={form.name}
                  onChange={update("name")}
                  placeholder={fieldNamePlaceholder}
                />
              </label>
              <label className="field">
                <span className="field-label">{fieldEmailLabel}</span>
                <input
                  className="input"
                  type="email"
                  required
                  value={form.email}
                  onChange={update("email")}
                  placeholder={fieldEmailPlaceholder}
                />
              </label>
              <div className="field-row">
                <label className="field">
                  <span className="field-label">{fieldGroupLabel}</span>
                  <select className="input" value={form.group} onChange={update("group")}>
                    <option value="1">Solo</option>
                    <option value="2">2 people</option>
                    <option value="3">3 people</option>
                    <option value="4">4–6 people</option>
                  </select>
                </label>
                <label className="field">
                  <span className="field-label">{fieldTrackLabel}</span>
                  <select className="input" value={form.track} onChange={update("track")}>
                    <option value="festival">Festival itinerary</option>
                    <option value="ceremony">Ceremony + integration</option>
                    <option value="forest">Forest walks · sacred sites</option>
                    <option value="custom">Custom itinerary</option>
                  </select>
                </label>
              </div>
              <label className="field">
                <span className="field-label">{fieldMessageLabel}</span>
                <textarea
                  className="input"
                  rows={3}
                  value={form.message}
                  onChange={update("message")}
                  placeholder={fieldMessagePlaceholder}
                />
              </label>

              {error ? (
                <p className="register-error" role="alert" style={{ color: "#c0392b" }}>
                  {error}
                </p>
              ) : null}
              <div className="register-actions">
                <button
                  type="submit"
                  className="btn btn-primary btn-lg"
                  disabled={submitting}
                  aria-busy={submitting}
                >
                  {submitting ? primaryCtaSubmittingLabel : primaryCtaLabel}
                </button>
                <a href={whatsappHref} className="btn btn-whatsapp btn-lg">
                  <svg className="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  {whatsappLabel}
                </a>
              </div>

              <p className="register-fineprint">{finePrint}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
