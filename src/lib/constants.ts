import type { BusinessProfile, SiteSettingsBundle } from "@/types/database";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://furnico.in";

export const DEFAULT_BUSINESS_PROFILE: BusinessProfile = {
  brandName: "Furnico",
  brandNameLocal: "ফার্নিকো",
  establishedYear: 1987,
  experienceYears: 39,
  tagline:
    "Discover furniture that brings comfort, character and timeless beauty to every home.",
  coreMessage: "39 Years of Trust. A Lifetime of Comfort.",
  addressLine: "Kanak De Guitarist Ln, Midnapore, West Bengal 721101",
  city: "Midnapore (Medinipur)",
  state: "West Bengal",
  postalCode: "721101",
  country: "India",
  plusCode: "C89H+C2 Midnapore, West Bengal",
  latitude: 22.4186039,
  longitude: 87.3275683,
  googleMapsUrl:
    "https://www.google.co.in/maps/place/Furnico/@22.4218027,86.6943652,9z/data=!4m10!1m2!2m1!1sfurnico!3m6!1s0x3a1d5b30988adbdd:0x4e1e2f47249476e2!8m2!3d22.4186039!4d87.3275683!15sCgdmdXJuaWNvWgkiB2Z1cm5pY2-SAQ9mdXJuaXR1cmVfc3RvcmXgAQA!16s%2Fg%2F11dymkyvbm?entry=ttu",
  facebookUrl: "https://www.facebook.com/furnicoindia",
  instagramUrl: "",
  phone: process.env.NEXT_PUBLIC_FURNICO_PHONE || "",
  whatsappNumber: process.env.NEXT_PUBLIC_FURNICO_WHATSAPP || "",
  email: process.env.NEXT_PUBLIC_FURNICO_EMAIL || "",
  googleRating: 4.3,
  googleReviewCount: 34,
  hours: [
    { day: "Monday", hours: "9:30 AM – 9:00 PM", closed: false },
    { day: "Tuesday", hours: "9:30 AM – 9:00 PM", closed: false },
    { day: "Wednesday", hours: "9:30 AM – 9:00 PM", closed: false },
    { day: "Thursday", hours: "Closed", closed: true },
    { day: "Friday", hours: "9:30 AM – 9:00 PM", closed: false },
    { day: "Saturday", hours: "9:30 AM – 9:00 PM", closed: false },
    { day: "Sunday", hours: "9:30 AM – 9:00 PM", closed: false },
  ],
  ownerNote:
    "Trust Furnico for quality furniture that respects tradition and style.",
};

export const DEFAULT_SITE_SETTINGS: SiteSettingsBundle = {
  business_profile: DEFAULT_BUSINESS_PROFILE,
  hero_content: {
    badge: "ESTABLISHED 1987",
    headline: "A Legacy of Comfort. A Future of Beautiful Living.",
    supportingText:
      "Discover furniture that brings comfort, character and timeless beauty to every home.",
    primaryCtaText: "EXPLORE COLLECTION",
    primaryCtaHref: "/shop",
    secondaryCtaText: "VISIT OUR SHOWROOM",
    secondaryCtaHref: "/showroom",
    imageUrl: "/images/hero-living.jpg",
  },
  brand_story: {
    homeHeadline: "39 Years. Countless Homes. One Legacy.",
    aboutHeadline: "Built on Trust. Growing with Generations.",
    summary:
      "Since opening in Medinipur in 1987, Furnico has been a neighbourhood landmark for thoughtfully built wooden, steel, modular, and custom-made furniture — combining enduring craftsmanship with honest value for homes and workplaces.",
    imageUrl: "/images/story-craft.jpg",
    milestones: [
      {
        year: "1987",
        title: "Founded in Medinipur",
        description:
          "Furnico began its journey in Midnapore with a commitment to dependable furniture and personal customer care.",
        isPlaceholder: false,
      },
      {
        year: "1990s–2000s",
        title: "Expanding Wooden & Steel Craft",
        description:
          "Grew into residential wooden collections, durable steel almirahs, and commercial office furnishings tailored to local homes and institutions. [Editable milestone placeholder]",
        isPlaceholder: true,
      },
      {
        year: "2010s",
        title: "Modern & Modular Living",
        description:
          "Introduced contemporary modular wardrobes, ergonomic office seating, and custom-made room solutions alongside classic teakwood designs. [Editable milestone placeholder]",
        isPlaceholder: true,
      },
      {
        year: "2026",
        title: "39 Years of Trust",
        description:
          "Serving generations of families and businesses from our showroom on Kanak De Guitarist Lane, Midnapore.",
        isPlaceholder: false,
      },
    ],
  },
  faqs: [
    {
      topic: "Product Enquiries",
      question:
        "How can I check current pricing and showroom availability for a piece?",
      answer:
        "Every product page includes an Enquire on WhatsApp button and a Callback Request form that automatically references the exact product name and SKU. You can also visit our Midnapore showroom in person.",
    },
    {
      topic: "Showroom Location",
      question:
        "Where is the Furnico showroom located and what are the opening hours?",
      answer:
        "Our showroom is located at Kanak De Guitarist Ln, Midnapore, West Bengal 721101. We are open Friday through Wednesday from 9:30 AM to 9:00 PM, and closed on Thursdays.",
    },
    {
      topic: "Custom Furniture",
      question:
        "Can I order custom-made furniture matched to my room dimensions?",
      answer:
        "Yes. Through our Custom Furniture service, you can submit your room type, approximate dimensions, preferred wood or finish, and a reference image. Our showroom team will follow up with feasibility and pricing.",
    },
    {
      topic: "Delivery",
      question: "Do you arrange delivery across Medinipur and nearby areas?",
      answer:
        "Delivery timelines and charges depend on the furniture category, size, and destination. Exact delivery details are confirmed at the time of showroom or WhatsApp enquiry. [Editable policy detail]",
    },
    {
      topic: "Installation",
      question:
        "Is assembly or installation provided for wardrobes, beds, and modular units?",
      answer:
        "Assembly and installation arrangements are confirmed alongside your order based on item type and delivery location. [Editable policy detail]",
    },
    {
      topic: "Warranty",
      question: "Which products carry a manufacturer or showroom warranty?",
      answer:
        "Warranty coverage varies by collection, material, and brand line. Where applicable, specific warranty information is displayed on the product page or provided in writing at purchase. [Editable policy detail]",
    },
    {
      topic: "Payments",
      question: "Do you accept online checkout on this website?",
      answer:
        "Our website serves as a digital catalogue and enquiry platform so our team can personally confirm dimensions, finishes, availability, and final pricing before any payment is made at the showroom or through verified store channels.",
    },
    {
      topic: "Returns",
      question: "What should I know about exchanges or order modifications?",
      answer:
        "Please inspect specifications, dimensions, and finishes carefully with our showroom team prior to dispatch. Custom-made orders are built to your dimensions and are discussed individually prior to confirmation. [Editable policy detail]",
    },
  ],
  seo_defaults: {
    siteTitle:
      "Furnico | Premium Furniture Showroom in Medinipur Since 1987",
    siteDescription:
      "Discover sofas, beds, wardrobes, dining tables, office & steel furniture, mattresses, modular & custom-made furniture at Furnico, Kanak De Guitarist Ln, Midnapore.",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_ID || "",
  },
};

