import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { AdminEnquiriesManager } from "@/components/admin/AdminEnquiriesManager";
import type { EnquiryRecord } from "@/types/database";

export default async function AdminEnquiriesPage() {
  const supabase = createAdminSupabaseClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("product_enquiries")
    .select(
      `
      *,
      customers (id, name, phone, email, city),
      products (id, name, sku, slug)
    `
    )
    .order("created_at", { ascending: false });

  const mapped: EnquiryRecord[] = (data || []).map(
    (r: Record<string, unknown>) => ({
      ...(r as unknown as EnquiryRecord),
      customer: r.customers as EnquiryRecord["customer"],
      product: r.products as EnquiryRecord["product"],
    })
  );

  return <AdminEnquiriesManager initialEnquiries={mapped} />;
}
