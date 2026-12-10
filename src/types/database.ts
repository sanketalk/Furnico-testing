export type AvailabilityStatus =
  | "in_stock"
  | "made_to_order"
  | "low_stock"
  | "out_of_stock";

export type ProductStatus = "draft" | "published" | "archived";

export interface ProductDimensions {
  width_cm?: number;
  depth_cm?: number;
  height_cm?: number;
  unit?: string;
  notes?: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text: string;
  is_primary: boolean;
  display_order: number;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  variant_type: string;
  variant_value: string;
  price_delta?: number | null;
  sku_suffix?: string | null;
}

export interface CategoryFAQ {
  q: string;
  a: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  faqs?: CategoryFAQ[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  short_description: string;
  price: number | null;
  compare_at_price: number | null;
  price_on_request: boolean;
  material: string;
  finish: string;
  dimensions: ProductDimensions;
  specs: Record<string, string>;
  availability_status: AvailabilityStatus;
  warranty_information?: string | null;
  delivery_details?: string | null;
  featured: boolean;
  new_arrival: boolean;
  bestseller: boolean;
  popularity_score: number;
  status: ProductStatus;
  seo_title?: string | null;
  seo_description?: string | null;
  created_at: string;
  updated_at: string;
  images?: ProductImage[];
  variants?: ProductVariant[];
  categories?: Category[];
}

export interface Review {
  id: string;
  author_name: string;
  author_badge: string;
  rating: number;
  review_text: string;
  source: string;
  review_date_label: string;
  is_published: boolean;
  display_order: number;
}

export interface RoomInspiration {
  id: string;
  title: string;
  slug: string;
  room_category: string;
  description: string;
  image_url: string;
  linked_product_ids: string[];
  linked_products?: Product[];
  is_published: boolean;
  display_order: number;
}

export interface RoomPackage {
  id: string;
  name: string;
  slug: string;
  room_type: string;
  description: string;
  image_url: string;
  package_price: number | null;
  price_on_request: boolean;
  is_published: boolean;
  display_order: number;
  products?: Array<{
    product: Product;
    quantity: number;
  }>;
}

export interface BusinessHour {
  day: string;
  hours: string;
  closed: boolean;
}

export interface BusinessProfile {
  brandName: string;
  brandNameLocal: string;
  establishedYear: number;
  experienceYears: number;
  tagline: string;
  coreMessage: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  plusCode: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  googleRating: number;
  googleReviewCount: number;
  hours: BusinessHour[];
  ownerNote: string;
}

export interface HeroContent {
  badge: string;
  headline: string;
  supportingText: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  imageUrl: string;
}

export interface BrandMilestone {
  year: string;
  title: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface BrandStoryContent {
  homeHeadline: string;
  aboutHeadline: string;
  summary: string;
  imageUrl: string;
  milestones: BrandMilestone[];
}

export interface FAQItem {
  topic: string;
  question: string;
  answer: string;
}

export interface SEODefaults {
  siteTitle: string;
  siteDescription: string;
  gscVerification: string;
  ga4MeasurementId: string;
}

export interface SiteSettingsBundle {
  business_profile: BusinessProfile;
  hero_content: HeroContent;
  brand_story: BrandStoryContent;
  faqs: FAQItem[];
  seo_defaults: SEODefaults;
}

export interface EnquiryRecord {
  id: string;
  customer_id: string;
  customer?: {
    id: string;
    name: string;
    phone: string;
    email?: string | null;
    city?: string | null;
  };
  product_id?: string | null;
  product?: {
    id: string;
    name: string;
    sku: string;
    slug: string;
  } | null;
  message: string;
  source: string;
  status: string;
  internal_notes: string;
  created_at: string;
}

export interface CustomEnquiryRecord {
  id: string;
  customer_id: string;
  customer?: {
    id: string;
    name: string;
    phone: string;
    email?: string | null;
  };
  furniture_type: string;
  room_type: string;
  dimensions: string;
  material: string;
  finish: string;
  budget: string;
  reference_image_url?: string | null;
  requirements: string;
  status: string;
  internal_notes: string;
  created_at: string;
}
