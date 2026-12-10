import { redirect } from "next/navigation";
import {
  createServerSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export interface AuthenticatedAdmin {
  id: string;
  email: string;
  fullName: string;
  role: string;
}

export async function getAuthenticatedAdmin(): Promise<AuthenticatedAdmin | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const adminClient = createAdminSupabaseClient();
  if (!adminClient) return null;

  const { data: adminRow } = await adminClient
    .from("admin_users")
    .select("id, email, full_name, role, is_active")
    .eq("id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (!adminRow) return null;

  return {
    id: adminRow.id,
    email: adminRow.email,
    fullName: adminRow.full_name || adminRow.email,
    role: adminRow.role,
  };
}

export async function requireAdminUser(): Promise<AuthenticatedAdmin> {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }
  return admin;
}
