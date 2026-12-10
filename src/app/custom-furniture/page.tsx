import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CustomFurnitureForm } from "@/components/forms/CustomFurnitureForm";
import { Ruler, Palette, Hammer, MessageSquareCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Custom-Made Furniture in Medinipur | Furnico",
  description:
    "Commission bespoke beds, wardrobes, sofas, dining tables, and modular cabinetry built to your exact room dimensions at Furnico Midnapore.",
  alternates: { canonical: "/custom-furniture" },
};

export default function CustomFurniturePage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
              Bespoke Craftsmanship · Since 1987
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-[#242424] sm:text-5xl">
              Your Space. Your Vision. Made for You.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5C5954]">
              Every home in Medinipur has its own proportions. Whether you need
              a ceiling-height wardrobe, a custom teakwood bed, or a dining
              table sized for family gatherings, share your measurements and
              inspiration below.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Ruler,
                  title: "Exact Measurements",
                  desc: "Tailored width, depth, and height for alcoves & bedrooms.",
                },
                {
                  icon: Palette,
                  title: "Choice of Finish",
                  desc: "Select solid wood polishes, laminates, and upholstery.",
                },
                {
                  icon: Hammer,
                  title: "Trusted Workshop Craft",
                  desc: "Built for durability, repairability, and everyday comfort.",
                },
                {
                  icon: MessageSquareCheck,
                  title: "Personal Consultation",
                  desc: "Reviewed directly by our Kanak De Guitarist Ln team.",
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="rounded-xl border border-[#E6E1D6] bg-white p-4"
                  >
                    <Icon className="h-5 w-5 text-[#E87524]" />
                    <h2 className="mt-2 font-serif text-base text-[#242424]">
                      {step.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#777777]">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/story-craft.jpg"
                alt="Handcrafted solid teakwood furniture joinery at Furnico"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl text-[#242424]">
                Custom Furniture Enquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-[#777777]">
                Unsure about clearance? Try our{" "}
                <Link
                  href="/room-calculator"
                  className="font-semibold text-[#E87524] underline"
                >
                  Room Size Calculator
                </Link>{" "}
                before submitting.
              </p>
            </div>
          </div>

          <CustomFurnitureForm />
        </div>
      </section>
    </div>
  );
}
