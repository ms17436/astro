import { NextResponse } from "next/server";

import { getSupabaseAdmin } from "@/lib/supabase";

type CalComPayload = {
  triggerEvent?: string;
  type?: string;
  payload?: {
    bookingId?: number | string;
    startTime?: string;
    endTime?: string;
    responses?: {
      email?: string;
      name?: string;
    };
  };
};

export async function POST(request: Request) {
  const secret = process.env.CALCOM_WEBHOOK_SECRET;
  const headerSecret = request.headers.get("x-calcom-signature") || request.headers.get("x-webhook-secret");

  if (secret && headerSecret && secret !== headerSecret) {
    return NextResponse.json({ message: "Invalid Cal.com webhook secret." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as CalComPayload;
    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return NextResponse.json({ message: "Supabase is not configured." }, { status: 503 });
    }

    const eventName = body.triggerEvent || body.type;
    const payload = body.payload;
    const email = payload?.responses?.email;

    if (eventName === "BOOKING_CREATED" && email) {
      const { data: customer } = await supabase.from("customers").select("id").eq("email", email).order("created_at", { ascending: false }).limit(1).maybeSingle();

      if (customer) {
        await supabase
          .from("bookings")
          .update({
            calcom_booking_id: payload?.bookingId?.toString() || null,
            slot_start: payload?.startTime || null,
            slot_end: payload?.endTime || null,
            status: "scheduled",
          })
          .eq("customer_id", customer.id)
          .in("status", ["pending_payment", "paid", "scheduled"]);
      }
    }

    if (eventName === "BOOKING_CANCELLED" && email) {
      const { data: customer } = await supabase.from("customers").select("id").eq("email", email).order("created_at", { ascending: false }).limit(1).maybeSingle();

      if (customer) {
        await supabase.from("bookings").update({ status: "cancelled" }).eq("customer_id", customer.id);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid Cal.com webhook payload.";
    return NextResponse.json({ message }, { status: 400 });
  }
}
