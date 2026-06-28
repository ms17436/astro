import Link from "next/link";

import { FaqSection } from "@/components/faq-section";
import { HeroSection } from "@/components/hero-section";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { TestimonialsSection } from "@/components/testimonials-section";
import { services } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading
          eyebrow="Services"
          title="Astrology sessions designed around real questions and real decisions."
          description="Each service is built for an online-first experience with intake details, live booking, and manual UPI payment verification."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-8 rounded-[2rem] border border-white/10 bg-white/5 p-8 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Process"
              title="A structured path from inquiry to consultation."
              description="The site is built so clients can move from discovery to booking without needing manual coordination for every step."
            />
          </div>
          <div className="grid gap-4">
            {[
              "Choose the consultation type that fits your need.",
              "Book a live slot using the embedded scheduler.",
              "Pay via UPI and submit your transaction reference.",
              "Wait for payment verification and prepare for your session.",
            ].map((step, index) => (
              <div key={step} className="rounded-3xl border border-white/10 bg-slate-950/60 p-5">
                <p className="text-sm font-semibold text-amber-300">Step {index + 1}</p>
                <p className="mt-2 text-base text-white">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <FaqSection />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-[2rem] border border-amber-300/20 bg-amber-300/10 p-8 text-center">
          <h2 className="text-3xl font-semibold text-white">Ready to book your consultation?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-200">
            Start with the booking page to choose a service, select a live slot, and submit your booking with a manual UPI
            payment reference.
          </p>
          <Link
            href="/book"
            className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950"
          >
            Go to Booking
          </Link>
        </div>
      </section>
    </>
  );
}
