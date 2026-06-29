import { NextResponse } from "next/server";

import { services } from "@/lib/content";
import { getBaseUrl } from "@/lib/utils";
import { getSupabaseAdmin } from "@/lib/supabase";
import { checkoutSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = checkoutSchema.parse(body);
    const service = services.find((item) => item.slug === input.serviceSlug);

    if (!service) {
      return NextResponse.json({ message: "Selected service was not found." }, { status: 404 });
    }

    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return NextResponse.json(
        { message: "Supabase is not configured yet. Add environment variables to enable booking storage." },
        { status: 503 },
      );
    }

    const { data: customer, error: customerError } = await supabase
      .from("customers")
      .insert({
        name: input.name,
        email: input.email,
        phone: input.phone,
        city: input.city,
        date_of_birth: input.dateOfBirth,
        time_of_birth: input.timeOfBirth,
        place_of_birth: input.placeOfBirth,
      })
      .select("id")
      .single();

    if (customerError || !customer) {
      throw customerError || new Error("Unable to create customer record.");
    }

    const { data: persistedService, error: serviceLookupError } = await supabase
      .from("services")
      .select("id")
      .eq("slug", service.slug)
      .single();

    if (serviceLookupError || !persistedService) {
      throw serviceLookupError || new Error("Unable to resolve selected service.");
    }

    const { data: booking, error: bookingError } = await supabase
      .from("bookings")
      .insert({
        customer_id: customer.id,
        service_id: persistedService.id,
        status: "pending_verification",
        notes: input.notes,
        external_payment_id: input.transactionId,
      })
      .select("id")
      .single();

    if (bookingError || !booking) {
      throw bookingError || new Error("Unable to create booking record.");
    }

    const { error: paymentError } = await supabase.from("payments").insert({
      booking_id: booking.id,
      amount_inr: service.priceInr,
      currency: "INR",
      provider: "upi_manual",
      provider_payment_id: input.transactionId,
      status: "submitted",
      paid_at: new Date().toISOString(),
    });

    if (paymentError) {
      throw paymentError;
    }

    return NextResponse.json({
      successUrl: `${getBaseUrl()}/thank-you?booking=${booking.id}`,
    });
  } catch (error) {
    console.error("Booking submission failed:", error);
    const message =
      (error as { message?: string } | null)?.message || "Unable to submit booking.";
    return NextResponse.json({ message }, { status: 400 });
  }
}
