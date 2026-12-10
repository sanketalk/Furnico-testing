import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { AdminCategoriesManager } from "@/components/admin/AdminCategoriesManager";
import type { Category } from "@/types/database";

export default async function AdminCategoriesPage() {
  const supabase = createAdminSupabaseClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true });

  return (
    <AdminCategoriesManager initialCategories={(data as Category[]) || []} />
  );
}
