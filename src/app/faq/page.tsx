import type { Metadata } from "next";
import Link from "next/link";
import { getSiteSettings } from "@/lib/data/queries";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Furnico Medinipur",
  description:
    "Answers to common questions about Furnico showroom location, product enquiries, custom furniture, delivery, installation, warranty, and payments.",
  alternates: { canonical: "/faq" },
};

export default async function FAQPage() {
  const { settings } = await getSiteSettings();
  const faqs = settings.faqs;

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Buyer Guide
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base text-[#5C5954]">
            Everything you need to know about shopping, ordering custom
            furniture, and visiting Furnico in Midnapore.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl space-y-4 px-4 sm:px-6 lg:px-8">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group rounded-2xl border border-[#ECE7DD] bg-white p-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#A68B70]">
                    {faq.topic}
                  </span>
                  <h2 className="mt-1 font-serif text-xl text-[#242424]">
                    {faq.question}
                  </h2>
                </div>
                <span className="text-xl text-[#E87524] transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 border-t border-[#F2EFE8] pt-4 text-sm leading-relaxed text-[#5C5954]">
                {faq.answer}
              </p>
            </details>
          ))}

          <div className="mt-10 rounded-2xl bg-[#F7F5F0] p-8 text-center">
            <h3 className="font-serif text-2xl text-[#242424]">
              Still have a question?
            </h3>
            <p className="mt-2 text-sm text-[#5C5954]">
              Reach out to our showroom team directly and we will be glad to
              assist.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-lg bg-[#E87524] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Contact Showroom
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
