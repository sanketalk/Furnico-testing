import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getRoomPackages } from "@/lib/data/queries";
import { formatPriceINR } from "@/lib/constants";
import { PackageEnquiryActions } from "@/components/packages/PackageEnquiryActions";

export const metadata: Metadata = {
  title: "Complete Room Packages | Living, Bedroom, Dining & Office | Furnico",
  description:
    "Explore coordinated Living Room, Bedroom, Dining, and Office furniture packages curated by Furnico in Midnapore.",
  alternates: { canonical: "/packages" },
};

export default async function PackagesPage() {
  const packages = await getRoomPackages();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Coordinated Interiors
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Complete Room Packages
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5954]">
            Harmonious sets matched in wood tone, upholstery, and proportion for
            Living Rooms, Bedrooms, Dining Spaces, and Offices — enquire on an
            entire suite or customise pieces at our showroom.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {packages.map((pkg) => (
            <article
              id={pkg.slug}
              key={pkg.id}
              className="grid overflow-hidden rounded-2xl border border-[#ECE7DD] bg-white shadow-xs lg:grid-cols-12"
            >
              <div className="relative aspect-[4/3] w-full bg-[#F7F5F0] lg:col-span-5 lg:aspect-auto">
                <Image
                  src={pkg.image_url}
                  alt={pkg.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68B70]">
                    {pkg.room_type}
                  </span>
                  <span className="rounded-full bg-[#F7F5F0] px-3.5 py-1 text-sm font-semibold text-[#242424]">
                    {formatPriceINR(pkg.package_price, pkg.price_on_request)}
                  </span>
                </div>

                <h2 className="mt-2 font-serif text-3xl text-[#242424]">
                  {pkg.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5954]">
                  {pkg.description}
                </p>

                {pkg.products && pkg.products.length > 0 && (
                  <div className="mt-6 rounded-xl bg-[#F7F5F0]/70 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#242424]">
                      Included in This Package
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {pkg.products.map(({ product, quantity }) => (
                        <li
                          key={product.id}
                          className="flex flex-wrap items-center justify-between gap-2 text-sm"
                        >
                          <div className="flex items-center gap-2">
                            <Check className="h-4 w-4 text-[#E87524]" />
                            <Link
                              href={`/products/${product.slug}`}
                              className="font-medium text-[#242424] hover:text-[#E87524] hover:underline"
                            >
                              {quantity}× {product.name}
                            </Link>
                          </div>
                          <span className="text-xs text-[#777777]">
                            {product.sku}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <PackageEnquiryActions pkg={pkg} />

                <div className="mt-4">
                  <Link
                    href="/custom-furniture"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#777777] hover:text-[#E87524]"
                  >
                    Want to swap sizes or finishes in this package? Request
                    Customisation
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
