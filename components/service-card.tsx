import Link from "next/link";

import type { Service } from "@/lib/content";
import { formatCurrency } from "@/lib/utils";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article
      className={`rounded-3xl border p-6 ${
        service.featured ? "border-amber-300/40 bg-amber-300/10" : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{service.title}</h3>
          <p className="mt-2 text-sm text-slate-300">{service.description}</p>
        </div>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{service.duration}</span>
      </div>
      <p className="mt-6 text-3xl font-semibold text-white">{formatCurrency(service.priceInr)}</p>
      <ul className="mt-6 space-y-3 text-sm text-slate-300">
        {service.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className="mt-2 h-2 w-2 rounded-full bg-amber-300" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <Link
        href={`/book?service=${service.slug}`}
        className="mt-8 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
      >
        Choose this service
      </Link>
    </article>
  );
}
