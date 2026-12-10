import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProductBySlug, getPublishedProducts } from "@/lib/data/queries";
import { formatPriceINR, SITE_URL } from "@/lib/constants";
import { ProductQRCode } from "@/components/product/ProductQRCode";
import { PrintLabelButton } from "@/components/product/PrintLabelButton";

export const metadata: Metadata = {
  title: "Printable Showroom QR Tag | Furnico",
  robots: { index: false, follow: false },
};

export async function generateStaticParams() {
  const { products } = await getPublishedProducts();
  return products.map((p) => ({ slug: p.slug }));
}

async function QRContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const { product } = await getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const dim = product.dimensions || {};

  return (
    <div className="min-h-[80vh] bg-[#F7F5F0] py-10 px-4">
      <div className="no-print mx-auto mb-6 flex max-w-lg items-center justify-between">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#242424] hover:text-[#E87524]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Product
        </Link>
        <PrintLabelButton />
      </div>

      {/* Printable Showroom Floor Label */}
      <div className="mx-auto max-w-lg rounded-2xl border-2 border-[#242424] bg-white p-8 shadow-lg print:border print:shadow-none">
        <div className="flex items-baseline justify-between border-b border-[#E6E1D6] pb-4">
          <span className="font-serif text-2xl font-semibold tracking-wider text-[#242424]">
            FURNICO
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Est. 1987 · Midnapore
          </span>
        </div>

        <div className="mt-6 grid grid-cols-12 items-center gap-6">
          <div className="col-span-7 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#A68B70]">
              {product.categories?.[0]?.name || "Furniture"}
            </p>
            <h1 className="font-serif text-2xl leading-snug text-[#242424]">
              {product.name}
            </h1>
            <p className="text-xs font-medium text-[#777777]">
              SKU: {product.sku}
            </p>
            <p className="pt-1 text-xl font-semibold text-[#242424]">
              {formatPriceINR(product.price, product.price_on_request)}
            </p>
            {product.material && (
              <p className="text-xs text-[#5C5954]">
                <strong>Material:</strong> {product.material}
              </p>
            )}
            {(dim.width_cm || dim.depth_cm) && (
              <p className="text-xs text-[#5C5954]">
                <strong>Size:</strong> {dim.width_cm} × {dim.depth_cm} ×{" "}
                {dim.height_cm} cm
              </p>
            )}
          </div>

          <div className="col-span-5 flex flex-col items-center">
            <ProductQRCode url={productUrl} size={150} />
            <span className="mt-2 text-center text-[10px] font-semibold uppercase tracking-wider text-[#777777]">
              Scan for specs &amp; WhatsApp
            </span>
          </div>
        </div>

        <div className="mt-6 border-t border-[#E6E1D6] pt-3 text-center text-[11px] text-[#777777]">
          Kanak De Guitarist Ln, Midnapore, West Bengal 721101
        </div>
      </div>
    </div>
  );
}

export default function ProductQRPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg py-16 text-center text-sm text-[#777777]">
          Generating QR Tag...
        </div>
      }
    >
      <QRContent paramsPromise={params} />
    </Suspense>
  );
}
