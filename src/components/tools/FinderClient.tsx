"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Category, Product } from "@/types/database";

type BudgetChoice = "any" | "under_30k" | "30k_55k" | "above_55k" | "custom";

export function FinderClient({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  const [step, setStep] = useState(1);
  const [categorySlug, setCategorySlug] = useState<string>("any");
  const [room, setRoom] = useState<string>("any");
  const [budget, setBudget] = useState<BudgetChoice>("any");
  const [style, setStyle] = useState<string>("any");

  const recommendations = useMemo(() => {
    const scored = products.map((p) => {
      let score = 0;

      if (categorySlug !== "any") {
        if (p.categories?.some((c) => c.slug === categorySlug)) {
          score += 5;
        }
      }

      if (room !== "any") {
        const prodRoom = (p.specs?.room || "").toLowerCase();
        if (prodRoom.includes(room.toLowerCase())) score += 3;
      }

      if (budget !== "any") {
        if (budget === "custom" && p.price_on_request) score += 3;
        if (budget === "under_30k" && p.price !== null && p.price <= 30000)
          score += 3;
        if (
          budget === "30k_55k" &&
          p.price !== null &&
          p.price >= 25000 &&
          p.price <= 55000
        )
          score += 3;
        if (
          budget === "above_55k" &&
          ((p.price !== null && p.price >= 50000) || p.price_on_request)
        )
          score += 3;
      }

      if (style !== "any") {
        const prodStyle = (p.specs?.style || "").toLowerCase();
        if (prodStyle.includes(style.toLowerCase())) score += 2;
      }

      return { product: p, score };
    });

    const matched = scored
      .filter((s) => s.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score ||
          b.product.popularity_score - a.product.popularity_score
      )
      .map((s) => s.product);

    return matched.length > 0 ? matched.slice(0, 6) : products.slice(0, 4);
  }, [products, categorySlug, room, budget, style]);

  function reset() {
    setStep(1);
    setCategorySlug("any");
    setRoom("any");
    setBudget("any");
    setStyle("any");
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* Progress bar */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E87524]">
          <Sparkles className="h-4 w-4" />
          <span>
            {step <= 4 ? `Step ${step} of 4` : "Recommended From Furnico Database"}
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#777777] hover:text-[#242424]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Start Over
        </button>
      </div>

      {step <= 4 ? (
        <div className="rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0]/70 p-6 sm:p-10">
          {step === 1 && (
            <div>
              <h2 className="font-serif text-3xl text-[#242424]">
                What furniture are you looking for?
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => {
                    setCategorySlug("any");
                    setStep(2);
                  }}
                  className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                    categorySlug === "any"
                      ? "border-[#E87524] bg-white"
                      : "border-[#E6E1D6] bg-white hover:border-[#242424]"
                  }`}
                >
                  Open to Suggestions
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setCategorySlug(cat.slug);
                      setStep(2);
                    }}
                    className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                      categorySlug === cat.slug
                        ? "border-[#E87524] bg-white text-[#E87524]"
                        : "border-[#E6E1D6] bg-white text-[#242424] hover:border-[#242424]"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-serif text-3xl text-[#242424]">
                Which room are you furnishing?
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  "Living Room",
                  "Bedroom",
                  "Dining Room",
                  "Office",
                  "Any Room",
                ].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setRoom(r === "Any Room" ? "any" : r);
                      setStep(3);
                    }}
                    className="rounded-xl border border-[#E6E1D6] bg-white p-4 text-left text-sm font-medium text-[#242424] transition hover:border-[#E87524]"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="font-serif text-3xl text-[#242424]">
                What is your approximate budget?
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { key: "under_30k", label: "Under ₹30,000" },
                  { key: "30k_55k", label: "₹30,000 – ₹55,000" },
                  { key: "above_55k", label: "Above ₹55,000" },
                  { key: "custom", label: "Custom / Price on Request" },
                  { key: "any", label: "Show All Budgets" },
                ].map((b) => (
                  <button
                    key={b.key}
                    type="button"
                    onClick={() => {
                      setBudget(b.key as BudgetChoice);
                      setStep(4);
                    }}
                    className="rounded-xl border border-[#E6E1D6] bg-white p-4 text-left text-sm font-medium text-[#242424] transition hover:border-[#E87524]"
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="font-serif text-3xl text-[#242424]">
                What style do you prefer?
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { key: "Modern", label: "Modern & Contemporary" },
                  { key: "Minimalist", label: "Clean Minimalist" },
                  { key: "Traditional", label: "Warm Classic / Heritage" },
                  { key: "any", label: "Show All Styles" },
                ].map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => {
                      setStyle(s.key);
                      setStep(5);
                    }}
                    className="rounded-xl border border-[#E6E1D6] bg-white p-4 text-left text-sm font-medium text-[#242424] transition hover:border-[#E87524]"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#E6E1D6] pt-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5954] disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(5)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E87524]"
            >
              Skip to Recommendations
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0] p-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl text-[#242424]">
                Matched Pieces From Our Catalogue
              </h2>
              <p className="mt-1 text-xs text-[#777777]">
                Showing real database inventory matching your answers. Need exact
                custom sizing?{" "}
                <Link
                  href="/custom-furniture"
                  className="font-semibold text-[#E87524] underline"
                >
                  Request Custom Furniture
                </Link>
                .
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-lg border border-[#242424] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#242424]"
            >
              Refine Answers
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommendations.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
