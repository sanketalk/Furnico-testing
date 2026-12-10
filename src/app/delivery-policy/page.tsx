import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delivery Policy | Furnico Medinipur",
  alternates: { canonical: "/delivery-policy" },
};

export default function DeliveryPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
        Policies
      </p>
      <h1 className="mt-2 font-serif text-4xl text-[#242424]">
        Delivery &amp; Installation Policy
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#5C5954]">
        <p>
          Furnico coordinates local furniture delivery and installation for
          customers in Midnapore and surrounding areas based on product size,
          order type, and floor access. [Editable policy details via showroom]
        </p>
        <h2 className="font-serif text-xl text-[#242424]">
          Confirmation Before Dispatch
        </h2>
        <p>
          Every delivery schedule, transport arrangement, and assembly
          requirement is confirmed directly with you during your showroom or
          WhatsApp consultation before dispatch.
        </p>
      </div>
    </div>
  );
}
