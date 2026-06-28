import Link from "next/link";

export default function CancelledPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10">
        <h1 className="text-4xl font-semibold text-white">Booking not submitted</h1>
        <p className="mt-4 text-lg leading-8 text-slate-200">
          If you did not finish the form or skipped the UPI reference, simply return to the booking page and submit it again
          when ready.
        </p>
        <Link
          href="/book"
          className="mt-8 inline-flex rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950"
        >
          Return to booking
        </Link>
      </div>
    </section>
  );
}
