export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
          Psychedelic Safari
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-stone-600 md:text-xl">
          Curated psychedelic wellness retreats in South Africa. Small-group
          experiences with professional facilitation, safety screening, and
          integration support.
        </p>
        <div className="mt-10 flex gap-4">
          <a
            href="#about"
            className="rounded-full bg-stone-900 px-8 py-3 text-sm font-medium text-white transition hover:bg-stone-700"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="mb-8 text-3xl font-bold">About</h2>
        <div className="space-y-4 text-stone-600 leading-relaxed">
          <p>
            Psychedelic Safari offers carefully curated wellness retreats in
            South Africa, combining the transformative potential of psychedelic
            experiences with the grounding beauty of the South African
            landscape.
          </p>
          <p>
            Our small-group retreats (3 to 5 participants) are led by
            experienced facilitators with deep roots in the local community.
            Every participant completes a thorough safety screening process
            before acceptance.
          </p>
          <p>
            Integration support is not optional. We provide structured
            follow-through to help participants make sense of their experiences
            and carry insights forward into daily life.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 px-6 py-12 text-center text-sm text-stone-500">
        <p>&copy; {new Date().getFullYear()} Psychedelic Safari. All rights reserved.</p>
        <p className="mt-2">
          This website does not provide medical advice. Always consult a qualified
          healthcare professional before considering any psychedelic experience.
        </p>
      </footer>
    </main>
  );
}
