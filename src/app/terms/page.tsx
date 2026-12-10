import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Furnico Medinipur",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
        Policies
      </p>
      <h1 className="mt-2 font-serif text-4xl text-[#242424]">
        Terms &amp; Conditions
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-[#5C5954]">
        <p>
          This website serves as the digital furniture catalogue and showroom
          enquiry platform for Furnico, Midnapore.
        </p>
        <h2 className="font-serif text-xl text-[#242424]">
          Pricing &amp; Availability
        </h2>
        <p>
          Prices, dimensions, finishes, and showroom stock availability are
          subject to confirmation with our showroom staff at the time of
          enquiry. Items marked &ldquo;Price on Request&rdquo; or
          &ldquo;Made to Order&rdquo; are quoted individually based on chosen
          dimensions, material, and upholstery.
        </p>
        <h2 className="font-serif text-xl text-[#242424]">
          Measurements &amp; Room Calculator
        </h2>
        <p>
          Tools such as the Room Size Calculator provide visual estimates for
          planning purposes. Please verify doorway, staircase, and room
          clearances prior to finalizing an order.
        </p>
      </div>
    </div>
  );
}
