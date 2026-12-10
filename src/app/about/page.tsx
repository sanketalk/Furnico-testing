import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { getReviews, getSiteSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Our Story Since 1987 | About Furnico Medinipur",
  description:
    "Established in 1987 in Midnapore, West Bengal, Furnico brings 39 years of trust, craftsmanship, and personal showroom care to homes and offices.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [{ settings }, reviews] = await Promise.all([
    getSiteSettings(),
    getReviews(),
  ]);
  const { business_profile, brand_story } = settings;

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-[#DFD8CA] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E87524]">
              Established 1987 · 39 Years of Trust
            </span>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-[#242424] sm:text-5xl">
              {brand_story.aboutHeadline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C5954]">
              {brand_story.summary}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#777777]">
              From timeless solid wood craftsmanship to contemporary modular
              wardrobes and steel almirahs, Furnico serves families and
              workplaces across Medinipur with furniture selected for everyday
              living and lasting value.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D46416]"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] hover:bg-[#242424] hover:text-white"
              >
                Visit Midnapore Showroom
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={brand_story.imageUrl || "/images/story-craft.jpg"}
                alt="Furnico solid wood craftsmanship and joinery"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Visual Timeline Starting in 1987 */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
              Our Journey
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
              39 Years in Medinipur
            </h2>
          </div>

          <div className="mt-12 space-y-8 border-l-2 border-[#E6E1D6] pl-6 sm:pl-10">
            {brand_story.milestones.map((m) => (
              <div key={m.year} className="relative">
                <span className="absolute -left-[33px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#E87524] bg-white sm:-left-[49px]" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E87524]">
                  {m.year}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#242424]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5954]">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy & Showroom */}
      <section className="border-y border-[#EFECE4] bg-[#F7F5F0] py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-md">
              <Image
                src="/images/showroom-medinipur.jpg"
                alt="Furnico showroom display on Kanak De Guitarist Lane, Midnapore"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
              Customer Care Philosophy
            </p>
            <h2 className="font-serif text-3xl text-[#242424]">
              Honest Guidance Before Every Purchase
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5954] sm:text-base">
              &ldquo;{business_profile.ownerNote}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-[#777777]">
              Rather than pushing impersonal online checkouts, we encourage
              conversations — whether at our Kanak De Guitarist Lane showroom
              or on WhatsApp — so every piece fits your room, lifestyle, and
              budget with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Genuine Testimonials */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-[#242424]">
            What Midnapore Customers Say
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-xl border border-[#ECE7DD] bg-[#F7F5F0]/50 p-5"
              >
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3.5 w-3.5 ${
                          idx < rev.rating
                            ? "fill-[#E87524] text-[#E87524]"
                            : "text-[#D4CEC2]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#242424]">
                    &ldquo;{rev.review_text}&rdquo;
                  </p>
                </div>
                <footer className="mt-4 border-t border-[#E6E1D6] pt-3">
                  <p className="text-xs font-semibold text-[#242424]">
                    {rev.author_name}
                  </p>
                  <p className="text-[11px] text-[#777777]">{rev.source}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
