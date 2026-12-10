"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X, RotateCcw } from "lucide-react";
import { CATEGORY_FILTER_CONFIG, formatAvailability } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { ProductCard } from "@/components/product/ProductCard";
import type { Category, Product } from "@/types/database";

type SortKey = "popularity" | "latest" | "price_asc" | "price_desc";
type PriceRangeKey = "all" | "under_25k" | "25k_50k" | "above_50k" | "por";

const PAGE_SIZE = 9;

export function CatalogueExplorer({
  products,
  categories,
  lockedCategorySlug,
}: {
  products: Product[];
  categories: Category[];
  lockedCategorySlug?: string;
}) {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const [query, setQuery] = useState(initialQ);
  const [prevInitialQ, setPrevInitialQ] = useState(initialQ);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    lockedCategorySlug || "all"
  );
  const [priceRange, setPriceRange] = useState<PriceRangeKey>("all");
  const [availability, setAvailability] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortKey>("popularity");
  const [specFilters, setSpecFilters] = useState<Record<string, string>>({});
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  if (initialQ !== prevInitialQ) {
    setPrevInitialQ(initialQ);
    setQuery(initialQ);
  }

  const activeCategorySlug = lockedCategorySlug || selectedCategory;

  // Base products scoped by category (so category-specific filter options reflect real DB data)
  const categoryScopedProducts = useMemo(() => {
    if (activeCategorySlug === "all") return products;
    return products.filter((p) =>
      p.categories?.some((c) => c.slug === activeCategorySlug)
    );
  }, [products, activeCategorySlug]);

  // Dynamic category-specific filter options extracted from actual products
  const categorySpecificOptions = useMemo(() => {
    if (activeCategorySlug === "all") return [];
    const fields = CATEGORY_FILTER_CONFIG[activeCategorySlug] || [];
    return fields
      .map((field) => {
        const values = Array.from(
          new Set(
            categoryScopedProducts
              .map((p) => p.specs?.[field.key])
              .filter((v): v is string => Boolean(v && v.trim()))
          )
        ).sort();
        return {
          ...field,
          options: values,
        };
      })
      .filter((f) => f.options.length > 0);
  }, [activeCategorySlug, categoryScopedProducts]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = categoryScopedProducts.filter((p) => {
      if (q) {
        const matchesText =
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.short_description.toLowerCase().includes(q);
        if (!matchesText) return false;
      }

      if (availability !== "all" && p.availability_status !== availability) {
        return false;
      }

      if (priceRange === "por") {
        if (!p.price_on_request && p.price !== null) return false;
      } else if (priceRange === "under_25k") {
        if (p.price_on_request || p.price === null || p.price >= 25000)
          return false;
      } else if (priceRange === "25k_50k") {
        if (
          p.price_on_request ||
          p.price === null ||
          p.price < 25000 ||
          p.price > 50000
        )
          return false;
      } else if (priceRange === "above_50k") {
        if (p.price_on_request || p.price === null || p.price <= 50000)
          return false;
      }

      for (const [k, v] of Object.entries(specFilters)) {
        if (v && v !== "all" && p.specs?.[k] !== v) {
          return false;
        }
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "popularity") {
      sorted.sort((a, b) => b.popularity_score - a.popularity_score);
    } else if (sortBy === "latest") {
      sorted.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    } else if (sortBy === "price_asc") {
      sorted.sort((a, b) => {
        const pa = a.price_on_request || a.price === null ? Infinity : a.price;
        const pb = b.price_on_request || b.price === null ? Infinity : b.price;
        return pa - pb;
      });
    } else if (sortBy === "price_desc") {
      sorted.sort((a, b) => {
        const pa = a.price_on_request || a.price === null ? -1 : a.price;
        const pb = b.price_on_request || b.price === null ? -1 : b.price;
        return pb - pa;
      });
    }

    return sorted;
  }, [
    categoryScopedProducts,
    query,
    availability,
    priceRange,
    specFilters,
    sortBy,
  ]);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    (!lockedCategorySlug && selectedCategory !== "all") ||
    priceRange !== "all" ||
    availability !== "all" ||
    Object.values(specFilters).some((v) => v && v !== "all");

  function clearAllFilters() {
    setQuery("");
    if (!lockedCategorySlug) setSelectedCategory("all");
    setPriceRange("all");
    setAvailability("all");
    setSpecFilters({});
    setVisibleCount(PAGE_SIZE);
  }

  function handleSpecChange(key: string, value: string) {
    setSpecFilters((prev) => ({ ...prev, [key]: value }));
    setVisibleCount(PAGE_SIZE);
    trackEvent("filter_products", {
      category_name: activeCategorySlug,
      filter_summary: `${key}:${value}`,
    });
  }

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const filterPanel = (
    <div className="space-y-6">
      {!lockedCategorySlug && (
        <div>
          <label
            htmlFor="cat-select"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Category
          </label>
          <select
            id="cat-select"
            value={selectedCategory}
            onChange={(e) => {
              setSelectedCategory(e.target.value);
              setSpecFilters({});
              setVisibleCount(PAGE_SIZE);
              trackEvent("filter_products", {
                category_name: e.target.value,
                filter_summary: `category:${e.target.value}`,
              });
            }}
            className="mt-2 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="all">All Categories ({products.length})</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Category-specific filters */}
      {categorySpecificOptions.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={`spec-${field.key}`}
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            {field.label}
          </label>
          <select
            id={`spec-${field.key}`}
            value={specFilters[field.key] || "all"}
            onChange={(e) => handleSpecChange(field.key, e.target.value)}
            className="mt-2 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="all">All {field.label}</option>
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      ))}

      {/* Price Filter */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#242424]">
          Budget / Price
        </p>
        <div className="mt-2.5 space-y-2">
          {[
            { key: "all", label: "All Prices" },
            { key: "under_25k", label: "Under ₹25,000" },
            { key: "25k_50k", label: "₹25,000 – ₹50,000" },
            { key: "above_50k", label: "Above ₹50,000" },
            { key: "por", label: "Price on Request" },
          ].map((opt) => (
            <label
              key={opt.key}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-[#5C5954]"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === opt.key}
                onChange={() => {
                  setPriceRange(opt.key as PriceRangeKey);
                  setVisibleCount(PAGE_SIZE);
                  trackEvent("filter_products", {
                    category_name: activeCategorySlug,
                    filter_summary: `price:${opt.key}`,
                  });
                }}
                className="accent-[#E87524]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability Filter */}
      <div>
        <label
          htmlFor="avail-select"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Availability
        </label>
        <select
          id="avail-select"
          value={availability}
          onChange={(e) => {
            setAvailability(e.target.value);
            setVisibleCount(PAGE_SIZE);
            trackEvent("filter_products", {
              category_name: activeCategorySlug,
              filter_summary: `availability:${e.target.value}`,
            });
          }}
          className="mt-2 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
        >
          <option value="all">All Availability</option>
          <option value="in_stock">
            {formatAvailability("in_stock").label}
          </option>
          <option value="made_to_order">
            {formatAvailability("made_to_order").label}
          </option>
          <option value="low_stock">
            {formatAvailability("low_stock").label}
          </option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#242424] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Search & Sort Toolbar */}
      <div className="flex flex-col gap-4 border-b border-[#EFECE4] pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#777777]" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search by product name, SKU, or material..."
            aria-label="Search furniture catalogue"
            className="w-full rounded-lg border border-[#E6E1D6] bg-white py-2.5 pl-10 pr-4 text-sm text-[#242424] placeholder:text-[#777777] focus:border-[#E87524] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E6E1D6] bg-white px-4 py-2.5 text-xs font-semibold text-[#242424] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#E87524]" />
            Filters
          </button>

          <p className="text-xs text-[#777777]">
            Showing{" "}
            <strong className="font-semibold text-[#242424]">
              {filteredProducts.length}
            </strong>{" "}
            {filteredProducts.length === 1 ? "piece" : "pieces"}
          </p>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-xs font-medium text-[#777777]"
            >
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-xs font-medium text-[#242424] focus:border-[#E87524] focus:outline-none"
            >
              <option value="popularity">Popularity</option>
              <option value="latest">Latest</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main layout: Sidebar + Grid */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#EFECE4] bg-[#F7F5F0]/60 p-6">
            <h2 className="font-serif text-lg text-[#242424]">
              Refine Selection
            </h2>
            <div className="mt-5">{filterPanel}</div>
          </div>
        </aside>

        <div className="lg:col-span-9">
          {displayedProducts.length === 0 ? (
            <div className="rounded-2xl border border-[#ECE7DD] bg-[#F7F5F0]/60 p-12 text-center">
              <p className="font-serif text-2xl text-[#242424]">
                No furniture matched your current filters
              </p>
              <p className="mt-2 text-sm text-[#777777]">
                Try clearing a filter or enquire with our showroom for custom
                dimensions and finishes.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-5 rounded-lg bg-[#E87524] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
                  >
                    Load More Furniture (
                    {filteredProducts.length - visibleCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter Furniture"
        >
          <div className="flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#EFECE4] pb-4">
              <h2 className="font-serif text-xl text-[#242424]">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 flex-1">{filterPanel}</div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-lg bg-[#E87524] py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
