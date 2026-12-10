import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, MessageCircle, ArrowRight } from "lucide-react";
import {
  getCategories,
  getCategoryBySlug,
  getPublishedProducts,
  getSiteSettings,
} from "@/lib/data/queries";
import { buildWhatsAppLink } from "@/lib/constants";
import { CatalogueExplorer } from "@/components/catalogue/CatalogueExplorer";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return { title: "Collection Not Found" };
  }

  return {
    title: category.seo_title || `${category.name} | Furnico Medinipur`,
    description: category.seo_description || category.description,
    alternates: { canonical: `/collections/${category.slug}` },
    openGraph: {
      title: category.seo_title || `${category.name} | Furnico Medinipur`,
      description: category.seo_description || category.description,
      images: category.image_url ? [{ url: category.image_url }] : undefined,
    },
  };
}

async function CategoryContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const [categories, category, { products }, { settings }] = await Promise.all([
    getCategories(),
    getCategoryBySlug(slug),
    getPublishedProducts(),
    getSiteSettings(),
  ]);

  if (!category) {
    notFound();
  }

  const relatedCategories = categories
    .filter((c) => c.slug !== category.slug)
    .slice(0, 4);

  const whatsappHref = buildWhatsAppLink(
    settings.business_profile.whatsappNumber,
    `Hello Furnico Medinipur, I am browsing your ${category.name} collection and would like showroom assistance.`
  );

  return (
    <div className="bg-white">
      <PageViewTracker
        event="view_category"
        params={{ category_name: category.name }}
      />

      {/* Category Banner */}
      <section className="relative overflow-hidden border-b border-[#EFECE4] bg-[#F7F5F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
          <div className="lg:col-span-6">
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center gap-1.5 text-xs text-[#777777]"
            >
              <Link href="/" className="hover:text-[#E87524]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link href="/shop" className="hover:text-[#E87524]">
                Shop
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-medium text-[#242424]">
                {category.name}
              </span>
            </nav>

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
              Furnico Collection · Medinipur
            </p>
            <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C5954]">
              {category.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416]"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire About {category.name}
              </a>
              <Link
                href="/custom-furniture"
                className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
              >
                Need Custom Sizing?
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={category.image_url || "/images/hero-living.jpg"}
                alt={`${category.name} showroom collection at Furnico Midnapore`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Catalogue */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-12 text-sm text-[#777777]">
            Loading {category.name}...
          </div>
        }
      >
        <CatalogueExplorer
          products={products}
          categories={categories}
          lockedCategorySlug={category.slug}
        />
      </Suspense>

      {/* Category FAQs */}
      {category.faqs && category.faqs.length > 0 && (
        <section className="border-t border-[#EFECE4] bg-[#F7F5F0] py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
              Buyer Guidance
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#242424]">
              {category.name} FAQs
            </h2>
            <div className="mt-6 space-y-4">
              {category.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#E6E1D6] bg-white p-5"
                >
                  <h3 className="font-serif text-lg text-[#242424]">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5954]">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Categories */}
      <section className="border-t border-[#EFECE4] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl text-[#242424]">
            Explore Related Categories
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedCategories.map((rel) => (
              <Link
                key={rel.id}
                href={`/collections/${rel.slug}`}
                className="group overflow-hidden rounded-xl border border-[#ECE7DD] bg-[#F7F5F0] transition hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={rel.image_url || "/images/hero-living.jpg"}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="font-serif text-lg text-[#242424]">
                    {rel.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#E87524]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CategoryCollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#777777]">
          Loading collection...
        </div>
      }
    >
      <CategoryContent paramsPromise={params} />
    </Suspense>
  );
}
