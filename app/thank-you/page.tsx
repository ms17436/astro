import Link from "next/link";

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
      <div className="rounded-[2rem] border border-emerald-400/20 bg-emerald-400/10 p-10">
        <h1 className="text-4xl font-semibold text-white">Booking request received</h1>
        <p className="mt-4 text-lg leading-8 text-slate-200">
          Your booking and UPI payment reference were submitted successfully. You can verify the payment in Supabase and then
          confirm the consultation manually.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950"
        >
          Return to home
        </Link>
      </div>
    </section>
  );
}
