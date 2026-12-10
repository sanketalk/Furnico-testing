"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/database";

type CollectionKey =
  | "new_arrivals"
  | "bestsellers"
  | "premium_living"
  | "everyday_comfort";

const TABS: Array<{
  key: CollectionKey;
  label: string;
  subtitle: string;
}> = [
  {
    key: "new_arrivals",
    label: "New Arrivals",
    subtitle: "Freshly curated forms and finishes now on our showroom floor.",
  },
  {
    key: "bestsellers",
    label: "Bestsellers",
    subtitle: "Trusted household favourites chosen across Medinipur homes.",
  },
  {
    key: "premium_living",
    label: "Premium Living",
    subtitle: "Statement teakwood, tailored upholstery, and bespoke centerpieces.",
  },
  {
    key: "everyday_comfort",
    label: "Everyday Comfort",
    subtitle: "Dependable, well-priced furniture built for daily family life.",
  },
];

export function FeaturedCollectionsSection({
  products,
}: {
  products: Product[];
}) {
  const [activeTab, setActiveTab] = useState<CollectionKey>("new_arrivals");

  const filtered = useMemo(() => {
    let list: Product[] = [];
    if (activeTab === "new_arrivals") {
      list = products.filter((p) => p.new_arrival);
    } else if (activeTab === "bestsellers") {
      list = products.filter((p) => p.bestseller);
    } else if (activeTab === "premium_living") {
      list = products.filter(
        (p) =>
          p.featured ||
          p.price_on_request ||
          (p.price !== null && p.price >= 40000)
      );
    } else {
      list = products.filter(
        (p) => !p.price_on_request && p.price !== null && p.price <= 40000
      );
    }
    if (list.length === 0) return products.slice(0, 4);
    return list.slice(0, 4);
  }, [activeTab, products]);

  const currentTab = TABS.find((t) => t.key === activeTab)!;

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
            Curated Edits
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
            Featured Collections
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#777777]">
            {currentTab.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Featured Collections"
          className="flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-[#242424] text-white"
                    : "border border-[#E6E1D6] bg-white text-[#242424] hover:border-[#E87524] hover:text-[#E87524]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 flex justify-center sm:justify-end">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#242424] transition hover:text-[#E87524]"
        >
          Browse Complete Catalogue
          <ArrowRight className="h-4 w-4 text-[#E87524]" />
        </Link>
      </div>
    </div>
  );
}
