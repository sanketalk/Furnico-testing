import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Furniture Collections | Furnico Medinipur",
  description:
    "Explore all ten furniture collections at Furnico Midnapore — sofas, beds, wardrobes, dining tables, office, steel, modular, mattresses, home decor & custom furniture.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsIndexPage() {
  const categories = await getCategories();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Ten Curated Departments
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Furnico Collections
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5954]">
            From solid teak living sets to heavy-gauge steel almirahs and
            made-to-measure woodwork, explore every department available at our
            Midnapore showroom.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections/${cat.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#ECE7DD] bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F5F0]">
                <Image
                  src={cat.image_url || "/images/hero-living.jpg"}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="font-serif text-2xl text-[#242424] group-hover:text-[#E87524]">
                  {cat.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#777777]">
                  {cat.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E87524]">
                  Browse {cat.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
