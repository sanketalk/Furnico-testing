import { cacheLife } from "next/cache";
import { DEFAULT_SITE_SETTINGS } from "@/lib/constants";
import {
  SEED_CATEGORIES,
  SEED_PRODUCTS,
  SEED_REVIEWS,
  SEED_ROOM_INSPIRATIONS,
  SEED_ROOM_PACKAGES,
} from "@/lib/data/seed-fallback";
import {
  createPublicSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import type {
  Category,
  Product,
  Review,
  RoomInspiration,
  RoomPackage,
  SiteSettingsBundle,
} from "@/types/database";

function mapProductRow(row: Record<string, unknown>): Product {
  const imagesRaw = (row.product_images as Array<Record<string, unknown>>) || [];
  const variantsRaw =
    (row.product_variants as Array<Record<string, unknown>>) || [];
  const categoryLinks =
    (row.product_category_links as Array<{
      categories?: Category | null;
    }>) || [];

  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    sku: String(row.sku),
    description: String(row.description ?? ""),
    short_description: String(row.short_description ?? ""),
    price: row.price !== null && row.price !== undefined ? Number(row.price) : null,
    compare_at_price:
      row.compare_at_price !== null && row.compare_at_price !== undefined
        ? Number(row.compare_at_price)
        : null,
    price_on_request: Boolean(row.price_on_request),
    material: String(row.material ?? ""),
    finish: String(row.finish ?? ""),
    dimensions: (row.dimensions as Product["dimensions"]) || {},
    specs: (row.specs as Record<string, string>) || {},
    availability_status:
      (row.availability_status as Product["availability_status"]) || "in_stock",
    warranty_information:
      row.warranty_information !== null && row.warranty_information !== undefined
        ? String(row.warranty_information)
        : null,
    delivery_details:
      row.delivery_details !== null && row.delivery_details !== undefined
        ? String(row.delivery_details)
        : null,
    featured: Boolean(row.featured),
    new_arrival: Boolean(row.new_arrival),
    bestseller: Boolean(row.bestseller),
    popularity_score: Number(row.popularity_score ?? 0),
    status: (row.status as Product["status"]) || "published",
    seo_title: row.seo_title ? String(row.seo_title) : null,
    seo_description: row.seo_description ? String(row.seo_description) : null,
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
    images: imagesRaw
      .map((img) => ({
        id: String(img.id),
        product_id: String(img.product_id),
        image_url: String(img.image_url),
        alt_text: String(img.alt_text ?? ""),
        is_primary: Boolean(img.is_primary),
        display_order: Number(img.display_order ?? 0),
      }))
      .sort((a, b) => a.display_order - b.display_order),
    variants: variantsRaw.map((v) => ({
      id: String(v.id),
      product_id: String(v.product_id),
      variant_type: String(v.variant_type),
      variant_value: String(v.variant_value),
      price_delta:
        v.price_delta !== null && v.price_delta !== undefined
          ? Number(v.price_delta)
          : null,
      sku_suffix: v.sku_suffix ? String(v.sku_suffix) : null,
    })),
    categories: categoryLinks
      .map((link) => link.categories)
      .filter((c): c is Category => Boolean(c)),
  };
}

export async function getSiteSettings(): Promise<{
  settings: SiteSettingsBundle;
  isSeedMode: boolean;
}> {
  "use cache";
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase || !isSupabaseConfigured()) {
    return { settings: DEFAULT_SITE_SETTINGS, isSeedMode: true };
  }

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("key, value");

    if (error || !data || data.length === 0) {
      return { settings: DEFAULT_SITE_SETTINGS, isSeedMode: true };
    }

    const merged: SiteSettingsBundle = { ...DEFAULT_SITE_SETTINGS };
    for (const row of data) {
      if (row.key === "business_profile" && row.value) {
        merged.business_profile = {
          ...DEFAULT_SITE_SETTINGS.business_profile,
          ...(row.value as object),
        };
      } else if (row.key === "hero_content" && row.value) {
        merged.hero_content = {
          ...DEFAULT_SITE_SETTINGS.hero_content,
          ...(row.value as object),
        };
      } else if (row.key === "brand_story" && row.value) {
        merged.brand_story = {
          ...DEFAULT_SITE_SETTINGS.brand_story,
          ...(row.value as object),
        };
      } else if (row.key === "faqs" && Array.isArray(row.value)) {
        merged.faqs = row.value as SiteSettingsBundle["faqs"];
      } else if (row.key === "seo_defaults" && row.value) {
        merged.seo_defaults = {
          ...DEFAULT_SITE_SETTINGS.seo_defaults,
          ...(row.value as object),
        };
      }
    }

    // Also allow env overrides if DB phone/whatsapp is empty
    if (!merged.business_profile.phone && process.env.NEXT_PUBLIC_FURNICO_PHONE) {
      merged.business_profile.phone = process.env.NEXT_PUBLIC_FURNICO_PHONE;
    }
    if (
      !merged.business_profile.whatsappNumber &&
      process.env.NEXT_PUBLIC_FURNICO_WHATSAPP
    ) {
      merged.business_profile.whatsappNumber =
        process.env.NEXT_PUBLIC_FURNICO_WHATSAPP;
    }
    if (!merged.business_profile.email && process.env.NEXT_PUBLIC_FURNICO_EMAIL) {
      merged.business_profile.email = process.env.NEXT_PUBLIC_FURNICO_EMAIL;
    }

    return { settings: merged, isSeedMode: false };
  } catch {
    return { settings: DEFAULT_SITE_SETTINGS, isSeedMode: true };
  }
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase || !isSupabaseConfigured()) {
    return SEED_CATEGORIES;
  }

  try {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_CATEGORIES;
    }
    return data as Category[];
  } catch {
    return SEED_CATEGORIES;
  }
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  const categories = await getCategories();
  return categories.find((c) => c.slug === slug) || null;
}

