import { NextRequest, NextResponse } from "next/server";
import { productEnquirySchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rl = checkRateLimit(`enquiry:${ip}`, 12, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = productEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please check the form fields and try again.",
        },
        { status: 400 }
      );
    }

    // Honeypot check
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" });
    }

    const admin = createAdminSupabaseClient();
    if (!admin) {
      // Development preview mode when Supabase service role is not yet configured
      return NextResponse.json({
        ok: true,
        mode: "preview",
        message:
          "Enquiry validated. Connect Supabase credentials to persist enquiries in PostgreSQL.",
      });
    }

    const { data: customer, error: custErr } = await admin
      .from("customers")
      .insert({
        name: parsed.data.name,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
      })
      .select("id")
      .single();

    if (custErr || !customer) {
      return NextResponse.json(
        { error: "Could not save contact details. Please try again." },
        { status: 500 }
      );
    }

    const { data: enquiry, error: enqErr } = await admin
      .from("product_enquiries")
      .insert({
        customer_id: customer.id,
        product_id: parsed.data.productId || null,
        package_id: parsed.data.packageId || null,
        message: parsed.data.message,
        source: parsed.data.source,
        status: "new",
      })
      .select("id")
      .single();

    if (enqErr || !enquiry) {
      return NextResponse.json(
        { error: "Could not save enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: enquiry.id });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
