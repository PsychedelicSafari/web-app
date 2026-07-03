// FieldNotesAgenda. Homepage field-notes preview section.
// Mirrors EventAgenda structurally (same global section chrome) so the blog hub
// and its latest articles get an internal link path from the homepage body, not
// just the nav and footer. Cards reuse the fn-card visual grammar from the field-notes pages.

export type NotePreview = {
  _id: string;
  title: string;
  subtitle?: string;
  slug: string;
  category: string;
  readingTime?: number;
};

const DEFAULTS = {
  eyebrow: "FIELD NOTES",
  heading: "Notes from the field.",
  lead: "Preparation, integration, and the territory itself. Slow writing on what actually happens before, during, and after the work.",
  previewCount: 3,
  viewAllLabel: "Read all field notes →",
  viewAllHref: "/field-notes",
  readLabel: "Read →",
};

const CATEGORY_LABEL: Record<string, string> = {
  integration: "INTEGRATION",
  territory: "TERRITORY",
  preparation: "PREPARATION",
  "on-playa": "ON-PLAYA",
  festivals: "ON-PLAYA",
  "sacred-sites": "TERRITORY",
  "plant-medicine": "INTEGRATION",
};

const NOTE_SHADOWS = ["fna-card-pink", "fna-card-cyan", "fna-card-orange"] as const;

const notesCss = `
.fna-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}
.fna-card {
  background: var(--bg-card, var(--bg));
  border: 1px solid var(--line-ink);
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 26px;
  height: 100%;
  text-decoration: none;
  color: inherit;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
}
.fna-card:hover { transform: translate(-2px, -2px); }
.fna-card-pink   { box-shadow: 4px 4px 0 0 var(--neon-pink); }
.fna-card-cyan   { box-shadow: 4px 4px 0 0 var(--neon-cyan); }
.fna-card-orange { box-shadow: 4px 4px 0 0 #ff7a2a; }
.fna-card-pink:hover   { box-shadow: 6px 6px 0 0 var(--neon-pink); }
.fna-card-cyan:hover   { box-shadow: 6px 6px 0 0 var(--neon-cyan); }
.fna-card-orange:hover { box-shadow: 6px 6px 0 0 #ff7a2a; }
.fna-card-cat {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 10px;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--neon-pink);
  margin: 0;
}
.fna-card-title {
  margin: 2px 0 0;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.125rem;
  line-height: 1.15;
  letter-spacing: -0.01em;
  color: var(--fg);
  transition: color 0.15s;
}
.fna-card:hover .fna-card-title { color: var(--neon-pink); }
.fna-card-excerpt {
  margin: 4px 0 0;
  font-family: var(--font-editorial);
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--fg-2);
}
.fna-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid var(--line);
  flex-wrap: wrap;
}
.fna-card-meta {
  font-family: var(--font-ui);
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--fg-3);
}
.fna-card-read {
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--fg-3);
  flex-shrink: 0;
  transition: color 0.15s;
}
.fna-card:hover .fna-card-read { color: var(--neon-pink); }
.fna-foot {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--line-ink);
}
.fna-btn-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--vac-mustard);
  color: var(--vac-ink);
  font-family: var(--font-ui);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.03em;
  padding: 10px 22px;
  border-radius: var(--radius-pill, 999px);
  border: 1px solid var(--vac-ink);
  text-decoration: none;
}
.fna-btn-pill:hover { box-shadow: 3px 3px 0 0 var(--vac-ink); }
@media (max-width: 860px) {
  .fna-grid { grid-template-columns: 1fr; }
}
`;

export function FieldNotesAgenda({ notes }: { notes: NotePreview[] }) {
  const safeNotes = (notes ?? []).filter((n) => n && n.slug);
  const previewNotes = safeNotes.slice(0, DEFAULTS.previewCount);

  if (previewNotes.length === 0) return null;

  return (
    <>
      <style>{notesCss}</style>
      <section className="agenda" id="field-notes" aria-labelledby="field-notes-heading">
        <div className="agenda-inner">
          <header className="agenda-head">
            <p className="eyebrow">
              <span className="diamond">◆</span> {DEFAULTS.eyebrow}{" "}
              <span className="diamond">◆</span>
            </p>
            <h2 id="field-notes-heading" className="h2">
              {DEFAULTS.heading}
            </h2>
            <p className="lead" style={{ fontStyle: "italic", maxWidth: "52ch" }}>
              {DEFAULTS.lead}
            </p>
          </header>

          <ul className="fna-grid" role="list" aria-label="Latest field notes">
            {previewNotes.map((note, i) => (
              <li key={note._id} style={{ display: "flex" }}>
                <a href={`/field-notes/${note.slug}`} className={`fna-card ${NOTE_SHADOWS[i % 3]}`}>
                  <p className="fna-card-cat">
                    {CATEGORY_LABEL[note.category?.toLowerCase()] ??
                      note.category?.toUpperCase() ??
                      "FIELD NOTE"}
                  </p>
                  <h3 className="fna-card-title">{note.title}</h3>
                  {note.subtitle && <p className="fna-card-excerpt">{note.subtitle}</p>}
                  <div className="fna-card-foot">
                    <span className="fna-card-meta">
                      {note.readingTime ? `${note.readingTime} min read` : "Field note"}
                    </span>
                    <span className="fna-card-read">{DEFAULTS.readLabel}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="fna-foot">
            <a href={DEFAULTS.viewAllHref} className="fna-btn-pill">
              {DEFAULTS.viewAllLabel}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