export async function getPublishedProducts(): Promise<{
  products: Product[];
  isSeedMode: boolean;
}> {
  "use cache";
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase || !isSupabaseConfigured()) {
    return { products: SEED_PRODUCTS, isSeedMode: true };
  }

  try {
    const { data, error } = await supabase
      .from("products")
      .select(
        `
        *,
        product_images (*),
        product_variants (*),
        product_category_links (
          categories (*)
        )
      `
      )
      .eq("status", "published")
      .order("popularity_score", { ascending: false });

    if (error || !data || data.length === 0) {
      return { products: SEED_PRODUCTS, isSeedMode: true };
    }

    return {
      products: data.map((row) =>
        mapProductRow(row as Record<string, unknown>)
      ),
      isSeedMode: false,
    };
  } catch {
    return { products: SEED_PRODUCTS, isSeedMode: true };
  }
}

export async function getProductBySlug(slug: string): Promise<{
  product: Product | null;
  related: Product[];
}> {
  const { products } = await getPublishedProducts();
  const product = products.find((p) => p.slug === slug) || null;
  if (!product) {
    return { product: null, related: [] };
  }

  const primaryCatSlug = product.categories?.[0]?.slug;
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        (primaryCatSlug
          ? p.categories?.some((c) => c.slug === primaryCatSlug)
          : true)
    )
    .slice(0, 4);

  if (related.length < 4) {
    const extra = products
      .filter((p) => p.id !== product.id && !related.some((r) => r.id === p.id))
      .slice(0, 4 - related.length);
    related.push(...extra);
  }

  return { product, related };
}

export async function getReviews(): Promise<Review[]> {
  "use cache";
  cacheLife("minutes");

  const supabase = createPublicSupabaseClient();
  if (!supabase || !isSupabaseConfigured()) {
    return SEED_REVIEWS;
  }

  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_REVIEWS;
    }
    return data as Review[];
  } catch {
    return SEED_REVIEWS;
  }
}

export async function getRoomInspirations(): Promise<RoomInspiration[]> {
  "use cache";
  cacheLife("minutes");

  const { products } = await getPublishedProducts();
  const supabase = createPublicSupabaseClient();

  if (!supabase || !isSupabaseConfigured()) {
    return SEED_ROOM_INSPIRATIONS.map((item) => ({
      ...item,
      linked_products: products.filter((p) =>
        item.linked_product_ids.includes(p.id)
      ),
    }));
  }

  try {
    const { data, error } = await supabase
      .from("room_inspiration")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_ROOM_INSPIRATIONS.map((item) => ({
        ...item,
        linked_products: products.filter((p) =>
          item.linked_product_ids.includes(p.id)
        ),
      }));
    }

    return (data as RoomInspiration[]).map((item) => ({
      ...item,
      linked_products: products.filter((p) =>
        (item.linked_product_ids || []).includes(p.id)
      ),
    }));
  } catch {
    return SEED_ROOM_INSPIRATIONS.map((item) => ({
      ...item,
      linked_products: products.filter((p) =>
        item.linked_product_ids.includes(p.id)
      ),
    }));
  }
}

export async function getRoomPackages(): Promise<RoomPackage[]> {
  "use cache";
  cacheLife("minutes");

  const { products } = await getPublishedProducts();
  const supabase = createPublicSupabaseClient();

  if (!supabase || !isSupabaseConfigured()) {
    return SEED_ROOM_PACKAGES;
  }

  try {
    const { data, error } = await supabase
      .from("room_package")
      .select(
        `
        *,
        room_package_products (
          quantity,
          product_id
        )
      `
      )
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_ROOM_PACKAGES;
    }

    return data.map((pkg) => {
      const links =
        (pkg.room_package_products as Array<{
          product_id: string;
          quantity: number;
        }>) || [];
      return {
        id: pkg.id,
        name: pkg.name,
        slug: pkg.slug,
        room_type: pkg.room_type,
        description: pkg.description,
        image_url: pkg.image_url,
        package_price:
          pkg.package_price !== null ? Number(pkg.package_price) : null,
        price_on_request: Boolean(pkg.price_on_request),
        is_published: Boolean(pkg.is_published),
        display_order: Number(pkg.display_order ?? 0),
        products: links
          .map((l) => {
            const found = products.find((p) => p.id === l.product_id);
            return found ? { product: found, quantity: l.quantity || 1 } : null;
          })
          .filter((x): x is { product: Product; quantity: number } => Boolean(x)),
      };
    });
  } catch {
    return SEED_ROOM_PACKAGES;
  }
}
