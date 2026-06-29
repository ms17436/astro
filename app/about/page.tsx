import { SectionHeading } from "@/components/section-heading";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <SectionHeading
        eyebrow="About"
        title="Modern astrology guidance from Mayank Vashishtha."
        description="Presenting credibility, clarity, and personal connection."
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
              Mayank Vashishtha is a practising Vedic astrologer with over a decade of experience helping individuals make sense of pivotal moments in their lives — career transitions, relationship decisions, family challenges, and questions of timing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
