import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAuthenticatedAdmin } from "@/lib/auth/admin";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "DB not configured" }, { status: 500 });
  }

  const body = await req.json();
  const { data, error } = await supabase
    .from("categories")
    .insert({
      name: body.name,
      slug: body.slug,
      description: body.description || "",
      image_url: body.image_url || "",
      display_order: Number(body.display_order ?? 10),
      is_active: body.is_active ?? true,
      seo_title: body.seo_title || null,
      seo_description: body.seo_description || null,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidatePath("/");
  revalidatePath("/collections");
  revalidatePath(`/collections/${data.slug}`);
  return NextResponse.json({ ok: true, category: data });
}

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
  if (!body.id) {
    return NextResponse.json({ error: "Category ID required" }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("categories")
    .update({
      name: body.name,
      slug: body.slug,
      description: body.description,
      image_url: body.image_url,
      display_order: Number(body.display_order ?? 0),
      is_active: Boolean(body.is_active),
      seo_title: body.seo_title || null,
      seo_description: body.seo_description || null,
    })
    .eq("id", body.id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  revalidatePath("/");
  revalidatePath("/collections");
  revalidatePath(`/collections/${data.slug}`);
  return NextResponse.json({ ok: true, category: data });
}
