"use client";

import { useState } from "react";

export function FieldNotesSignup() {
  const [email, setEmail] = useState("");
  const [subscribed, setSub] = useState(false);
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
        body: JSON.stringify({ email, source: "field_notes_signup" }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "Something went wrong, please try again.");
      }
      setSub(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong, please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="fn-signup" aria-labelledby="fn-signup-heading">
      <div className="fn-signup-inner">
        {subscribed ? (
          <div className="fn-signup-success">
            <span className="fn-signup-success-mark" aria-hidden="true">
              ◆
            </span>
            <p className="fn-signup-tagline" id="fn-signup-heading">
              You&apos;re on the list.
            </p>
            <p className="fn-signup-fine">
              We&apos;ll be in touch when there&apos;s something worth saying.
            </p>
          </div>
        ) : (
          <>
            <p className="fn-signup-tagline" id="fn-signup-heading">
              Quarterly at most.
              <br />
              Always worth it.
            </p>
            <form className="fn-signup-form" onSubmit={handleSubmit}>
              <input
                className="input"
                type="email"
                placeholder="you@email.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                className="btn btn-primary"
                type="submit"
                disabled={submitting}
                aria-busy={submitting}
              >
                {submitting ? "Subscribing..." : "Subscribe"}
              </button>
            </form>
            {error ? (
              <p role="alert" className="fn-signup-fine" style={{ color: "#c0392b" }}>
                {error}
              </p>
            ) : (
              <p className="fn-signup-fine">No egos were harmed. A few were gently dissolved.</p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
