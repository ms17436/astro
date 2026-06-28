import { BookingForm } from "@/components/booking-form";
import { CalComEmbed } from "@/components/calcom-embed";
import { SectionHeading } from "@/components/section-heading";

type BookPageProps = {
  searchParams?: Promise<{
    service?: string;
  }>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const params = await searchParams;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <SectionHeading
        eyebrow="Book now"
        title="Pick a live slot, pay by UPI, and submit your booking for verification."
        description="This page is split into two parts: the scheduler handles live availability, while the booking form collects details and your manual UPI payment reference."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-lg font-semibold text-white">Step 2: Share your details and UPI reference</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              This saves the customer, booking intent, and manual UPI payment reference in the backend. Birth details are
              collected here so the astrologer has the required context.
            </p>
          </div>
          <BookingForm preferredService={params?.service} />
        </div>
        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-lg font-semibold text-white">Step 1: Pick your live available slot</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              The scheduler below is ready for Cal.com embed integration. Once the webhook is connected, slot confirmations
              will sync back into the booking record in Supabase.
            </p>
          </div>
          <CalComEmbed serviceLabel="Astrology Consultation" />
        </div>
      </div>
    </section>
  );
}
