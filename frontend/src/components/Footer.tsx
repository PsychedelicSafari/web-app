"use client";

// Footer — ported from Footer.jsx in the Claude Design bundle.

import { useState } from "react";

function FooterSubscribe() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Something went wrong, please try again.");
      }
      setSubscribed(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong, please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (subscribed) {
    return <p className="p-small">You&apos;re on the list. We&apos;ll be in touch.</p>;
  }

  return (
    <>
      <form className="footer-sub" onSubmit={handleSubmit}>
        <input
          className="input"
          type="email"
          placeholder="you@email.com"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button
          className="btn btn-primary btn-sm"
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
        >
          {submitting ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      {error ? (
        <p role="alert" className="caption" style={{ marginTop: 10, color: "#c0392b" }}>
          {error}
        </p>
      ) : null}
    </>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" aria-labelledby="footer-heading">
      <div className="footer-rainbow" aria-hidden="true" />
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2 id="footer-heading" className="footer-wordmark">
              Psychedelic <em>Safari</em>
            </h2>
            <p className="caption">Cape Town · South Africa</p>
            <p className="p-small footer-blurb">
              Curated guide network for psychedelic wellness, festivals, and sacred sites. Base
              camp: Panorama Guest House, Newlands Forest.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <h3 className="footer-label">Explore</h3>
            <a href="#tours">Tours</a>
            <a href="/the-circuit">The Circuit</a>
            <a href="/field-notes">Field Notes</a>
            <a href="#territory">Territory</a>
            <a href="#register">Register</a>
          </nav>

          <div className="footer-contact">
            <h3 className="footer-label">Reach us</h3>
            <a href="https://wa.me/27795236855">WhatsApp · +27 79 523 6855</a>
            <a href="mailto:kshetra@psychedelicsafari.guide">kshetra@psychedelicsafari.guide</a>
            <a
              href="https://www.panoramaguesthouse.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="caption"
            >
              10 Orchard Heights, Newlands
              <br />
              Cape Town, ZA
            </a>
            <div className="footer-socials" aria-label="Social">
              <a href="https://wa.me/27795236855" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="Website">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
                </svg>
              </a>
            </div>
          </div>

          <aside className="footer-aside">
            <h3 className="footer-label">Trip notes</h3>
            <p className="p-small">
              Quarterly dispatches. No automated newsletter — we send one when we have something to
              say.
            </p>
            <FooterSubscribe />
            <p className="caption" style={{ marginTop: 14 }}>
              No egos were harmed in the making of this website. A few were gently dissolved.
            </p>
          </aside>
        </div>

        <div className="footer-base">
          <p className="caption">© {year} Psychedelic Safari · All rights reserved.</p>
          <p className="caption footer-disclaim">
            This website does not provide medical advice. Psychedelic experiences carry real risks.
            Always consult a qualified healthcare professional. Screening is mandatory for
            facilitated experiences we help arrange.
          </p>
        </div>
      </div>
    </footer>
  );
}
