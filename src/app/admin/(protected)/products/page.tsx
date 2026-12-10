import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { AdminProductsManager } from "@/components/admin/AdminProductsManager";
import type { Category, Product } from "@/types/database";

export default async function AdminProductsPage() {
  const supabase = createAdminSupabaseClient();
  if (!supabase) return null;

  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase
      .from("products")
      .select(
        `
        *,
        product_images (*),
        product_variants (*),
        product_category_links ( categories (*) )
      `
      )
      .order("created_at", { ascending: false }),
    supabase.from("categories").select("*").order("display_order"),
  ]);

  const mapped: Product[] = (products || []).map((row: Record<string, unknown>) => ({
    ...(row as unknown as Product),
    images: (row.product_images as Product["images"]) || [],
    variants: (row.product_variants as Product["variants"]) || [],
    categories: (
      (row.product_category_links as Array<{ categories?: Category | null }>) ||
      []
    )
      .map((l) => l.categories)
      .filter((c): c is Category => Boolean(c)),
  }));

  return (
    <AdminProductsManager
      initialProducts={mapped}
      categories={(categories as Category[]) || []}
    />
  );
}
