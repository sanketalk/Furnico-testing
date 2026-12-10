import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAuthenticatedAdmin } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function PUT(req: NextRequest) {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }

  const body = await req.json();
  const { key, value } = body;

  const allowedKeys = [
    "business_profile",
    "hero_content",
    "brand_story",
    "faqs",
    "seo_defaults",
  ];
  if (!allowedKeys.includes(key)) {
    return NextResponse.json({ error: "Invalid setting key" }, { status: 400 });
  }

  const { error } = await supabase
    .from("site_settings")
    .upsert({ key, value }, { onConflict: "key" });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/about");
  revalidatePath("/showroom");
  revalidatePath("/contact");
  revalidatePath("/faq");

  return NextResponse.json({ ok: true });
}
