"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { trackEvent } from "@/lib/analytics";
import { buildWhatsAppLink } from "@/lib/constants";
import type { BusinessProfile, Product } from "@/types/database";
import { X, PhoneCall, MessageCircle, Scale, ArrowRight } from "lucide-react";
import Link from "next/link";

interface FurnicoContextValue {
  businessProfile: BusinessProfile;
  wishlistIds: string[];
  toggleWishlist: (product: Pick<Product, "id" | "name" | "sku" | "categories">) => void;
  isWishlisted: (productId: string) => boolean;
  compareProducts: Product[];
  toggleCompare: (product: Product) => { added: boolean; reason?: string };
  removeCompare: (productId: string) => void;
  clearCompare: () => void;
  isCompared: (productId: string) => boolean;
  recentlyViewedIds: string[];
  recordProductView: (productId: string) => void;
  openCallbackModal: (product?: { id: string; name: string; sku: string }) => void;
}

const FurnicoContext = createContext<FurnicoContextValue | null>(null);

const WISHLIST_KEY = "furnico_wishlist_v1";
const COMPARE_KEY = "furnico_compare_v1";
const RECENT_KEY = "furnico_recent_v1";

export function FurnicoProvider({
  children,
  businessProfile,
}: {
  children: React.ReactNode;
  businessProfile: BusinessProfile;
}) {
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [compareProducts, setCompareProducts] = useState<Product[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);
  const [callbackTarget, setCallbackTarget] = useState<{
    open: boolean;
    product?: { id: string; name: string; sku: string };
  }>({ open: false });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedWishlist = localStorage.getItem(WISHLIST_KEY);
        if (savedWishlist) setWishlistIds(JSON.parse(savedWishlist));

        const savedCompare = localStorage.getItem(COMPARE_KEY);
        if (savedCompare) setCompareProducts(JSON.parse(savedCompare));

        const savedRecent = localStorage.getItem(RECENT_KEY);
        if (savedRecent) setRecentlyViewedIds(JSON.parse(savedRecent));
      } catch {
        // Ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleWishlist = useCallback(
    (product: Pick<Product, "id" | "name" | "sku" | "categories">) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        const next = exists
          ? prev.filter((id) => id !== product.id)
          : [product.id, ...prev];
        try {
          localStorage.setItem(WISHLIST_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        if (!exists) {
          trackEvent("add_to_wishlist", {
            product_id: product.id,
            product_sku: product.sku,
            product_name: product.name,
            category_name: product.categories?.[0]?.name,
          });
        }
        return next;
      });
    },
    []
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleCompare = useCallback(
    (product: Product): { added: boolean; reason?: string } => {
      let result: { added: boolean; reason?: string } = { added: false };
      setCompareProducts((prev) => {
        const exists = prev.some((p) => p.id === product.id);
        if (exists) {
          const next = prev.filter((p) => p.id !== product.id);
          try {
            localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
          } catch {}
          result = { added: false };
          return next;
        }
        if (prev.length >= 3) {
          setCompareNotice("You can compare up to 3 furniture pieces at a time.");
          setTimeout(() => setCompareNotice(null), 3500);
          result = { added: false, reason: "limit" };
          return prev;
        }
        const next = [...prev, product];
        try {
          localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
        } catch {}
        result = { added: true };
        return next;
      });
      return result;
    },
    []
  );

  const removeCompare = useCallback((productId: string) => {
    setCompareProducts((prev) => {
      const next = prev.filter((p) => p.id !== productId);
      try {
        localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareProducts([]);
    try {
      localStorage.removeItem(COMPARE_KEY);
    } catch {}
  }, []);

  const isCompared = useCallback(
    (productId: string) => compareProducts.some((p) => p.id === productId),
    [compareProducts]
  );

  const recordProductView = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(
        0,
        8
      );
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const openCallbackModal = useCallback(
    (product?: { id: string; name: string; sku: string }) => {
      setCallbackTarget({ open: true, product });
    },
    []
  );

  return (
    <FurnicoContext.Provider
      value={{
        businessProfile,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        compareProducts,
        toggleCompare,
        removeCompare,
        clearCompare,
        isCompared,
        recentlyViewedIds,
        recordProductView,
        openCallbackModal,
      }}
    >
      {children}

      {/* Compare limit toast */}
      {compareNotice && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-50 rounded-lg bg-[#242424] px-4 py-3 text-sm text-white shadow-lg"
        >
          {compareNotice}
        </div>
      )}

      {/* Floating Comparison Bar */}
      {compareProducts.length > 0 && (
        <div className="no-print fixed bottom-16 left-1/2 z-40 w-[94%] max-w-2xl -translate-x-1/2 rounded-xl border border-[#E6E1D6] bg-white/95 px-4 py-3 shadow-xl backdrop-blur md:bottom-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-medium text-[#242424]">
              <Scale className="h-4 w-4 text-[#E87524]" />
              <span>
                Compare ({compareProducts.length}/3):{" "}
                <span className="font-normal text-[#777777]">
                  {compareProducts.map((p) => p.name).join(" · ")}
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clearCompare}
                className="text-xs font-medium text-[#777777] hover:text-[#242424]"
              >
                Clear
              </button>
              <Link
                href="/compare"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#242424] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#E87524]"
              >
                Compare Now
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Quick Callback Request Modal */}
      {callbackTarget.open && (
        <CallbackRequestModal
          businessProfile={businessProfile}
          product={callbackTarget.product}
          onClose={() => setCallbackTarget({ open: false })}
        />
      )}
    </FurnicoContext.Provider>
  );
}

function CallbackRequestModal({
  businessProfile,
  product,
  onClose,
}: {
  businessProfile: BusinessProfile;
  product?: { id: string; name: string; sku: string };
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    product
      ? `Please call me back regarding ${product.name} (SKU: ${product.sku}).`
      : "Please call me back regarding furniture options at the Midnapore showroom."
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          message,
          productId: product?.id || null,
          source: "callback_request",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit your callback request.");
      } else {
        trackEvent("submit_product_enquiry", {
          product_id: product?.id,
          product_sku: product?.sku,
          product_name: product?.name,
          source: "callback_request",
        });
        setSubmitted(true);
      }
    } catch {
      setError("Network error while sending request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="callback-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close callback request dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#777777] hover:bg-[#F7F5F0] hover:text-[#242424]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E87524]">
          <PhoneCall className="h-4 w-4" />
          <span>Showroom Callback</span>
        </div>

        <h3
          id="callback-modal-title"
          className="font-serif text-2xl text-[#242424]"
        >
          Request a Personal Call
        </h3>

        {businessProfile.phone ? (
          <p className="mt-1.5 text-sm text-[#777777]">
            Call us directly at{" "}
            <a
              href={`tel:${businessProfile.phone}`}
              onClick={() => trackEvent("phone_click", { source: "modal" })}
              className="font-semibold text-[#242424] underline decoration-[#E87524]"
            >
              {businessProfile.phone}
            </a>{" "}
            or leave your number below for a prompt callback.
          </p>
        ) : (
          <p className="mt-1.5 text-sm text-[#777777]">
            Leave your phone number below and our Midnapore showroom team will
            reach out with availability and pricing details.
          </p>
        )}

        {submitted ? (
          <div className="mt-5 rounded-xl bg-[#F7F5F0] p-5 text-center">
            <p className="font-serif text-xl text-[#242424]">
              Callback Request Received
            </p>
            <p className="mt-2 text-sm text-[#777777]">
              Thank you, {name}. Our showroom team will contact you shortly
              during business hours (Fri–Wed, 9:30 AM – 9:00 PM).
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={buildWhatsAppLink(businessProfile.whatsappNumber, message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    product_id: product?.id,
                    product_sku: product?.sku,
                    source: "callback_modal",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E87524] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#D46416]"
              >
                <MessageCircle className="h-4 w-4" />
                Follow Up on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-[#777777] hover:text-[#242424]"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="cb-name"
                className="block text-xs font-medium uppercase tracking-wider text-[#777777]"
              >
                Full Name *
              </label>
              <input
                id="cb-name"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cb-phone"
                className="block text-xs font-medium uppercase tracking-wider text-[#777777]"
              >
                Phone / WhatsApp Number *
              </label>
              <input
                id="cb-phone"
                type="tel"
                required
                minLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXXXXXXX"
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cb-msg"
                className="block text-xs font-medium uppercase tracking-wider text-[#777777]"
              >
                Note
              </label>
              <textarea
                id="cb-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-600">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#E87524] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#D46416] disabled:opacity-60"
            >
              {submitting ? "Sending Request..." : "Request Showroom Callback"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function useFurnico() {
  const ctx = useContext(FurnicoContext);
  if (!ctx) {
    throw new Error("useFurnico must be used inside FurnicoProvider");
  }
  return ctx;
}
