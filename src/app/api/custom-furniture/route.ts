import { NextRequest, NextResponse } from "next/server";
import {
  ALLOWED_UPLOAD_MIME_TYPES,
  customFurnitureSchema,
  MAX_UPLOAD_BYTES,
} from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rl = checkRateLimit(`custom:${ip}`, 8, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const formData = await req.formData();
    const raw = {
      fullName: String(formData.get("fullName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      furnitureType: String(formData.get("furnitureType") || ""),
      roomType: String(formData.get("roomType") || ""),
      dimensions: String(formData.get("dimensions") || ""),
      material: String(formData.get("material") || ""),
      finish: String(formData.get("finish") || ""),
      budget: String(formData.get("budget") || ""),
      requirements: String(formData.get("requirements") || ""),
      website: String(formData.get("website") || ""),
    };

    const parsed = customFurnitureSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ||
            "Please review your custom furniture details.",
        },
        { status: 400 }
      );
    }

    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" });
    }

    const file = formData.get("referenceImage") as File | null;
    if (file && file.size > 0) {
      if (
        !ALLOWED_UPLOAD_MIME_TYPES.includes(
          file.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number]
        )
      ) {
        return NextResponse.json(
          {
            error:
              "Unsupported image format. Please upload a JPG, PNG, or WebP image.",
          },
          { status: 400 }
        );
      }
      if (file.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { error: "Reference image must be 5 MB or smaller." },
          { status: 400 }
        );
      }
    }

    const admin = createAdminSupabaseClient();
    if (!admin) {
      return NextResponse.json({
        ok: true,
        mode: "preview",
        message:
          "Custom furniture request validated. Connect Supabase to store enquiries and uploaded reference files.",
      });
    }

    let referenceImagePath: string | null = null;
    if (file && file.size > 0) {
      const ext =
        file.type === "image/png"
          ? "png"
          : file.type === "image/webp"
          ? "webp"
          : "jpg";
      const fileName = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}.${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const { data: uploadData, error: uploadErr } = await admin.storage
        .from("custom-references")
        .upload(fileName, buffer, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadErr) {
        return NextResponse.json(
          { error: "Could not upload reference image. Please try again." },
          { status: 500 }
        );
      }
      referenceImagePath = uploadData.path;
    }

    const { data: customer, error: custErr } = await admin
      .from("customers")
      .insert({
        name: parsed.data.fullName,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
      })
      .select("id")
      .single();

    if (custErr || !customer) {
      return NextResponse.json(
        { error: "Could not save customer contact details." },
        { status: 500 }
      );
    }

    const { data: customRow, error: customErr } = await admin
      .from("custom_furniture_enquiries")
      .insert({
        customer_id: customer.id,
        furniture_type: parsed.data.furnitureType,
        room_type: parsed.data.roomType,
        dimensions: parsed.data.dimensions,
        material: parsed.data.material,
        finish: parsed.data.finish,
        budget: parsed.data.budget,
        reference_image_url: referenceImagePath,
        requirements: parsed.data.requirements,
        status: "new",
      })
      .select("id")
      .single();

    if (customErr || !customRow) {
      return NextResponse.json(
        { error: "Could not submit your custom furniture enquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, id: customRow.id });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error submitting custom enquiry." },
      { status: 500 }
    );
  }
}
