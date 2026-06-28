import { testimonials } from "@/lib/content";

import { SectionHeading } from "@/components/section-heading";

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        eyebrow="Trust"
        title="Clients value calm guidance, clarity, and practical direction."
        description="Use these testimonials as a starting point now; they can be replaced with verified client reviews later."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-base leading-7 text-slate-200">“{testimonial.quote}”</p>
            <p className="mt-6 text-sm font-semibold text-white">{testimonial.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