export interface CategoryFilterField {
  key: string;
  label: string;
}

export const CATEGORY_FILTER_CONFIG: Record<string, CategoryFilterField[]> = {
  sofas: [
    { key: "seating_capacity", label: "Seating Capacity" },
    { key: "material", label: "Material" },
    { key: "colour", label: "Colour" },
    { key: "shape", label: "Shape" },
  ],
  beds: [
    { key: "size", label: "Size" },
    { key: "storage", label: "Storage" },
    { key: "material", label: "Material" },
  ],
  wardrobes: [
    { key: "doors", label: "Number of Doors" },
    { key: "material", label: "Material" },
    { key: "dimensions_label", label: "Dimensions" },
  ],
  "dining-tables": [
    { key: "seating_capacity", label: "Seating Capacity" },
    { key: "shape", label: "Shape" },
    { key: "material", label: "Material" },
  ],
  "office-furniture": [
    { key: "furniture_type", label: "Furniture Type" },
    { key: "dimensions_label", label: "Dimensions" },
  ],
  "steel-furniture": [
    { key: "storage_type", label: "Storage Type" },
    { key: "dimensions_label", label: "Dimensions" },
  ],
  "modular-furniture": [
    { key: "room", label: "Room" },
    { key: "configuration", label: "Configuration" },
    { key: "finish", label: "Finish" },
  ],
  mattresses: [
    { key: "size", label: "Size" },
    { key: "type", label: "Type" },
    { key: "firmness", label: "Firmness" },
  ],
  "home-decor": [
    { key: "product_type", label: "Product Type" },
    { key: "colour", label: "Colour" },
    { key: "style", label: "Style" },
  ],
  "custom-furniture": [
    { key: "furniture_type", label: "Furniture Type" },
    { key: "room", label: "Room" },
    { key: "material", label: "Material" },
  ],
};

export function formatPriceINR(
  price: number | null | undefined,
  priceOnRequest?: boolean
): string {
  if (priceOnRequest || price === null || price === undefined) {
    return "Price on Request";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatAvailability(status: string): {
  label: string;
  tone: "green" | "amber" | "stone" | "red";
} {
  switch (status) {
    case "in_stock":
      return { label: "In Showroom / Ready Stock", tone: "green" };
    case "made_to_order":
      return { label: "Made to Order", tone: "amber" };
    case "low_stock":
      return { label: "Limited Showroom Stock", tone: "amber" };
    case "out_of_stock":
      return { label: "Currently Out of Stock", tone: "red" };
    default:
      return { label: "Enquire for Availability", tone: "stone" };
  }
}

export function buildWhatsAppLink(
  whatsappNumber: string | undefined | null,
  message: string
): string {
  const digits = (whatsappNumber || "").replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  // Safe share-intent fallback when showroom WhatsApp number has not yet been configured in Site Settings
  return `https://wa.me/?text=${encoded}`;
}

export function buildProductWhatsAppMessage(params: {
  productName: string;
  sku: string;
  productUrl: string;
}): string {
  return `Hello Furnico Medinipur, I would like to enquire about:\n• Product: ${params.productName}\n• SKU: ${params.sku}\n• Link: ${params.productUrl}\nCould you please share current availability and showroom details?`;
}

export function getGoogleMapsEmbedUrl(lat: number, lng: number): string {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`;
}

export function getGoogleMapsDirectionsUrl(
  lat: number,
  lng: number,
  fallbackUrl?: string
): string {
  if (lat && lng) {
    return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  }
  return fallbackUrl || DEFAULT_BUSINESS_PROFILE.googleMapsUrl;
}
