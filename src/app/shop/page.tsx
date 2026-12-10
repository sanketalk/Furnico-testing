import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  getCategories,
  getPublishedProducts,
  getSiteSettings,
} from "@/lib/data/queries";
import { CatalogueExplorer } from "@/components/catalogue/CatalogueExplorer";

export const metadata: Metadata = {
  title: "Shop All Furniture | Furnico Catalogue Medinipur",
  description:
    "Browse sofas, beds, wardrobes, dining tables, office furniture, steel almirahs, modular systems, mattresses, home decor, and custom-made furniture at Furnico Midnapore.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage() {
  const [categories, { products, isSeedMode }, { settings }] =
    await Promise.all([
      getCategories(),
      getPublishedProducts(),
      getSiteSettings(),
    ]);

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs text-[#777777]"
          >
            <Link href="/" className="hover:text-[#E87524]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#242424]">Shop All</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Complete Catalogue · Est. {settings.business_profile.establishedYear}
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Furniture for Every Room &amp; Budget
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C5954] sm:text-base">
            Search by product name or SKU, filter across all ten categories, and
            enquire directly on WhatsApp or visit our showroom on Kanak De
            Guitarist Lane, Midnapore.
          </p>

          {/* Category quick pills */}
          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="rounded-full border border-[#DFD8CA] bg-white px-3.5 py-1.5 text-xs font-medium text-[#242424] transition hover:border-[#E87524] hover:text-[#E87524]"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {isSeedMode && (
            <p className="mt-4 inline-block rounded-lg border border-[#E6E1D6] bg-white px-3 py-1.5 text-[11px] text-[#777777]">
              Catalogue preview mode (development seed data). Connect Supabase
              in <code className="font-mono">.env.local</code> and manage live
              inventory via <Link href="/admin" className="underline">/admin</Link>.
            </p>
          )}
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#777777]">
            Loading furniture catalogue...
          </div>
        }
      >
        <CatalogueExplorer products={products} categories={categories} />
      </Suspense>
    </div>
  );
}
