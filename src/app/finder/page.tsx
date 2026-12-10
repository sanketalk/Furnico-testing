import type { Metadata } from "next";
import { getCategories, getPublishedProducts } from "@/lib/data/queries";
import { FinderClient } from "@/components/tools/FinderClient";

export const metadata: Metadata = {
  title: "Guided Furniture Finder | Furnico Medinipur",
  description:
    "Answer four quick questions about your room, style, and budget to discover matching furniture from Furnico's Midnapore catalogue.",
  alternates: { canonical: "/finder" },
};

export default async function FinderPage() {
  const [categories, { products }] = await Promise.all([
    getCategories(),
    getPublishedProducts(),
  ]);

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Personal Discovery Assistant
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Guided Furniture Finder
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5954]">
            Not sure where to start? Answer four quick questions and we will
            highlight real pieces from our active Furnico catalogue.
          </p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <FinderClient categories={categories} products={products} />
      </section>
    </div>
  );
}
