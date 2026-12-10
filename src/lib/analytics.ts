"use client";

export type AnalyticsEventName =
  | "view_homepage"
  | "view_category"
  | "view_product"
  | "search_products"
  | "filter_products"
  | "whatsapp_click"
  | "phone_click"
  | "submit_product_enquiry"
  | "submit_custom_enquiry"
  | "add_to_wishlist"
  | "product_share"
  | "showroom_directions_click";

export interface AnalyticsParams {
  product_id?: string;
  product_sku?: string;
  product_name?: string;
  category_name?: string;
  search_term?: string;
  filter_summary?: string;
  source?: string;
  share_method?: string;
  furniture_type?: string;
  room_type?: string;
}

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrEvent: string | Date,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Tracks Furnico conversion & discovery events via Google Analytics 4.
 * Never transmits personal contact information (PII).
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsParams = {}
): void {
  if (typeof window === "undefined") return;

  const cleanParams: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") {
      cleanParams[k] = v;
    }
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...cleanParams });
  }
}
