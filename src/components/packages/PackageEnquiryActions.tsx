"use client";

import React from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import { buildWhatsAppLink, SITE_URL } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import type { RoomPackage } from "@/types/database";

export function PackageEnquiryActions({ pkg }: { pkg: RoomPackage }) {
  const { businessProfile, openCallbackModal } = useFurnico();

  const itemsText = (pkg.products || [])
    .map((p) => `${p.product.name} (${p.product.sku})`)
    .join(", ");

  const message = `Hello Furnico Medinipur, I would like to enquire about the Complete Room Package:\n• Package: ${pkg.name} (${pkg.room_type})\n• Included Pieces: ${itemsText}\n• Link: ${SITE_URL}/packages#${pkg.slug}`;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      <a
        href={buildWhatsAppLink(businessProfile.whatsappNumber, message)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackEvent("whatsapp_click", {
            product_name: pkg.name,
            category_name: pkg.room_type,
            source: "room_package",
          })
        }
        className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416]"
      >
        <MessageCircle className="h-4 w-4" />
        Enquire About Entire Package
      </a>
      <button
        type="button"
        onClick={() =>
          openCallbackModal({
            id: pkg.id,
            name: pkg.name,
            sku: pkg.slug.toUpperCase(),
          })
        }
        className="inline-flex items-center gap-2 rounded-lg border border-[#242424] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424] transition hover:bg-[#242424] hover:text-white"
      >
        <PhoneCall className="h-4 w-4" />
        Request Callback
      </button>
    </div>
  );
}
