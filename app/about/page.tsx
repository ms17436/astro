import { SectionHeading } from "@/components/section-heading";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="About"
        title="A calm, modern astrology website for Mayank Vashishtha."
        description="This page is designed to present credibility, clarity, and personal connection. Replace the placeholder biography below with the final profile details and achievements."
      />
      <div className="mt-10 grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-amber-300 uppercase">Profile highlights</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Astrology guidance for career, relationships, family, and timing.</p>
            <p>Online-first consultation workflow with secure booking and payment.</p>
            <p>Space for credentials, years of practice, client count, and spiritual approach.</p>
          </div>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-semibold text-white">Suggested biography section</h2>
          <div className="mt-6 space-y-5 text-base leading-8 text-slate-300">
            <p>
              Mayank Vashishtha is presented here as a trusted astrologer offering structured one-to-one consultations for
              clients seeking guidance around career, marriage, finance, family, and personal growth.
            </p>
            <p>
              The website emphasizes clarity and trust rather than overly mystical language, so visitors understand what the
              service includes, how they can prepare, and what happens after booking.
            </p>
            <p>
              Once you share the final personal details, this section can be updated with your background, years of practice,
              spiritual lineage, client success stories, and any media or public credibility markers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
