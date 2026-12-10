"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Heart,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Compass,
  Ruler,
  Scale,
  Package,
} from "lucide-react";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import { buildWhatsAppLink, formatPriceINR } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import type { BusinessProfile, Category, Product } from "@/types/database";

export function SiteHeader({
  categories,
  products,
  businessProfile,
}: {
  categories: Category[];
  products: Product[];
  businessProfile: BusinessProfile;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlistIds, compareProducts } = useFurnico();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setCollectionsOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.categories?.some((c) => c.name.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query, products]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q) {
      trackEvent("search_products", { search_term: q });
      router.push(`/shop?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
    } else {
      router.push("/shop");
      setSearchOpen(false);
    }
  }

  const whatsappGeneral = buildWhatsAppLink(
    businessProfile.whatsappNumber,
    "Hello Furnico Medinipur, I would like to enquire about furniture at your showroom."
  );

  // Skip public header inside /admin
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header
        className={`no-print sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#E6E1D6] bg-white/95 shadow-xs backdrop-blur-md"
            : "border-b border-[#EFECE4] bg-white"
        }`}
      >
        {/* Subtle top legacy strip on desktop */}
        <div className="hidden border-b border-[#F2EFE8] bg-[#F7F5F0] py-1.5 text-[11px] text-[#777777] lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
            <span>
              Kanak De Guitarist Ln, Midnapore · Open Fri–Wed, 9:30 AM – 9:00 PM
              (Thu Closed)
            </span>
            <div className="flex items-center gap-4">
              <Link
                href="/room-calculator"
                className="transition hover:text-[#E87524]"
              >
                Room Size Calculator
              </Link>
              <Link href="/finder" className="transition hover:text-[#E87524]">
                Guided Furniture Finder
              </Link>
              <Link href="/showroom" className="transition hover:text-[#E87524]">
                Visit Showroom
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-baseline gap-2.5 focus:outline-none"
          >
            <span className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#242424] sm:text-[26px]">
              FURNICO
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A68B70] sm:inline">
              Est. 1987
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/"
              className={`text-sm font-medium transition ${
                pathname === "/"
                  ? "text-[#E87524]"
                  : "text-[#242424] hover:text-[#E87524]"
              }`}
            >
              Home
            </Link>

            {/* Shop Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition ${
                  pathname.startsWith("/shop") ||
                  pathname.startsWith("/collections/")
                    ? "text-[#E87524]"
                    : "text-[#242424] hover:text-[#E87524]"
                }`}
              >
                Shop
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {megaOpen && (
                <div className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6 shadow-2xl">
                    <div className="mb-4 flex items-center justify-between border-b border-[#F2EFE8] pb-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A68B70]">
                          Ten Curated Categories
                        </p>
                        <p className="font-serif text-lg text-[#242424]">
                          Explore Furniture by Space &amp; Craft
                        </p>
                      </div>
                      <Link
                        href="/shop"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E87524] hover:underline"
                      >
                        Shop All Catalogue
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          href={`/collections/${cat.slug}`}
                          className="group flex items-center justify-between rounded-lg px-2.5 py-2 transition hover:bg-[#F7F5F0]"
                        >
                          <div>
                            <span className="block text-sm font-medium text-[#242424] group-hover:text-[#E87524]">
                              {cat.name}
                            </span>
                            <span className="line-clamp-1 text-xs text-[#777777]">
                              {cat.description}
                            </span>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#A68B70] opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F7F5F0] px-4 py-3 text-xs">
                      <span className="text-[#777777]">
                        Looking for bespoke dimensions or finish?
                      </span>
                      <Link
                        href="/custom-furniture"
                        className="font-semibold text-[#E87524] hover:underline"
                      >
                        Start a Custom Furniture Request →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Collections & Planning Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCollectionsOpen((v) => !v)}
                aria-expanded={collectionsOpen}
                className={`inline-flex items-center gap-1 py-2 text-sm font-medium transition ${
                  pathname === "/packages" ||
                  pathname === "/custom-furniture" ||
                  pathname === "/finder" ||
                  pathname === "/room-calculator"
                    ? "text-[#E87524]"
                    : "text-[#242424] hover:text-[#E87524]"
                }`}
              >
                Collections
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    collectionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {collectionsOpen && (
                <div className="absolute left-0 top-full w-72 pt-2">
                  <div className="rounded-xl border border-[#E6E1D6] bg-white p-3 shadow-xl">
                    <Link
                      href="/packages"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#242424] hover:bg-[#F7F5F0]"
                    >
                      <Package className="h-4 w-4 text-[#E87524]" />
                      <div>
                        <span className="block font-medium">
                          Complete Room Packages
                        </span>
                        <span className="text-xs text-[#777777]">
                          Curated room suites
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/custom-furniture"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#242424] hover:bg-[#F7F5F0]"
                    >
                      <Compass className="h-4 w-4 text-[#E87524]" />
                      <div>
                        <span className="block font-medium">
                          Custom-Made Furniture
                        </span>
                        <span className="text-xs text-[#777777]">
                          Built to your dimensions
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/finder"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#242424] hover:bg-[#F7F5F0]"
                    >
                      <SparkleIcon />
                      <div>
                        <span className="block font-medium">
                          Guided Furniture Finder
                        </span>
                        <span className="text-xs text-[#777777]">
                          Match room, style &amp; budget
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/room-calculator"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#242424] hover:bg-[#F7F5F0]"
                    >
                      <Ruler className="h-4 w-4 text-[#E87524]" />
                      <div>
                        <span className="block font-medium">
                          Room Size Calculator
                        </span>
                        <span className="text-xs text-[#777777]">
                          Check fit &amp; clearance
                        </span>
                      </div>
                    </Link>
                    <Link
                      href="/compare"
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#242424] hover:bg-[#F7F5F0]"
                    >
                      <Scale className="h-4 w-4 text-[#E87524]" />
                      <div>
                        <span className="block font-medium">
                          Compare Products ({compareProducts.length}/3)
                        </span>
                        <span className="text-xs text-[#777777]">
                          Side-by-side specs
                        </span>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/room-inspiration"
              className={`text-sm font-medium transition ${
                pathname === "/room-inspiration"
                  ? "text-[#E87524]"
                  : "text-[#242424] hover:text-[#E87524]"
              }`}
            >
              Room Inspiration
            </Link>

            <Link
              href="/about"
              className={`text-sm font-medium transition ${
                pathname === "/about"
                  ? "text-[#E87524]"
                  : "text-[#242424] hover:text-[#E87524]"
              }`}
            >
              Our Story
            </Link>

            <Link
              href="/contact"
              className={`text-sm font-medium transition ${
                pathname === "/contact"
                  ? "text-[#E87524]"
                  : "text-[#242424] hover:text-[#E87524]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search furniture catalogue"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#242424] transition hover:bg-[#F7F5F0] hover:text-[#E87524]"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              href="/wishlist"
              aria-label="View saved wishlist"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#242424] transition hover:bg-[#F7F5F0] hover:text-[#E87524]"
            >
              <Heart className="h-5 w-5" />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E87524] px-1 text-[10px] font-semibold text-white">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <a
              href={whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", { source: "header_cta" })
              }
              className="hidden items-center gap-2 rounded-lg bg-[#E87524] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416] sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#242424] hover:bg-[#F7F5F0] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Search Furnico Catalogue"
        >
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3">
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-1 items-center gap-3"
              >
                <Search className="h-5 w-5 text-[#E87524]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sofas, beds, steel almirahs, SKU (e.g. FRN-SOF-001)..."
                  className="w-full text-sm text-[#242424] placeholder:text-[#777777] focus:outline-none sm:text-base"
                />
              </form>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1.5 text-[#777777] hover:bg-[#F7F5F0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-[#A68B70]">
                {query.trim() ? "Matching Products" : "Popular Searches"}
              </p>
              {searchResults.length === 0 ? (
                <p className="py-6 text-center text-sm text-[#777777]">
                  No catalogue items matched &ldquo;{query}&rdquo;. Try{" "}
                  <Link
                    href="/custom-furniture"
                    className="font-semibold text-[#E87524] underline"
                  >
                    Custom Furniture
                  </Link>{" "}
                  or view all items in{" "}
                  <Link
                    href="/shop"
                    className="font-semibold text-[#E87524] underline"
                  >
                    Shop All
                  </Link>
                  .
                </p>
              ) : (
                <ul className="divide-y divide-[#F2EFE8]">
                  {searchResults.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={`/products/${p.slug}`}
                        className="flex items-center justify-between gap-4 py-3 transition hover:bg-[#F7F5F0] px-2 rounded-lg"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#242424]">
                            {p.name}
                          </p>
                          <p className="text-xs text-[#777777]">
                            {p.categories?.[0]?.name} · SKU: {p.sku}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#242424]">
                          {formatPriceINR(p.price, p.price_on_request)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex justify-end border-t border-[#EFECE4] pt-3">
                <button
                  type="button"
                  onClick={handleSearchSubmit}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E87524] hover:underline"
                >
                  View all results in Shop
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex h-full w-full max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#EFECE4] pb-4">
              <div>
                <span className="font-serif text-xl font-semibold tracking-wider text-[#242424]">
                  FURNICO
                </span>
                <span className="ml-2 text-[10px] font-semibold uppercase tracking-widest text-[#A68B70]">
                  Est. 1987
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-full p-2 text-[#242424] hover:bg-[#F7F5F0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1">
              {[
                { label: "Home", href: "/" },
                { label: "Shop All Furniture", href: "/shop" },
                { label: "Complete Room Packages", href: "/packages" },
                { label: "Room Inspiration", href: "/room-inspiration" },
                { label: "Custom-Made Furniture", href: "/custom-furniture" },
                { label: "Guided Furniture Finder", href: "/finder" },
                { label: "Room Size Calculator", href: "/room-calculator" },
                { label: "Our Story (Since 1987)", href: "/about" },
                { label: "Visit Midnapore Showroom", href: "/showroom" },
                { label: "Contact & FAQ", href: "/contact" },
                { label: "FAQs", href: "/faq" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    pathname === item.href
                      ? "bg-[#F7F5F0] text-[#E87524]"
                      : "text-[#242424] hover:bg-[#F7F5F0]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 border-t border-[#EFECE4] pt-4">
              <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-widest text-[#A68B70]">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/collections/${cat.slug}`}
                    className="rounded-lg px-3 py-2 text-xs font-medium text-[#242424] hover:bg-[#F7F5F0]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6">
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "mobile_drawer" })
                }
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#E87524] px-4 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function SparkleIcon() {
  return (
    <svg
      className="h-4 w-4 text-[#E87524]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    </svg>
  );
}
