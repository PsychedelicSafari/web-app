import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About — Psychedelic Safari",
  description:
    "Two people. One mountain. Kshetra Govindasamy and David Fox-Powell on the ground in Cape Town.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="about-hero about-section" aria-label="Who we are">
          <div className="about-hero-inner">
            <p className="about-eyebrow">◆ WHO WE ARE ◆</p>
            <h1 className="about-h1">
              Two people.
              <br />
              One mountain.
            </h1>
            <p className="about-hero-lead">
              Psychedelic Safari is a two-person practice. Kshetra holds the mountain. David holds
              the infrastructure. Together we hold the container.
            </p>
          </div>
          <div className="about-rainbow-bar" />
        </section>

        {/* ── Kshetra ────────────────────────────────────────────── */}
        <section
          className="about-person-section about-sec-cream about-section"
          aria-label="Kshetra Govindasamy"
        >
          <div className="about-person-inner about-kesh-grid">
            <div className="about-portrait-col">
              <Image
                src="/images/team/kshetra-forest-mugshot.jpg"
                alt="Kshetra Govindasamy in the fynbos on Table Mountain"
                width={280}
                height={280}
                className="about-portrait about-portrait-kesh"
                priority
              />
            </div>

            <div className="about-person-text">
              <p className="about-person-eyebrow">LEAD GUIDE + FACILITATOR</p>
              <h2 className="about-person-name about-kesh-name">Kshetra Govindasamy</h2>
              <p className="about-person-subtitle">Kundalini teacher. Geographer. Fun alchemist.</p>

              <div className="about-body-paras">
                <p className="about-prose">
                  Kshetra has spent decades at the crossroads of Vedic wisdom, movement, and the
                  land itself. A qualified Kundalini Yoga teacher trained in Vedantic philosophy and
                  of Saivite lineage, he doesn&apos;t bring healing to people so much as create the
                  conditions where it becomes possible. His approach is grounded in a simple idea:
                  slowing down isn&apos;t a retreat from life, it&apos;s a prerequisite for living
                  it.
                </p>
                <p className="about-prose">
                  He got here the long way. He ran a mapping firm in London, spent time doing salmon
                  conservation work in Scotland, and responded to disasters in India and Indonesia
                  before crossing the Himalayas by motorbike. South Africa eventually pulled him
                  back. He completed a Master&apos;s in Geography on his return. A formal name for
                  something he&apos;d been doing his whole life: paying close attention to place.
                </p>
                <p className="about-prose">
                  He works out of Cape Town now, guiding everything from half-day immersions in the
                  Newlands forest to multi-day overnight retreats across the Western Cape. Through
                  Psychedelic Safari he works with people at the edges of the city&apos;s festival
                  and ceremony scene, before they go in and after they come out.
                </p>
              </div>

              <blockquote className="about-pullquote">
                <p className="about-pullquote-text">&ldquo;You are the medicine.&rdquo;</p>
              </blockquote>

              <div className="about-chips">
                <span className="about-chip">✦ Certified Tour Guide, Cape Town</span>
                <span className="about-chip">✦ Master&apos;s in Geography</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── David ──────────────────────────────────────────────── */}
        <section
          className="about-person-section about-sec-alt about-section"
          aria-label="David Fox-Powell"
        >
          <div className="about-person-inner about-david-grid">
            <div className="about-person-text">
              <p className="about-person-eyebrow">CO-FOUNDER + OPERATIONS</p>
              <h2 className="about-person-name about-david-name">David Fox-Powell</h2>

              <div className="about-body-paras">
                <p className="about-prose">
                  David is based in Los Angeles. He left graduate school in geological engineering
                  when the pull toward understanding people (and how they heal) became hard to
                  ignore. That path led him into years of fascial bodywork, and then, after burning
                  out, into a career building software infrastructure. Same foundations-first
                  instinct, different mountain.
                </p>
                <p className="about-prose">
                  South Africa has been his home away from home since he first visited in 2006. He
                  came back in March 2026 for an ibogaine journey in the Western Cape and left with
                  a different relationship to the place entirely. He came home knowing what
                  preparation, support, and integration look like when they&apos;re done right, and
                  what most of the internet gets wrong. Psychedelic Safari is the resource he wished
                  existed before he got on the plane.
                </p>
                <p className="about-prose">
                  He handles the technical and operational side of the practice: the platform, the
                  content pipeline, and the connective tissue between Kshetra&apos;s on-the-ground
                  expertise and the people searching for it from Los Angeles, London, or wherever
                  they&apos;re trying to find their way from.
                </p>
              </div>
            </div>

            <div className="about-portrait-col about-david-portrait-col">
              <div className="about-david-circle" role="img" aria-label="David Fox-Powell" />
            </div>
          </div>
        </section>

        {/* ── Values ─────────────────────────────────────────────── */}
        <section className="about-values-section about-section" aria-label="Our values">
          <div className="about-values-inner">
            <div className="about-values-grid">
              <div className="about-value-item">
                <p className="about-value-eyebrow">◆ Screening First</p>
                <h3 className="about-value-heading">Screening First</h3>
                <p className="about-value-body">
                  We take time to understand what you&apos;re looking for before suggesting
                  anything. Not everything is right for everyone.
                </p>
              </div>
              <div className="about-value-item">
                <p className="about-value-eyebrow">◆ Small Groups Only</p>
                <h3 className="about-value-heading">Small Groups Only</h3>
                <p className="about-value-body">
                  Maximum six people per departure. Quality of container matters more than
                  throughput.
                </p>
              </div>
              <div className="about-value-item">
                <p className="about-value-eyebrow">◆ Integration Included</p>
                <h3 className="about-value-heading">Integration Included</h3>
                <p className="about-value-body">
                  The journey doesn&apos;t end at the trailhead. We stay with you through the days
                  after.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section className="about-cta-section" aria-label="Get in touch">
          <div className="about-cta-band">
            <h3 className="about-cta-h3">Meet us on WhatsApp.</h3>
            <p className="about-cta-body">
              The easiest place to start a conversation is a direct message. No forms, no funnels.
            </p>
            <a
              href="https://wa.me/27795236855"
              target="_blank"
              rel="noopener noreferrer"
              className="about-cta-btn"
            >
              WhatsApp →
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
