import { faqs } from "@/lib/content";

import { SectionHeading } from "@/components/section-heading";

export function FaqSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions before booking"
        description="This section handles the most common concerns around preparation, online sessions, and the booking flow."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {faqs.map((faq) => (
          <article key={faq.question} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
