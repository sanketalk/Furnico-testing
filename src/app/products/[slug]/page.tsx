import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getPublishedProducts,
} from "@/lib/data/queries";
import { SITE_URL } from "@/lib/constants";
import { ProductDetailView } from "@/components/product/ProductDetailView";

export async function generateStaticParams() {
  const { products } = await getPublishedProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  const primaryImage =
    product.images?.find((i) => i.is_primary)?.image_url ||
    product.images?.[0]?.image_url;

  return {
    title: product.seo_title || `${product.name} | Furnico Medinipur`,
    description: product.seo_description || product.short_description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.seo_title || `${product.name} | Furnico Medinipur`,
      description: product.seo_description || product.short_description,
      images: primaryImage ? [{ url: primaryImage }] : undefined,
    },
  };
}

async function ProductContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const [{ product, related }, { products }] = await Promise.all([
    getProductBySlug(slug),
    getPublishedProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const primaryImage =
    product.images?.find((i) => i.is_primary)?.image_url ||
    product.images?.[0]?.image_url ||
    "/images/hero-living.jpg";

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description,
    image: [`${SITE_URL}${primaryImage}`],
    brand: {
      "@type": "Brand",
      name: "Furnico",
    },
    ...(product.price && !product.price_on_request
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: product.price,
            availability:
              product.availability_status === "out_of_stock"
                ? "https://schema.org/OutOfStock"
                : "https://schema.org/InStock",
            url: `${SITE_URL}/products/${product.slug}`,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailView
        product={product}
        relatedProducts={related}
        allProducts={products}
      />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#777777]">
          Loading product details...
        </div>
      }
    >
      <ProductContent paramsPromise={params} />
    </Suspense>
  );
}
