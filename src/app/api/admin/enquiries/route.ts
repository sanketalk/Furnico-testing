import { NextRequest, NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function PATCH(req: NextRequest) {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }

  const body = await req.json();
  const { kind, id, status, internal_notes } = body;

  const table =
    kind === "custom" ? "custom_furniture_enquiries" : "product_enquiries";

  const { data, error } = await supabase
    .from(table)
    .update({
      status,
      internal_notes: internal_notes ?? "",
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, record: data });
}

/**
 * Generates a temporary signed URL to view/download private custom furniture reference images.
 */
export async function GET(req: NextRequest) {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }

  const path = req.nextUrl.searchParams.get("path");
  if (!path) {
    return NextResponse.json({ error: "File path required" }, { status: 400 });
  }

  const { data, error } = await supabase.storage
    .from("custom-references")
    .createSignedUrl(path, 300);

  if (error || !data) {
    return NextResponse.json(
      { error: "Could not create signed download URL" },
      { status: 404 }
    );
  }

  return NextResponse.json({ url: data.signedUrl });
}
