"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MessageCircle, Scale, ArrowUpRight } from "lucide-react";
import {
  buildProductWhatsAppMessage,
  buildWhatsAppLink,
  formatPriceINR,
  SITE_URL,
} from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import type { Product } from "@/types/database";

export function ProductCard({
  product,
  showCompare = true,
}: {
  product: Product;
  showCompare?: boolean;
}) {
  const {
    businessProfile,
    isWishlisted,
    toggleWishlist,
    isCompared,
    toggleCompare,
  } = useFurnico();

  const primaryImage =
    product.images?.find((i) => i.is_primary) || product.images?.[0];
  const categoryName = product.categories?.[0]?.name || "Furniture";
  const wishlisted = isWishlisted(product.id);
  const compared = isCompared(product.id);

  const productUrl = `${SITE_URL}/products/${product.slug}`;
  const whatsappHref = buildWhatsAppLink(
    businessProfile.whatsappNumber,
    buildProductWhatsAppMessage({
      productName: product.name,
      sku: product.sku,
      productUrl,
    })
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#ECE7DD] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(36,36,36,0.08)]">
      {/* Image container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F5F0]">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
        >
          <Image
            src={primaryImage?.image_url || "/images/hero-living.jpg"}
            alt={primaryImage?.alt_text || product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Subtle editorial tags */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.new_arrival && (
            <span className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#242424] shadow-xs">
              New
            </span>
          )}
          {product.bestseller && (
            <span className="rounded-full bg-[#242424]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              Bestseller
            </span>
          )}
        </div>

        {/* Action icons */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Save ${product.name} to wishlist`
            }
            className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105 ${
              wishlisted ? "text-[#E87524]" : "text-[#242424]"
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={wishlisted ? "#E87524" : "none"}
            />
          </button>

          {showCompare && (
            <button
              type="button"
              onClick={() => toggleCompare(product)}
              aria-label={
                compared
                  ? `Remove ${product.name} from comparison`
                  : `Add ${product.name} to comparison`
              }
              title="Compare up to 3 products"
              className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition hover:scale-105 ${
                compared
                  ? "bg-[#242424] text-white"
                  : "bg-white/95 text-[#242424] hover:text-[#E87524]"
              }`}
            >
              <Scale className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A68B70]">
            {categoryName}
          </p>
          <Link href={`/products/${product.slug}`} className="mt-1.5 block">
            <h3 className="font-serif text-lg leading-snug text-[#242424] transition group-hover:text-[#E87524]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#777777]">
            {product.short_description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F2EFE8]">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-base font-semibold text-[#242424]">
                {formatPriceINR(product.price, product.price_on_request)}
              </span>
              {!product.price_on_request &&
                product.compare_at_price &&
                product.price &&
                product.compare_at_price > product.price && (
                  <span className="text-xs text-[#777777] line-through">
                    {formatPriceINR(product.compare_at_price, false)}
                  </span>
                )}
            </div>
            <span className="text-[11px] font-medium text-[#777777]">
              {product.sku}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#242424] px-3 py-2 text-xs font-semibold text-[#242424] transition hover:bg-[#242424] hover:text-white"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  product_id: product.id,
                  product_sku: product.sku,
                  product_name: product.name,
                  category_name: categoryName,
                  source: "product_card",
                })
              }
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#E87524] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#D46416]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Enquire
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
