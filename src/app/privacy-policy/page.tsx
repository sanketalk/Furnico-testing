import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Furnico Medinipur",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
        Policies
      </p>
      <h1 className="mt-2 font-serif text-4xl text-[#242424]">
        Privacy Policy
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#5C5954]">
        <p>
          Furnico (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;), located
          at Kanak De Guitarist Ln, Midnapore, West Bengal 721101, respects your
          privacy.
        </p>
        <h2 className="font-serif text-xl text-[#242424]">
          Information We Collect
        </h2>
        <p>
          When you submit a product callback request, contact enquiry, or
          custom furniture form, we collect your name, phone number, optional
          email address, and enquiry notes solely so our showroom team can
          respond to your request.
        </p>
        <h2 className="font-serif text-xl text-[#242424]">
          Analytics &amp; Local Preferences
        </h2>
        <p>
          Saved wishlist items, recently viewed products, and product
          comparison selections are stored locally in your browser. Where
          Google Analytics 4 is enabled, only aggregate browsing and conversion
          events (such as category views and product enquiries) are tracked —
          personal contact details are never sent to analytics.
        </p>
      </div>
    </div>
  );
}
