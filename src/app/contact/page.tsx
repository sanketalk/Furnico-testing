import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteSettings } from "@/lib/data/queries";
import {
  buildWhatsAppLink,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
} from "@/lib/constants";
import { ContactEnquiryForm } from "@/components/forms/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Furnico | Midnapore Furniture Showroom",
  description:
    "Contact Furnico at Kanak De Guitarist Ln, Midnapore, West Bengal 721101. Open Fri–Wed 9:30 AM–9:00 PM.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const { settings } = await getSiteSettings();
  const bp = settings.business_profile;
  const whatsappHref = buildWhatsAppLink(
    bp.whatsappNumber,
    "Hello Furnico Medinipur, I have an enquiry."
  );

  return (
    <div className="bg-white">
      <section className="border-b border-[#EFECE4] bg-[#F7F5F0] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
            Personal Assistance
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#242424] sm:text-5xl">
            Contact Furnico
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5C5954]">
            Have a question about a piece, room sizing, or visiting our
            showroom? Send us a message or connect via WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#ECE7DD] bg-[#F7F5F0]/60 p-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-[#E87524]" />
                <div>
                  <p className="text-sm font-semibold text-[#242424]">
                    Showroom Address
                  </p>
                  <p className="text-sm text-[#5C5954]">{bp.addressLine}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-[#E87524]" />
                <div>
                  <p className="text-sm font-semibold text-[#242424]">
                    Business Hours
                  </p>
                  <p className="text-sm text-[#5C5954]">
                    Fri – Wed: 9:30 AM – 9:00 PM
                  </p>
                  <p className="text-xs text-[#777777]">Thursday: Closed</p>
                </div>
              </div>

              {bp.phone && (
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-[#E87524]" />
                  <div>
                    <p className="text-sm font-semibold text-[#242424]">
                      Phone
                    </p>
                    <a
                      href={`tel:${bp.phone}`}
                      className="text-sm text-[#5C5954] underline"
                    >
                      {bp.phone}
                    </a>
                  </div>
                </div>
              )}

              {bp.email && (
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-[#E87524]" />
                  <div>
                    <p className="text-sm font-semibold text-[#242424]">
                      Email
                    </p>
                    <a
                      href={`mailto:${bp.email}`}
                      className="text-sm text-[#5C5954] underline"
                    >
                      {bp.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={getGoogleMapsDirectionsUrl(
                    bp.latitude,
                    bp.longitude,
                    bp.googleMapsUrl
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#242424] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#242424]"
                >
                  Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E6E1D6]">
              <iframe
                title="Furnico Location Map"
                src={getGoogleMapsEmbedUrl(bp.latitude, bp.longitude)}
                className="h-64 w-full border-0"
                loading="lazy"
              />
            </div>

            <p className="text-xs text-[#777777]">
              Looking for answers on delivery, installation, or warranty?{" "}
              <Link href="/faq" className="font-semibold text-[#E87524] underline">
                Read our FAQs →
              </Link>
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="mb-4 font-serif text-2xl text-[#242424]">
              Send an Enquiry
            </h2>
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
