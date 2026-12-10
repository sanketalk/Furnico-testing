"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Clock, MessageCircle, ExternalLink, Phone } from "lucide-react";
import { buildWhatsAppLink, getGoogleMapsDirectionsUrl } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import type { BusinessProfile, Category } from "@/types/database";

export function SiteFooter({
  categories,
  businessProfile,
}: {
  categories: Category[];
  businessProfile: BusinessProfile;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  const whatsappHref = buildWhatsAppLink(
    businessProfile.whatsappNumber,
    "Hello Furnico Medinipur, I have an enquiry from your website."
  );

  const directionsHref = getGoogleMapsDirectionsUrl(
    businessProfile.latitude,
    businessProfile.longitude,
    businessProfile.googleMapsUrl
  );

  return (
    <footer className="no-print border-t border-[#343434] bg-[#242424] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="font-serif text-2xl font-semibold tracking-[0.08em] text-white">
                FURNICO
              </span>
              <span className="ml-2 text-xs text-[#A68B70]">
                {businessProfile.brandNameLocal}
              </span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E87524]">
              Established 1987 · 39 Years of Trust
            </p>
            <p className="text-sm leading-relaxed text-neutral-300">
              {businessProfile.tagline} Serving homes, offices, and institutions
              across Medinipur and West Bengal with wooden, steel, modular, and
              custom-made furniture.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", { source: "footer" })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#D46416]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Enquiry
              </a>
              {businessProfile.facebookUrl && (
                <a
                  href={businessProfile.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-600 px-3.5 py-2 text-xs font-medium text-neutral-200 transition hover:border-white hover:text-white"
                >
                  Facebook
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68B70]">
              Explore Furnico
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {[
                { label: "Home", href: "/" },
                { label: "Shop All Catalogue", href: "/shop" },
                { label: "Complete Room Packages", href: "/packages" },
                { label: "Room Inspiration", href: "/room-inspiration" },
                { label: "Custom-Made Furniture", href: "/custom-furniture" },
                { label: "Guided Furniture Finder", href: "/finder" },
                { label: "Room Size Calculator", href: "/room-calculator" },
                { label: "Compare Products", href: "/compare" },
                { label: "Our Story (Since 1987)", href: "/about" },
                { label: "Visit Our Showroom", href: "/showroom" },
                { label: "Contact & FAQ", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-[#E87524]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 10 Furniture Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68B70]">
              Furniture Categories
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-neutral-300">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="transition hover:text-[#E87524]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Details (NAP) */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A68B70]">
              Midnapore Showroom
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-neutral-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87524]" />
              <div>
                <p>{businessProfile.addressLine}</p>
                <p className="mt-0.5 text-xs text-neutral-400">
                  Plus Code: {businessProfile.plusCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-neutral-300">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E87524]" />
              <div className="space-y-0.5 text-xs">
                <p>Fri – Wed: 9:30 AM – 9:00 PM</p>
                <p className="text-neutral-400">Thursday: Closed</p>
              </div>
            </div>

            {businessProfile.phone ? (
              <div className="flex items-center gap-2.5 text-sm text-neutral-300">
                <Phone className="h-4 w-4 shrink-0 text-[#E87524]" />
                <a
                  href={`tel:${businessProfile.phone}`}
                  onClick={() =>
                    trackEvent("phone_click", { source: "footer" })
                  }
                  className="hover:text-[#E87524]"
                >
                  {businessProfile.phone}
                </a>
              </div>
            ) : (
              <p className="text-xs text-neutral-400">
                Phone enquiries: Submit a callback request on any product or on
                our{" "}
                <Link href="/contact" className="underline hover:text-white">
                  Contact page
                </Link>
                .
              </p>
            )}

            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("showroom_directions_click", { source: "footer" })
              }
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E87524] hover:underline"
            >
              Get Directions on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-neutral-800 pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p>
            © {businessProfile.establishedYear}–2026 {businessProfile.brandName}
            . All rights reserved. Midnapore, West Bengal.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/faq" className="hover:text-white">
              FAQ
            </Link>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/delivery-policy" className="hover:text-white">
              Delivery Policy
            </Link>
            <Link href="/admin" className="hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
