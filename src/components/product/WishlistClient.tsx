"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types/database";

export function WishlistClient({ allProducts }: { allProducts: Product[] }) {
  const { wishlistIds } = useFurnico();

  const savedProducts = useMemo(() => {
    return wishlistIds
      .map((id) => allProducts.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [wishlistIds, allProducts]);

  if (savedProducts.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-[#ECE7DD] bg-[#F7F5F0]/70 p-12 text-center">
        <Heart className="mx-auto h-10 w-10 text-[#A68B70]" />
        <h2 className="mt-4 font-serif text-2xl text-[#242424]">
          Your Wishlist is Empty
        </h2>
        <p className="mt-2 text-sm text-[#777777]">
          Tap the heart icon on any furniture piece while browsing to save it
          here for your showroom visit.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Browse Catalogue
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {savedProducts.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
