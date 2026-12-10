"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Heart,
  MessageCircle,
  PhoneCall,
  QrCode,
  Ruler,
  Scale,
  Share2,
  ShieldCheck,
  Truck,
  ZoomIn,
  X,
} from "lucide-react";
import {
  buildProductWhatsAppMessage,
  buildWhatsAppLink,
  formatAvailability,
  formatPriceINR,
  SITE_URL,
} from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductQRCode } from "@/components/product/ProductQRCode";
import type { Product } from "@/types/database";

export function ProductDetailView({
  product,
  relatedProducts,
  allProducts,
}: {
  product: Product;
  relatedProducts: Product[];
  allProducts: Product[];
}) {
  const {
    businessProfile,
    isWishlisted,
    toggleWishlist,
    isCompared,
    toggleCompare,
    recentlyViewedIds,
    recordProductView,
    openCallbackModal,
  } = useFurnico();

  const images = useMemo(() => {
    if (product.images && product.images.length > 0) return product.images;
    return [
      {
        id: "fallback",
        product_id: product.id,
        image_url: "/images/hero-living.jpg",
        alt_text: product.name,
        is_primary: true,
        display_order: 1,
      },
    ];
  }, [product]);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});

  useEffect(() => {
    recordProductView(product.id);
    trackEvent("view_product", {
      product_id: product.id,
      product_sku: product.sku,
      product_name: product.name,
      category_name: product.categories?.[0]?.name,
    });
  }, [product, recordProductView]);

  const variantGroups = useMemo(() => {
    const groups: Record<string, string[]> = {};
    for (const v of product.variants || []) {
      if (!groups[v.variant_type]) groups[v.variant_type] = [];
      if (!groups[v.variant_type].includes(v.variant_value)) {
        groups[v.variant_type].push(v.variant_value);
      }
    }
    return groups;
  }, [product.variants]);

  const recentlyViewed = useMemo(() => {
    return recentlyViewedIds
      .filter((id) => id !== product.id)
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p))
      .slice(0, 4);
  }, [recentlyViewedIds, allProducts, product.id]);

  const activeImage = images[activeImageIdx] || images[0];
  const category = product.categories?.[0];
  const avail = formatAvailability(product.availability_status);
  const productUrl = `${SITE_URL}/products/${product.slug}`;

  const variantNote = Object.entries(selectedVariants)
    .map(([k, v]) => `${k}: ${v}`)
    .join(", ");

  const whatsappMessage = `${buildProductWhatsAppMessage({
    productName: product.name,
    sku: product.sku,
    productUrl,
  })}${variantNote ? `\n• Preferred Option: ${variantNote}` : ""}`;

  const whatsappHref = buildWhatsAppLink(
    businessProfile.whatsappNumber,
    whatsappMessage
  );

  async function handleShare() {
    trackEvent("product_share", {
      product_id: product.id,
      product_sku: product.sku,
      product_name: product.name,
      share_method:
        typeof navigator !== "undefined" && "share" in navigator
          ? "web_share"
          : "copy_link",
    });

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} | Furnico`,
          text: `${product.name} (SKU: ${product.sku}) at Furnico Midnapore`,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {}
  }

  const dim = product.dimensions || {};
  const hasDimensions = Boolean(dim.width_cm || dim.depth_cm || dim.height_cm);

  return (
    <div className="bg-white">
      {/* Breadcrumb bar */}
      <div className="border-b border-[#EFECE4] bg-[#F7F5F0]/70">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3.5 text-xs text-[#777777] sm:px-6 lg:px-8">
          <Link href="/" className="hover:text-[#E87524]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop" className="hover:text-[#E87524]">
            Shop
          </Link>
          {category && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <Link
                href={`/collections/${category.slug}`}
                className="hover:text-[#E87524]"
              >
                {category.name}
              </Link>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="truncate font-medium text-[#242424]">
            {product.name}
          </span>
        </div>
      </div>

      {/* Main PDP Grid */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Gallery + Zoom + Thumbnails */}
          <div className="lg:col-span-7">
            <div
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#ECE7DD] bg-[#F7F5F0] cursor-zoom-in"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomOrigin({ x, y });
              }}
              onClick={() => setLightboxOpen(true)}
            >
              <Image
                src={activeImage.image_url}
                alt={activeImage.alt_text || product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
                className={`object-cover transition-transform duration-300 ${
                  zoomed ? "scale-150" : "scale-100"
                }`}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(true);
                }}
                aria-label="Open enlarged product image"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-medium text-[#242424] shadow-sm transition hover:text-[#E87524]"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                Zoom
              </button>
            </div>

            {images.length > 1 && (
              <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
                {images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition ${
                      idx === activeImageIdx
                        ? "border-[#E87524]"
                        : "border-transparent opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img.image_url}
                      alt={img.alt_text || `${product.name} view ${idx + 1}`}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Details & Conversion Actions */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {category && (
                <Link
                  href={`/collections/${category.slug}`}
                  className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70] hover:text-[#E87524]"
                >
                  {category.name}
                </Link>
              )}
              <span className="rounded-md bg-[#F7F5F0] px-2.5 py-1 text-xs font-medium text-[#5C5954]">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="mt-2 font-serif text-3xl leading-tight text-[#242424] sm:text-4xl">
              {product.name}
            </h1>

            {/* Price & Availability */}
            <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-[#EFECE4] pb-5">
              <span className="text-2xl font-semibold text-[#242424]">
                {formatPriceINR(product.price, product.price_on_request)}
              </span>
              {!product.price_on_request &&
                product.compare_at_price &&
                product.price &&
                product.compare_at_price > product.price && (
                  <span className="text-sm text-[#777777] line-through">
                    {formatPriceINR(product.compare_at_price, false)}
                  </span>
                )}
              <span
                className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${
                  avail.tone === "green"
                    ? "bg-emerald-50 text-emerald-800"
                    : avail.tone === "amber"
                    ? "bg-amber-50 text-amber-800"
                    : avail.tone === "red"
                    ? "bg-red-50 text-red-700"
                    : "bg-[#F7F5F0] text-[#242424]"
                }`}
              >
                {avail.label}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#5C5954] sm:text-base">
              {product.description}
            </p>

            {/* Variants (Colour, Size, Finish, etc.) */}
            {Object.keys(variantGroups).length > 0 && (
              <div className="mt-6 space-y-4">
                {Object.entries(variantGroups).map(([type, values]) => (
                  <div key={type}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
                      Available {type}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {values.map((val) => {
                        const active = selectedVariants[type] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({
                                ...prev,
                                [type]: val,
                              }))
                            }
                            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
                              active
                                ? "border-[#E87524] bg-[#E87524]/10 text-[#242424]"
                                : "border-[#E6E1D6] bg-white text-[#5C5954] hover:border-[#242424]"
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    product_id: product.id,
                    product_sku: product.sku,
                    product_name: product.name,
                    category_name: category?.name,
                    source: "pdp_primary",
                  })
                }
                className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#E87524] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#D46416]"
              >
                <MessageCircle className="h-4 w-4" />
                ENQUIRE ON WHATSAPP
              </a>

              <div className="grid grid-cols-2 gap-3">
                {businessProfile.phone ? (
                  <a
                    href={`tel:${businessProfile.phone}`}
                    onClick={() =>
                      trackEvent("phone_click", {
                        product_id: product.id,
                        product_sku: product.sku,
                        source: "pdp_secondary",
                      })
                    }
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#242424] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
                  >
                    <PhoneCall className="h-4 w-4" />
                    CALL SHOWROOM
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      openCallbackModal({
                        id: product.id,
                        name: product.name,
                        sku: product.sku,
                      })
                    }
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#242424] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
                  >
                    <PhoneCall className="h-4 w-4" />
                    CALL SHOWROOM
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    openCallbackModal({
                      id: product.id,
                      name: product.name,
                      sku: product.sku,
                    })
                  }
                  className="flex items-center justify-center gap-2 rounded-lg border border-[#E6E1D6] bg-[#F7F5F0] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:border-[#E87524]"
                >
                  Request Callback
                </button>
              </div>
            </div>

            {/* Utility strip: Wishlist, Compare, Share */}
            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#EFECE4] pb-5 text-xs font-medium text-[#5C5954]">
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className="inline-flex items-center gap-1.5 hover:text-[#E87524]"
              >
                <Heart
                  className="h-4 w-4"
                  fill={isWishlisted(product.id) ? "#E87524" : "none"}
                  stroke={isWishlisted(product.id) ? "#E87524" : "currentColor"}
                />
                {isWishlisted(product.id) ? "Saved in Wishlist" : "Save to Wishlist"}
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(product)}
                className="inline-flex items-center gap-1.5 hover:text-[#E87524]"
              >
                <Scale className="h-4 w-4" />
                {isCompared(product.id) ? "Added to Compare" : "Compare"}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 hover:text-[#E87524]"
              >
                {copiedShare ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    Link Copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    Share
                  </>
                )}
              </button>
            </div>

            {/* Technical Specifications */}
            <dl className="mt-6 space-y-3 text-sm">
              {product.material && (
                <div className="flex justify-between gap-4 border-b border-[#F2EFE8] pb-2.5">
                  <dt className="text-[#777777]">Material</dt>
                  <dd className="text-right font-medium text-[#242424]">
                    {product.material}
                  </dd>
                </div>
              )}
              {product.finish && (
                <div className="flex justify-between gap-4 border-b border-[#F2EFE8] pb-2.5">
                  <dt className="text-[#777777]">Finish</dt>
                  <dd className="text-right font-medium text-[#242424]">
                    {product.finish}
                  </dd>
                </div>
              )}
              {hasDimensions && (
                <div className="flex justify-between gap-4 border-b border-[#F2EFE8] pb-2.5">
                  <dt className="text-[#777777]">Dimensions</dt>
                  <dd className="text-right font-medium text-[#242424]">
                    <span>
                      {dim.width_cm || "—"} W × {dim.depth_cm || "—"} D ×{" "}
                      {dim.height_cm || "—"} H {dim.unit || "cm"}
                    </span>
                    {dim.notes && (
                      <span className="block text-xs font-normal text-[#777777]">
                        {dim.notes}
                      </span>
                    )}
                    {dim.width_cm && dim.depth_cm && (
                      <Link
                        href={`/room-calculator?w=${dim.width_cm}&d=${dim.depth_cm}&name=${encodeURIComponent(
                          product.name
                        )}`}
                        className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#E87524] hover:underline"
                      >
                        <Ruler className="h-3.5 w-3.5" />
                        Check fit in Room Calculator
                      </Link>
                    )}
                  </dd>
                </div>
              )}
            </dl>

            {/* Supplied Warranty & Delivery Details */}
            {(product.warranty_information || product.delivery_details) && (
              <div className="mt-6 space-y-3 rounded-xl bg-[#F7F5F0] p-4 text-xs text-[#5C5954]">
                {product.warranty_information && (
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#E87524]" />
                    <div>
                      <p className="font-semibold text-[#242424]">Warranty</p>
                      <p className="mt-0.5">{product.warranty_information}</p>
                    </div>
                  </div>
                )}
                {product.delivery_details && (
                  <div className="flex items-start gap-2.5">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#E87524]" />
                    <div>
                      <p className="font-semibold text-[#242424]">Delivery</p>
                      <p className="mt-0.5">{product.delivery_details}</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Showroom QR Catalogue Card */}
            <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-[#ECE7DD] p-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#242424]">
                  <QrCode className="h-4 w-4 text-[#E87524]" />
                  <span>Showroom QR Label</span>
                </div>
                <p className="text-xs text-[#777777]">
                  Scan or print this SKU label for showroom floor display.
                </p>
                <Link
                  href={`/qr/${product.slug}`}
                  className="inline-block pt-1 text-xs font-semibold text-[#E87524] hover:underline"
                >
                  Open Printable QR Tag →
                </Link>
              </div>
              <ProductQRCode url={productUrl} size={76} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#EFECE4] bg-[#F7F5F0] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl text-[#242424]">
              Complementary Pieces
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="border-t border-[#EFECE4] bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl text-[#242424]">
              Recently Viewed
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recentlyViewed.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close enlarged photo"
            className="absolute right-5 top-5 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          <div
            className="relative h-[80vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage.image_url}
              alt={activeImage.alt_text || product.name}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
