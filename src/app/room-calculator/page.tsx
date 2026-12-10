import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedProducts } from "@/lib/data/queries";
import { RoomCalculatorClient } from "@/components/tools/RoomCalculatorClient";

export const metadata: Metadata = {
  title: "Room Size & Furniture Fit Calculator | Furnico Medinipur",
  description:
    "Check how sofas, beds, wardrobes, and dining sets fit inside your room dimensions with estimated walkway clearance guidance.",
  alternates: { canonical: "/room-calculator" },
};

export default async function RoomCalculatorPage() {
  const { products } = await getPublishedProducts();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Space Planning Estimate Tool
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Room Size Calculator
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#5C5954] sm:text-base">
            Enter your room length and width in feet and test how any Furnico
            catalogue item fits with visual clearance estimates.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <p className="text-sm text-[#777777]">
                Loading Room Size Calculator...
              </p>
            }
          >
            <RoomCalculatorClient allProducts={products} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
