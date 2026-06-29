import { NextResponse } from "next/server";

import { getSupabaseAdmin } from "@/lib/supabase";
import { contactSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const input = contactSchema.parse(body);
    const supabase = getSupabaseAdmin();

    if (!supabase) {
      return NextResponse.json(
        { message: "Supabase is not configured yet. Add environment variables to enable contact storage." },
        { status: 503 },
      );
    }

    const { error } = await supabase.from("contact_requests").insert({
      name: input.name,
      email: input.email,
      phone: input.phone,
      message: input.message,
      source: "website_contact_form",
    });

    if (error) {
      throw error;
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact submission failed:", error);
    const message =
      (error as { message?: string } | null)?.message || "Unable to submit contact form.";
    return NextResponse.json({ message }, { status: 400 });
  }
}
