import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { getSiteSettings } from "@/lib/data/queries";
import {
  buildWhatsAppLink,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Visit Our Showroom in Midnapore | Furnico",
  description:
    "Visit Furnico furniture showroom at Kanak De Guitarist Ln, Midnapore, West Bengal 721101. Open Friday–Wednesday 9:30 AM–9:00 PM (Closed Thursdays).",
  alternates: { canonical: "/showroom" },
};

export default async function ShowroomPage() {
  const { settings } = await getSiteSettings();
  const bp = settings.business_profile;
  const directionsUrl = getGoogleMapsDirectionsUrl(
    bp.latitude,
    bp.longitude,
    bp.googleMapsUrl
  );
  const embedUrl = getGoogleMapsEmbedUrl(bp.latitude, bp.longitude);
  const whatsappHref = buildWhatsAppLink(
    bp.whatsappNumber,
    "Hello Furnico, I would like directions or assistance before visiting your Midnapore showroom."
  );

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Midnapore Showroom · Est. 1987
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Experience Furnico in Person
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5954]">
            Step into our showroom on Kanak De Guitarist Lane, Midnapore to
            compare finishes, test seating comfort, and discuss custom orders
            with our team.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#ECE7DD] bg-[#F7F5F0]/60 p-6">
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl text-[#242424]">
                  {bp.brandName} ({bp.brandNameLocal})
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#242424]">
                  <Star className="h-3.5 w-3.5 fill-[#E87524] text-[#E87524]" />
                  {bp.googleRating} ({bp.googleReviewCount})
                </span>
              </div>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                  <div>
                    <p className="font-semibold text-[#242424]">Address</p>
                    <p className="mt-0.5 text-[#5C5954]">{bp.addressLine}</p>
                    <p className="mt-0.5 text-xs text-[#777777]">
                      Plus Code: {bp.plusCode}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                  <div className="w-full">
                    <p className="font-semibold text-[#242424]">
                      Opening Hours
                    </p>
                    <dl className="mt-2 space-y-1 text-xs">
                      {bp.hours.map((h) => (
                        <div
                          key={h.day}
                          className="flex justify-between border-b border-[#E6E1D6]/70 py-1"
                        >
                          <dt className="text-[#5C5954]">{h.day}</dt>
                          <dd
                            className={`font-medium ${
                              h.closed ? "text-[#E87524]" : "text-[#242424]"
                            }`}
                          >
                            {h.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E87524]" />
                  <div>
                    <p className="font-semibold text-[#242424]">Phone</p>
                    {bp.phone ? (
                      <a
                        href={`tel:${bp.phone}`}
                        className="mt-0.5 block font-medium text-[#242424] underline decoration-[#E87524]"
                      >
                        {bp.phone}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs text-[#777777]">
                        Phone number can be configured in Admin Site Settings.
                        You may{" "}
                        <Link href="/contact" className="underline">
                          request a callback here
                        </Link>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E87524] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416]"
                >
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#242424] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#ECE7DD]">
              <Image
                src="/images/showroom-medinipur.jpg"
                alt="Inside Furnico Midnapore Showroom"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Map */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0] shadow-sm">
              <iframe
                title="Furnico Midnapore Google Map"
                src={embedUrl}
                className="h-[480px] w-full border-0 lg:h-[620px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-3 text-xs text-[#777777]">
              Location verified from Furnico&apos;s Google Business Profile (
              {bp.latitude}, {bp.longitude}).{" "}
              <a
                href={bp.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#E87524] underline"
              >
                Open in Google Maps
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
