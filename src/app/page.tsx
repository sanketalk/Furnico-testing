import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ArrowRight,
  Clock,
  Compass,
  Handshake,
  LayoutGrid,
  MapPin,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Wallet,
} from "lucide-react";
import {
  getCategories,
  getPublishedProducts,
  getReviews,
  getRoomInspirations,
  getSiteSettings,
} from "@/lib/data/queries";
import { getGoogleMapsDirectionsUrl } from "@/lib/constants";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { FeaturedCollectionsSection } from "@/components/home/FeaturedCollectionsSection";
import { ProductCard } from "@/components/product/ProductCard";
import { MotionReveal } from "@/components/home/MotionReveal";

export default async function HomePage() {
  const [{ settings }, categories, { products }, reviews, inspirations] =
    await Promise.all([
      getSiteSettings(),
      getCategories(),
      getPublishedProducts(),
      getReviews(),
      getRoomInspirations(),
    ]);

  const { business_profile, hero_content, brand_story } = settings;
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const displayFeatured =
    featuredProducts.length >= 3 ? featuredProducts : products.slice(0, 6);
  const directionsUrl = getGoogleMapsDirectionsUrl(
    business_profile.latitude,
    business_profile.longitude,
    business_profile.googleMapsUrl
  );

  return (
    <div className="bg-white">
      <PageViewTracker event="view_homepage" />

      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-[#F7F5F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DFD8CA] bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#242424]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E87524]" />
              {hero_content.badge}
            </span>

            <h1 className="mt-6 font-serif text-4xl leading-[1.12] tracking-tight text-[#242424] sm:text-5xl lg:text-[54px]">
              {hero_content.headline}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#5C5954] sm:text-lg">
              {hero_content.supportingText}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={hero_content.primaryCtaHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E87524] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition hover:bg-[#D46416]"
              >
                {hero_content.primaryCtaText}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={hero_content.secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#242424] bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#242424] transition hover:bg-[#242424] hover:text-white"
              >
                {hero_content.secondaryCtaText}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E6E1D6] pt-5 text-xs text-[#777777]">
              <span>
                <strong className="font-semibold text-[#242424]">39 Years</strong>{" "}
                in Medinipur
              </span>
              <span>·</span>
              <span>
                <strong className="font-semibold text-[#242424]">
                  {business_profile.googleRating} ★
                </strong>{" "}
                ({business_profile.googleReviewCount} Google Reviews)
              </span>
              <span>·</span>
              <span>Kanak De Guitarist Ln</span>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(36,36,36,0.12)]">
              <Image
                src={hero_content.imageUrl || "/images/hero-living.jpg"}
                alt="Furnico modern living room furniture arrangement in warm teak and natural linen"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST INDICATORS */}
      <section className="border-b border-[#EFECE4] bg-white py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: Award,
              title: "Established 1987",
              subtitle: "A trusted Medinipur furniture name across generations.",
            },
            {
              icon: ShieldCheck,
              title: "39 Years of Experience",
              subtitle:
                "Deep knowledge of wood, steel, modular & custom furniture.",
            },
            {
              icon: LayoutGrid,
              title: "Furniture for Every Space",
              subtitle:
                "Living rooms, bedrooms, dining, offices & bespoke builds.",
            },
            {
              icon: Handshake,
              title: "Personal Customer Assistance",
              subtitle:
                "Guidance in person at our showroom and on WhatsApp.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F5F0] text-[#E87524]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-serif text-base font-medium text-[#242424] sm:text-lg">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#777777]">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: SHOP BY CATEGORY (All 10 Categories) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
                  Ten Dedicated Departments
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
                  Shop by Category
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#242424] hover:text-[#E87524]"
              >
                Explore Full Catalogue
                <ArrowRight className="h-4 w-4 text-[#E87524]" />
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-xl border border-[#ECE7DD] bg-[#F7F5F0] transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={cat.image_url || "/images/hero-living.jpg"}
                    alt={`${cat.name} at Furnico Medinipur`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="font-serif text-lg leading-tight">
                      {cat.name}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-white/90 group-hover:text-[#E87524]">
                      Explore
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: FEATURED COLLECTIONS */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FeaturedCollectionsSection products={products} />
        </div>
      </section>

      {/* SECTION 5: FEATURED PRODUCTS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
                  Showroom Highlights
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
                  Featured Pieces
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#777777]">
                  Handpicked designs across living, bedroom, dining, office, and
                  steel storage — ready for personal inspection in Midnapore.
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
              >
                View All Furniture
              </Link>
            </div>
          </MotionReveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayFeatured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: BRAND STORY */}
      <section className="bg-[#F7F5F0] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={brand_story.imageUrl || "/images/story-craft.jpg"}
                alt="Furnico solid teakwood joinery and craftsmanship since 1987"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
              Since 1987 · Medinipur, West Bengal
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-snug text-[#242424] sm:text-4xl">
              {brand_story.homeHeadline}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5C5954]">
              {brand_story.summary}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#777777]">
              &ldquo;{business_profile.coreMessage}&rdquo; — Whether you are
              furnishing your first flat, refreshing a family home, or
              outfitting an office, our showroom team walks you through
              materials, proportions, and honest options for every budget.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-lg bg-[#242424] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#E87524]"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/custom-furniture"
                className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-white"
              >
                Request Custom Furniture
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE FURNICO? */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
              The Furnico Promise
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
              Why Choose Furnico?
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: Award,
                title: "39 Years of Experience",
                desc: "Established in 1987 with deep roots in Midnapore.",
              },
              {
                icon: LayoutGrid,
                title: "Wide Furniture Selection",
                desc: "Modern, traditional, wooden, steel, and modular pieces.",
              },
              {
                icon: Wallet,
                title: "For Different Budgets",
                desc: "Thoughtful options from everyday essentials to statement teak.",
              },
              {
                icon: Handshake,
                title: "Personal Assistance",
                desc: "One-on-one sizing, finish, and room layout guidance.",
              },
              {
                icon: Store,
                title: "Physical Showroom",
                desc: "See joinery, test comfort, and inspect finishes in person.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#ECE7DD] bg-[#F7F5F0]/55 p-6 transition hover:border-[#A68B70]"
                >
                  <Icon className="h-6 w-6 text-[#E87524]" />
                  <h3 className="mt-4 font-serif text-lg text-[#242424]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Planning Tools Banner */}
          <div className="mt-12 grid gap-4 rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0] p-6 sm:grid-cols-3 sm:p-8">
            <Link
              href="/finder"
              className="group flex items-start gap-3.5 rounded-xl bg-white p-4 transition hover:shadow-md"
            >
              <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
              <div>
                <h3 className="font-serif text-base text-[#242424] group-hover:text-[#E87524]">
                  Guided Furniture Finder
                </h3>
                <p className="mt-1 text-xs text-[#777777]">
                  Answer 4 quick questions to match real Furnico pieces.
                </p>
              </div>
            </Link>
            <Link
              href="/room-calculator"
              className="group flex items-start gap-3.5 rounded-xl bg-white p-4 transition hover:shadow-md"
            >
              <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
              <div>
                <h3 className="font-serif text-base text-[#242424] group-hover:text-[#E87524]">
                  Room Size Calculator
                </h3>
                <p className="mt-1 text-xs text-[#777777]">
                  Check furniture footprint &amp; walkway clearance before visiting.
                </p>
              </div>
            </Link>
            <Link
              href="/packages"
              className="group flex items-start gap-3.5 rounded-xl bg-white p-4 transition hover:shadow-md"
            >
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
              <div>
                <h3 className="font-serif text-base text-[#242424] group-hover:text-[#E87524]">
                  Complete Room Packages
                </h3>
                <p className="mt-1 text-xs text-[#777777]">
                  Curated Living, Bedroom, Dining &amp; Office room suites.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 8: ROOM INSPIRATION */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
                Spaces in Harmony
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
                Room Inspiration
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#777777]">
                Modern living rooms, luxury bedrooms, dining spaces, minimalist
                homes, and office interiors featuring Furnico pieces.
              </p>
            </div>
            <Link
              href="/room-inspiration"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#242424] hover:text-[#E87524]"
            >
              Explore All Inspiration
              <ArrowRight className="h-4 w-4 text-[#E87524]" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {inspirations.slice(0, 5).map((item, idx) => (
              <div
                key={item.id}
                className={`group overflow-hidden rounded-2xl border border-[#E6E1D6] bg-white ${
                  idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    idx === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A68B70]">
                    {item.room_category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl text-[#242424]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#777777]">
                    {item.description}
                  </p>
                  {item.linked_products && item.linked_products.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.linked_products.map((prod) => (
                        <Link
                          key={prod.id}
                          href={`/products/${prod.slug}`}
                          className="rounded-full border border-[#E6E1D6] bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-[#242424] transition hover:border-[#E87524] hover:text-[#E87524]"
                        >
                          {prod.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOMER TESTIMONIALS (Genuine Google Business Profile Reviews Only) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A68B70]">
                Genuine Local Feedback
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
                Trusted by Midnapore Families
              </h2>
            </div>

            <a
              href={business_profile.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#E6E1D6] bg-[#F7F5F0] px-4 py-2 text-xs font-semibold text-[#242424] transition hover:border-[#E87524]"
            >
              <Star className="h-4 w-4 fill-[#E87524] text-[#E87524]" />
              <span>
                {business_profile.googleRating} / 5 on Google (
                {business_profile.googleReviewCount} Reviews)
              </span>
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between rounded-xl border border-[#ECE7DD] bg-[#F7F5F0]/60 p-6"
              >
                <div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 ${
                          i < rev.rating
                            ? "fill-[#E87524] text-[#E87524]"
                            : "text-[#D4CEC2]"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#242424]">
                    &ldquo;{rev.review_text}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#E6E1D6] pt-3">
                  <p className="text-sm font-semibold text-[#242424]">
                    {rev.author_name}
                  </p>
                  <p className="text-[11px] text-[#777777]">
                    {rev.source}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: SHOWROOM PROMOTION */}
      <section className="bg-[#F7F5F0] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
              Midnapore Flagship
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[#242424] sm:text-4xl">
              Experience Furnico in Person.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5954] sm:text-base">
              Feel the grain of seasoned teakwood, compare mattress comfort, and
              explore fabric swatches directly with our showroom specialists.
            </p>

            <div className="mt-6 space-y-4 rounded-xl border border-[#E6E1D6] bg-white p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                <div>
                  <p className="text-sm font-semibold text-[#242424]">
                    {business_profile.addressLine}
                  </p>
                  <p className="text-xs text-[#777777]">
                    Google Plus Code: {business_profile.plusCode}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                <div className="text-sm text-[#242424]">
                  <p>Friday – Wednesday: 9:30 AM – 9:00 PM</p>
                  <p className="text-xs text-[#777777]">Thursday: Closed</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416]"
              >
                Get Directions
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/showroom"
                className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
              >
                Showroom Details
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/showroom-medinipur.jpg"
                alt="Furnico Furniture Showroom in Midnapore"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
