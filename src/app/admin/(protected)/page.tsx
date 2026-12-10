import Link from "next/link";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { Inbox, Package, Hammer, Clock, ArrowRight } from "lucide-react";

export default async function AdminDashboardPage() {
  const supabase = createAdminSupabaseClient();

  if (!supabase) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
        Supabase service role is not configured.
      </div>
    );
  }

  const [
    { count: totalProducts },
    { count: activeProducts },
    { count: newEnquiries },
    { count: pendingEnquiries },
    { count: customNew },
    { data: recentEnquiries },
    { data: popularProducts },
    { data: enquirySources },
  ] = await Promise.all([
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("product_enquiries")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("product_enquiries")
      .select("*", { count: "exact", head: true })
      .in("status", ["new", "contacted", "in_progress"]),
    supabase
      .from("custom_furniture_enquiries")
      .select("*", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("product_enquiries")
      .select("id, message, source, status, created_at, customers(name, phone), products(name, sku)")
      .order("created_at", { ascending: false })
      .limit(6),
    supabase
      .from("products")
      .select("id, name, sku, slug, popularity_score, status")
      .order("popularity_score", { ascending: false })
      .limit(5),
    supabase.from("product_enquiries").select("source"),
  ]);

  const sourceCounts: Record<string, number> = {};
  for (const row of enquirySources || []) {
    const src = String(row.source || "website_form");
    sourceCounts[src] = (sourceCounts[src] || 0) + 1;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-[#242424]">
          Showroom Overview
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Monitor catalogue inventory, customer enquiries, and custom furniture
          requests.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Products",
            value: totalProducts ?? 0,
            sub: `${activeProducts ?? 0} published`,
            icon: Package,
          },
          {
            label: "New Enquiries",
            value: newEnquiries ?? 0,
            sub: "Awaiting first reply",
            icon: Inbox,
          },
          {
            label: "Pending Enquiries",
            value: pendingEnquiries ?? 0,
            sub: "Open conversations",
            icon: Clock,
          },
          {
            label: "New Custom Requests",
            value: customNew ?? 0,
            sub: "Bespoke build leads",
            icon: Hammer,
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-[#E6E1D6] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  {kpi.label}
                </span>
                <Icon className="h-4 w-4 text-[#E87524]" />
              </div>
              <p className="mt-3 font-serif text-3xl text-[#242424]">
                {kpi.value}
              </p>
              <p className="mt-1 text-xs text-[#777777]">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Enquiries */}
        <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#242424]">
              Recent Enquiries
            </h2>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E87524]"
            >
              Manage All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 divide-y divide-[#F2EFE8]">
            {(recentEnquiries || []).length === 0 ? (
              <p className="py-6 text-sm text-[#777777]">
                No enquiries recorded yet.
              </p>
            ) : (
              (recentEnquiries || []).map((enq: Record<string, unknown>) => {
                const cust = enq.customers as { name?: string; phone?: string } | null;
                const prod = enq.products as { name?: string; sku?: string } | null;
                return (
                  <div key={String(enq.id)} className="py-3.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#242424]">
                        {cust?.name || "Customer"} ({cust?.phone || "—"})
                      </span>
                      <span className="rounded-full bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-semibold uppercase text-[#E87524]">
                        {String(enq.status)}
                      </span>
                    </div>
                    {prod?.name && (
                      <p className="mt-0.5 text-xs text-[#A68B70]">
                        {prod.name} ({prod.sku})
                      </p>
                    )}
                    <p className="mt-1 line-clamp-1 text-xs text-[#777777]">
                      {String(enq.message)}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Popular Products & Enquiry Conversion Channels */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-[#242424]">
                Popular Products
              </h2>
              <Link
                href="/admin/products"
                className="text-xs font-semibold text-[#E87524]"
              >
                Edit Catalogue
              </Link>
            </div>
            <ul className="mt-4 divide-y divide-[#F2EFE8] text-sm">
              {(popularProducts || []).map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between py-2.5"
                >
                  <div>
                    <p className="font-medium text-[#242424]">{p.name}</p>
                    <p className="text-xs text-[#777777]">{p.sku}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#A68B70]">
                    Score {p.popularity_score}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6">
            <h2 className="font-serif text-xl text-[#242424]">
              Enquiry Performance by Source
            </h2>
            <div className="mt-4 space-y-2 text-xs">
              {Object.keys(sourceCounts).length === 0 ? (
                <p className="text-[#777777]">No enquiry events yet.</p>
              ) : (
                Object.entries(sourceCounts).map(([src, count]) => (
                  <div
                    key={src}
                    className="flex items-center justify-between rounded-lg bg-[#F7F5F0] px-3 py-2"
                  >
                    <span className="font-medium capitalize text-[#242424]">
                      {src.replace(/_/g, " ")}
                    </span>
                    <span className="font-semibold text-[#E87524]">
                      {count}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
