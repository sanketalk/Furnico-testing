"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, MapPin } from "lucide-react";
import Link from "next/link";
import { buildWhatsAppLink } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import type { BusinessProfile } from "@/types/database";

export function MobileWhatsAppBar({
  businessProfile,
}: {
  businessProfile: BusinessProfile;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  const whatsappHref = buildWhatsAppLink(
    businessProfile.whatsappNumber,
    "Hello Furnico Medinipur, I would like assistance choosing furniture."
  );

  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#E6E1D6] bg-white/95 px-3 py-2 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <Link
          href="/showroom"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#242424] px-3 py-2.5 text-xs font-semibold text-[#242424]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#E87524]" />
          Visit Showroom
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", { source: "mobile_sticky_bar" })
          }
          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#E87524] px-3 py-2.5 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp Enquiry
        </a>
      </div>
    </div>
  );
}
