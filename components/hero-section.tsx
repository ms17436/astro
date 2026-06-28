import Link from "next/link";

import { siteConfig } from "@/lib/content";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.25),_transparent_40%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-28">
        <div className="relative">
          <p className="text-sm font-semibold tracking-[0.3em] text-amber-300 uppercase">Online astrology consultations</p>
          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Clarity for life decisions through thoughtful astrology guidance.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">{siteConfig.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/book"
              className="rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Book a consultation
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30"
            >
              Explore services
            </Link>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold text-white">1:1</p>
              <p className="mt-2">Personal sessions</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold text-white">Live</p>
              <p className="mt-2">Slot-based booking</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-2xl font-semibold text-white">Secure</p>
              <p className="mt-2">Manual UPI payment</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-amber-900/20">
          <p className="text-sm font-semibold tracking-[0.2em] text-amber-300 uppercase">Why clients come here</p>
          <div className="mt-6 space-y-6">
            {[
              "Career timing and transitions",
              "Marriage and relationship questions",
              "Family, finance, and life direction",
              "Practical remedies with clear next steps",
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <p className="text-base text-white">{item}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-5 text-sm text-amber-100">
            Sessions are designed for people who want a respectful, practical, and structured reading experience online.
          </div>
        </div>
      </div>
    </section>
  );
}
