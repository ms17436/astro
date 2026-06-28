"use client";

import { useState } from "react";

import { services } from "@/lib/content";
import { formatCurrency } from "@/lib/utils";

type BookingFormProps = {
  preferredService?: string;
};

export function BookingForm({ preferredService }: BookingFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const defaultService = services.find((service) => service.slug === preferredService)?.slug || services[0]?.slug;
  const upiId = process.env.NEXT_PUBLIC_UPI_ID;
  const upiName = process.env.NEXT_PUBLIC_UPI_NAME;
  const upiQrImageUrl = process.env.NEXT_PUBLIC_UPI_QR_IMAGE_URL;

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);

    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { successUrl?: string; message?: string };

      if (!response.ok || !data.successUrl) {
        throw new Error(data.message || "Could not submit your booking.");
      }

      window.location.href = data.successUrl;
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 text-sm text-amber-100">
        Use the same email here and in the live slot widget so the booking webhook can match the appointment correctly.
      </div>
      <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 text-sm text-slate-300">
        <p className="font-semibold text-white">Manual UPI payment</p>
        <p className="mt-2">
          Pay the service amount first using the UPI details below, then submit the transaction or reference number in this
          form.
        </p>
        <div className="mt-3 space-y-1">
          <p>
            UPI ID: <span className="font-medium text-amber-200">{upiId || "Add NEXT_PUBLIC_UPI_ID in .env"}</span>
          </p>
          <p>
            Payee Name: <span className="font-medium text-amber-200">{upiName || "Add NEXT_PUBLIC_UPI_NAME in .env"}</span>
          </p>
        </div>
        {upiQrImageUrl ? (
          <div className="mt-4">
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-400">Optional QR image</p>
            <img src={upiQrImageUrl} alt="UPI QR code" className="h-40 w-40 rounded-2xl border border-white/10 bg-white p-2" />
          </div>
        ) : null}
      </div>
      <label className="grid gap-2 text-sm text-slate-300">
        Service
        <select
          name="serviceSlug"
          defaultValue={defaultService}
          className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none"
        >
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title} - {formatCurrency(service.priceInr)}
            </option>
          ))}
        </select>
      </label>
      <input
        required
        name="name"
        placeholder="Full name"
        className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
      />
      <div className="grid gap-4 md:grid-cols-2">
        <input
          required
          type="email"
          name="email"
          placeholder="Email"
          className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
        />
        <input
          required
          name="phone"
          placeholder="Phone"
          className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
        />
      </div>
      <input
        required
        name="city"
        placeholder="Current city"
        className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
      />
      <div className="grid gap-4 md:grid-cols-3">
        <input
          required
          type="date"
          name="dateOfBirth"
          className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none"
        />
        <input
          required
          type="time"
          name="timeOfBirth"
          className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none"
        />
        <input
          required
          name="placeOfBirth"
          placeholder="Place of birth"
          className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
        />
      </div>
      <textarea
        name="notes"
        rows={4}
        placeholder="Optional note about your question or concern"
        className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
      />
      <input
        required
        name="transactionId"
        placeholder="UPI transaction / reference number"
        className="rounded-2xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 disabled:opacity-60"
      >
        {loading ? "Submitting booking..." : "Submit Booking for Verification"}
      </button>
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
    </form>
  );
}
