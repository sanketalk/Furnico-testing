import { getSiteSettings } from "@/lib/data/queries";
import { AdminContentManager } from "@/components/admin/AdminContentManager";

export default async function AdminContentPage() {
  const { settings } = await getSiteSettings();
  return <AdminContentManager initialSettings={settings} />;
}
