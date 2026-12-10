import type { Metadata } from "next";
import { getRoomInspirations } from "@/lib/data/queries";
import { InspirationGallery } from "@/components/inspiration/InspirationGallery";

export const metadata: Metadata = {
  title: "Room Inspiration Gallery | Furnico Medinipur",
  description:
    "Explore curated living rooms, bedrooms, dining spaces, offices, small-space layouts, modern and traditional interiors styled with Furnico furniture.",
  alternates: { canonical: "/room-inspiration" },
};

export default async function RoomInspirationPage() {
  const inspirations = await getRoomInspirations();

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Editorial Lookbook
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Room Inspiration
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5954]">
            See how Furnico sofas, beds, wardrobes, dining tables, and modular
            units come together across modern, compact, and heritage interiors.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InspirationGallery items={inspirations} />
        </div>
      </section>
    </div>
  );
}
