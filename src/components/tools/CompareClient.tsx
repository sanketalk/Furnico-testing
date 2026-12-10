"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Scale, X, MessageCircle } from "lucide-react";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import {
  buildProductWhatsAppMessage,
  buildWhatsAppLink,
  formatAvailability,
  formatPriceINR,
  SITE_URL,
} from "@/lib/constants";
import type { Product } from "@/types/database";

export function CompareClient({ allProducts }: { allProducts: Product[] }) {
  const {
    compareProducts,
    toggleCompare,
    removeCompare,
    clearCompare,
    businessProfile,
  } = useFurnico();

  const availableToAdd = allProducts.filter(
    (p) => !compareProducts.some((c) => c.id === p.id)
  );

  return (
    <div className="space-y-8">
      {/* Add selector when < 3 */}
      {compareProducts.length < 3 && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0] p-5">
          <div className="flex items-center gap-2.5 text-sm text-[#242424]">
            <Scale className="h-5 w-5 text-[#E87524]" />
            <span>
              Add up to <strong>3</strong> furniture pieces to compare specs
              side by side ({compareProducts.length}/3 selected).
            </span>
          </div>

          <div className="flex items-center gap-2">
            <select
              aria-label="Add a product to compare"
              defaultValue=""
              onChange={(e) => {
                const found = allProducts.find((p) => p.id === e.target.value);
                if (found) toggleCompare(found);
                e.target.value = "";
              }}
              className="rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2 text-xs font-medium text-[#242424] focus:border-[#E87524] focus:outline-none"
            >
              <option value="" disabled>
                + Add a piece to compare...
              </option>
              {availableToAdd.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.sku})
                </option>
              ))}
            </select>
            {compareProducts.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-semibold text-[#777777] hover:text-[#242424]"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      )}

      {compareProducts.length === 0 ? (
        <div className="rounded-2xl border border-[#ECE7DD] bg-white p-12 text-center">
          <Scale className="mx-auto h-10 w-10 text-[#A68B70]" />
          <h2 className="mt-4 font-serif text-2xl text-[#242424]">
            No Pieces Selected Yet
          </h2>
          <p className="mt-2 text-sm text-[#777777]">
            Choose pieces from the dropdown above or tap the scale icon on any
            product card in the catalogue.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            <Plus className="h-4 w-4" />
            Browse Catalogue
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#EFECE4] bg-[#F7F5F0]/60">
                <th className="w-48 p-5 text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  Specification
                </th>
                {compareProducts.map((p) => {
                  const img =
                    p.images?.find((i) => i.is_primary) || p.images?.[0];
                  return (
                    <th key={p.id} className="p-5 align-top">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => removeCompare(p.id)}
                          aria-label={`Remove ${p.name}`}
                          className="absolute right-0 top-0 rounded-full bg-white p-1 text-[#777777] shadow-xs hover:text-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                        <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7F5F0]">
                          <Image
                            src={img?.image_url || "/images/hero-living.jpg"}
                            alt={p.name}
                            fill
                            sizes="280px"
                            className="object-cover"
                          />
                        </div>
                        <Link
                          href={`/products/${p.slug}`}
                          className="font-serif text-lg font-medium text-[#242424] hover:text-[#E87524]"
                        >
                          {p.name}
                        </Link>
                        <p className="mt-0.5 text-xs font-normal text-[#777777]">
                          SKU: {p.sku}
                        </p>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EFE8]">
              <tr>
                <td className="p-4 font-medium text-[#777777]">Category</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-[#242424]">
                    {p.categories?.[0]?.name || "Furniture"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Price</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 font-semibold text-[#242424]">
                    {formatPriceINR(p.price, p.price_on_request)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Dimensions</td>
                {compareProducts.map((p) => {
                  const d = p.dimensions || {};
                  return (
                    <td key={p.id} className="p-4 text-[#242424]">
                      {d.width_cm || "—"} × {d.depth_cm || "—"} ×{" "}
                      {d.height_cm || "—"} {d.unit || "cm"}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Material</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-[#242424]">
                    {p.material || "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Finish</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-[#242424]">
                    {p.finish || "—"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">
                  Colours / Options
                </td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-[#242424]">
                    {p.variants && p.variants.length > 0
                      ? p.variants.map((v) => v.variant_value).join(", ")
                      : p.specs?.colour || "Standard showroom finish"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Availability</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-[#242424]">
                    {formatAvailability(p.availability_status).label}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Warranty</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4 text-xs text-[#5C5954]">
                    {p.warranty_information || "Confirmed at showroom"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#777777]">Enquire</td>
                {compareProducts.map((p) => (
                  <td key={p.id} className="p-4">
                    <a
                      href={buildWhatsAppLink(
                        businessProfile.whatsappNumber,
                        buildProductWhatsAppMessage({
                          productName: p.name,
                          sku: p.sku,
                          productUrl: `${SITE_URL}/products/${p.slug}`,
                        })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#E87524] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#D46416]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
