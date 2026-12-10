import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { FurnicoProvider } from "@/components/providers/FurnicoProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileWhatsAppBar } from "@/components/layout/MobileWhatsAppBar";
import {
  getCategories,
  getPublishedProducts,
  getSiteSettings,
} from "@/lib/data/queries";
import { SITE_URL } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getSiteSettings();
  const { seo_defaults, business_profile } = settings;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: seo_defaults.siteTitle,
      template: "%s | Furnico Medinipur",
    },
    description: seo_defaults.siteDescription,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: SITE_URL,
      siteName: business_profile.brandName,
      title: seo_defaults.siteTitle,
      description: seo_defaults.siteDescription,
      images: [
        {
          url: "/images/hero-living.jpg",
          width: 1200,
          height: 675,
          alt: "Furnico Furniture Showroom in Midnapore since 1987",
        },
      ],
    },
    verification: seo_defaults.gscVerification
      ? { google: seo_defaults.gscVerification }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [{ settings }, categories, { products }] = await Promise.all([
    getSiteSettings(),
    getCategories(),
    getPublishedProducts(),
  ]);

  const { business_profile, seo_defaults } = settings;
  const ga4Id = seo_defaults.ga4MeasurementId || process.env.NEXT_PUBLIC_GA4_ID;

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: business_profile.brandName,
    alternateName: business_profile.brandNameLocal,
    description: business_profile.tagline,
    url: SITE_URL,
    image: `${SITE_URL}/images/showroom-medinipur.jpg`,
    foundingDate: String(business_profile.establishedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kanak De Guitarist Ln",
      addressLocality: "Midnapore",
      addressRegion: "West Bengal",
      postalCode: "721101",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business_profile.latitude,
      longitude: business_profile.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Friday",
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
        ],
        opens: "09:30",
        closes: "21:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business_profile.googleRating,
      reviewCount: business_profile.googleReviewCount,
    },
    sameAs: [business_profile.facebookUrl, business_profile.googleMapsUrl].filter(
      Boolean
    ),
    ...(business_profile.phone ? { telephone: business_profile.phone } : {}),
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#242424] pb-16 md:pb-0">
        {ga4Id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${ga4Id}');`}
            </Script>
          </>
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />

        <FurnicoProvider businessProfile={business_profile}>
          <Suspense fallback={<div className="h-20 border-b border-[#EFECE4] bg-white" />}>
            <SiteHeader
              categories={categories}
              products={products}
              businessProfile={business_profile}
            />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Suspense fallback={null}>
            <SiteFooter
              categories={categories}
              businessProfile={business_profile}
            />
          </Suspense>
          <Suspense fallback={null}>
            <MobileWhatsAppBar businessProfile={business_profile} />
          </Suspense>
        </FurnicoProvider>
      </body>
    </html>
  );
}
