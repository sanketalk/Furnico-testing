"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Share2, Check, ArrowRight } from "lucide-react";
import type { RoomInspiration } from "@/types/database";

const CATEGORIES = [
  "All",
  "Living Room",
  "Bedroom",
  "Dining Room",
  "Office",
  "Small Spaces",
  "Modern Interiors",
  "Traditional Interiors",
];

export function InspirationGallery({
  items,
}: {
  items: RoomInspiration[];
}) {
  const [selected, setSelected] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (selected === "All") return items;
    return items.filter((item) => item.room_category === selected);
  }, [items, selected]);

  async function handleShare(item: RoomInspiration) {
    const shareUrl = `${window.location.origin}/room-inspiration#${item.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${item.title} | Furnico Room Inspiration`,
          text: item.description,
          url: shareUrl,
        });
        return;
      } catch {}
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {}
  }

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                active
                  ? "bg-[#242424] text-white"
                  : "border border-[#E6E1D6] bg-white text-[#242424] hover:border-[#E87524] hover:text-[#E87524]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {filtered.map((item) => (
          <article
            id={item.slug}
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[#ECE7DD] bg-white shadow-xs transition hover:shadow-lg"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F5F0]">
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E87524]">
                  {item.room_category}
                </span>
                <button
                  type="button"
                  onClick={() => handleShare(item)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777777] hover:text-[#242424]"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-3.5 w-3.5" />
                      Share
                    </>
                  )}
                </button>
              </div>

              <h2 className="mt-2 font-serif text-2xl text-[#242424]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5954]">
                {item.description}
              </p>

              {item.linked_products && item.linked_products.length > 0 && (
                <div className="mt-5 border-t border-[#F2EFE8] pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#A68B70]">
                    Featured Furniture in This Space
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {item.linked_products.map((prod) => (
                      <Link
                        key={prod.id}
                        href={`/products/${prod.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E1D6] bg-[#F7F5F0] px-3 py-1.5 text-xs font-medium text-[#242424] transition hover:border-[#E87524] hover:text-[#E87524]"
                      >
                        {prod.name}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#242424] hover:text-[#E87524]"
                >
                  View Products in Catalogue
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
