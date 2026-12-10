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
    return NextResponse.json(
      { error: "Supabase service role not configured" },
      { status: 500 }
    );
  }

  const body = await req.json();
  const {
    name,
    slug,
    sku,
    description,
    short_description,
    price,
    compare_at_price,
    price_on_request,
    material,
    finish,
    dimensions,
    specs,
    availability_status,
    warranty_information,
    delivery_details,
    featured,
    new_arrival,
    bestseller,
    status,
    seo_title,
    seo_description,
    categoryIds,
    images,
    variants,
  } = body;

  if (!name || !slug || !sku) {
    return NextResponse.json(
      { error: "Name, slug, and SKU are required." },
      { status: 400 }
    );
  }

  const { data: product, error: prodErr } = await supabase
    .from("products")
    .insert({
      name,
      slug,
      sku,
      description: description || "",
      short_description: short_description || "",
      price: price_on_request ? null : price ? Number(price) : null,
      compare_at_price: compare_at_price ? Number(compare_at_price) : null,
      price_on_request: Boolean(price_on_request),
      material: material || "",
      finish: finish || "",
      dimensions: dimensions || {},
      specs: specs || {},
      availability_status: availability_status || "in_stock",
      warranty_information: warranty_information || null,
      delivery_details: delivery_details || null,
      featured: Boolean(featured),
      new_arrival: Boolean(new_arrival),
      bestseller: Boolean(bestseller),
      status: status || "draft",
      seo_title: seo_title || null,
      seo_description: seo_description || null,
    })
    .select("*")
    .single();

  if (prodErr || !product) {
    return NextResponse.json(
      { error: prodErr?.message || "Failed to create product" },
      { status: 400 }
    );
  }

  if (Array.isArray(categoryIds) && categoryIds.length > 0) {
    await supabase.from("product_category_links").insert(
      categoryIds.map((cid: string, idx: number) => ({
        product_id: product.id,
        category_id: cid,
        is_primary: idx === 0,
      }))
    );
  }

  if (Array.isArray(images) && images.length > 0) {
    await supabase.from("product_images").insert(
      images.map(
        (
          img: { image_url: string; alt_text?: string; is_primary?: boolean },
          idx: number
        ) => ({
          product_id: product.id,
          image_url: img.image_url,
          alt_text: img.alt_text || name,
          is_primary: img.is_primary ?? idx === 0,
          display_order: idx + 1,
        })
      )
    );
  }

  if (Array.isArray(variants) && variants.length > 0) {
    await supabase.from("product_variants").insert(
      variants.map((v: { variant_type: string; variant_value: string }) => ({
        product_id: product.id,
        variant_type: v.variant_type,
        variant_value: v.variant_value,
      }))
    );
  }

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath(`/products/${slug}`);
  return NextResponse.json({ ok: true, product });
}

export async function PATCH(req: NextRequest) {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase service role not configured" },
      { status: 500 }
    );
  }

  const body = await req.json();
  const { id, categoryIds, images, variants, ...fields } = body;
  if (!id) {
    return NextResponse.json({ error: "Product ID required" }, { status: 400 });
  }

  const updatePayload: Record<string, unknown> = {};
  const allowed = [
    "name",
    "slug",
    "sku",
    "description",
    "short_description",
    "price",
    "compare_at_price",
    "price_on_request",
    "material",
    "finish",
    "dimensions",
    "specs",
    "availability_status",
    "warranty_information",
    "delivery_details",
    "featured",
    "new_arrival",
    "bestseller",
    "status",
    "seo_title",
    "seo_description",
  ];
  for (const key of allowed) {
    if (key in fields) {
      updatePayload[key] = fields[key];
    }
  }
  if (updatePayload.price_on_request) {
    updatePayload.price = null;
  }

  const { data: updated, error } = await supabase
    .from("products")
    .update(updatePayload)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (Array.isArray(categoryIds)) {
    await supabase.from("product_category_links").delete().eq("product_id", id);
    if (categoryIds.length > 0) {
      await supabase.from("product_category_links").insert(
        categoryIds.map((cid: string, idx: number) => ({
          product_id: id,
          category_id: cid,
          is_primary: idx === 0,
        }))
      );
    }
  }

  if (Array.isArray(images)) {
    await supabase.from("product_images").delete().eq("product_id", id);
    if (images.length > 0) {
      await supabase.from("product_images").insert(
        images.map(
          (
            img: { image_url: string; alt_text?: string; is_primary?: boolean },
            idx: number
          ) => ({
            product_id: id,
            image_url: img.image_url,
            alt_text: img.alt_text || updated.name,
            is_primary: img.is_primary ?? idx === 0,
            display_order: idx + 1,
          })
        )
      );
    }
  }

  if (Array.isArray(variants)) {
    await supabase.from("product_variants").delete().eq("product_id", id);
    if (variants.length > 0) {
      await supabase.from("product_variants").insert(
        variants.map((v: { variant_type: string; variant_value: string }) => ({
          product_id: id,
          variant_type: v.variant_type,
          variant_value: v.variant_value,
        }))
      );
    }
  }

  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath(`/products/${updated.slug}`);
  return NextResponse.json({ ok: true, product: updated });
}

export async function DELETE(req: NextRequest) {
  const adminUser = await getAuthenticatedAdmin();
  if (!adminUser) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase service role not configured" },
      { status: 500 }
    );
  }

  const id = req.nextUrl.searchParams.get("id");
  const mode = req.nextUrl.searchParams.get("mode") || "archive";
  if (!id) {
    return NextResponse.json({ error: "Product ID required" }, { status: 400 });
  }

  if (mode === "delete") {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  } else {
    const { error } = await supabase
      .from("products")
      .update({ status: "archived" })
      .eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }

  revalidatePath("/");
  revalidatePath("/shop");
  return NextResponse.json({ ok: true });
}
