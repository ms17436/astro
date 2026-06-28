import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/content";

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        eyebrow="Services & pricing"
        title="Choose the consultation that best matches your situation."
        description="These services are already wired into the booking form and manual UPI flow, so pricing and selection stay consistent across the site."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </section>
  );
}
