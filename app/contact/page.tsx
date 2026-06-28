import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/content";

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        eyebrow="Contact"
        title="Reach out for questions before booking."
        description="This form stores inquiries in the backend so the site works as both a lead capture funnel and a consultation booking platform."
      />
      <div className="mt-10 grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
          <p className="text-sm font-semibold tracking-[0.2em] text-amber-300 uppercase">Get in touch</p>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>Phone: {siteConfig.phone}</p>
            <p>Email: {siteConfig.email}</p>
            <p>Location: {siteConfig.location}</p>
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-400">
            For urgent booking questions, this contact page can be paired later with WhatsApp and email automation.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
