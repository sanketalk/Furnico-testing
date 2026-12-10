import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { AdminCustomEnquiriesManager } from "@/components/admin/AdminCustomEnquiriesManager";
import type { CustomEnquiryRecord } from "@/types/database";

export default async function AdminCustomEnquiriesPage() {
  const supabase = createAdminSupabaseClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("custom_furniture_enquiries")
    .select("*, customers(id, name, phone, email)")
    .order("created_at", { ascending: false });

  const mapped: CustomEnquiryRecord[] = (data || []).map(
    (r: Record<string, unknown>) => ({
      ...(r as unknown as CustomEnquiryRecord),
      customer: r.customers as CustomEnquiryRecord["customer"],
    })
  );

  return <AdminCustomEnquiriesManager initialItems={mapped} />;
}
