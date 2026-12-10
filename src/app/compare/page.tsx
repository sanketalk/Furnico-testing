import type { Metadata } from "next";
import { getPublishedProducts } from "@/lib/data/queries";
import { CompareClient } from "@/components/tools/CompareClient";

export const metadata: Metadata = {
  title: "Compare Furniture Specifications | Furnico Medinipur",
  description:
    "Compare dimensions, materials, finishes, colours, and pricing across up to three Furnico furniture pieces side by side.",
  alternates: { canonical: "/compare" },
};

export default async function ComparePage() {
  const { products } = await getPublishedProducts();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Side-by-Side Comparison
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Compare Furniture Pieces
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#5C5954] sm:text-base">
            Evaluate dimensions, materials, finishes, variants, and pricing
            across up to three pieces before visiting our Midnapore showroom.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CompareClient allProducts={products} />
        </div>
      </section>
    </div>
  );
}
