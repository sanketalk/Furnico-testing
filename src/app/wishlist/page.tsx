import type { Metadata } from "next";
import { getPublishedProducts } from "@/lib/data/queries";
import { WishlistClient } from "@/components/product/WishlistClient";

export const metadata: Metadata = {
  title: "Saved Wishlist | Furnico Medinipur",
  description: "View your saved furniture pieces from Furnico.",
  alternates: { canonical: "/wishlist" },
};

export default async function WishlistPage() {
  const { products } = await getPublishedProducts();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Your Shortlist
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Saved Wishlist
          </h1>
          <p className="mt-3 text-sm text-[#5C5954]">
            Saved pieces stay stored on this device so you can review them with
            family or show them at our Midnapore showroom.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <WishlistClient allProducts={products} />
        </div>
      </section>
    </div>
  );
}
