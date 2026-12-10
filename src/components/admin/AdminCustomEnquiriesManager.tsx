"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Phone } from "lucide-react";
import type { CustomEnquiryRecord } from "@/types/database";

const CUSTOM_STATUSES = [
  "new",
  "reviewing",
  "quoted",
  "in_production",
  "completed",
  "archived",
];

export function AdminCustomEnquiriesManager({
  initialItems,
}: {
  initialItems: CustomEnquiryRecord[];
}) {
  const router = useRouter();
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  async function updateRow(id: string, status: string, notes: string) {
    setSavingId(id);
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "custom",
        id,
        status,
        internal_notes: notes,
      }),
    });
    setSavingId(null);
    router.refresh();
  }

  async function downloadReferenceImage(path: string) {
    const res = await fetch(
      `/api/admin/enquiries?path=${encodeURIComponent(path)}`
    );
    const data = await res.json();
    if (data.url) {
      window.open(data.url, "_blank", "noopener,noreferrer");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl text-[#242424]">
          Custom Furniture Projects
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Review custom measurements, reference uploads, and project statuses.
        </p>
      </div>

      {initialItems.length === 0 ? (
        <div className="rounded-2xl border border-[#E6E1D6] bg-white p-10 text-center text-sm text-[#777777]">
          No custom furniture requests yet.
        </div>
      ) : (
        <div className="space-y-4">
          {initialItems.map((item) => {
            const notes = notesMap[item.id] ?? item.internal_notes ?? "";
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-[#E6E1D6] bg-white p-6 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl text-[#242424]">
                      {item.furniture_type} · {item.room_type}
                    </h2>
                    <p className="mt-1 text-sm text-[#5C5954]">
                      {item.customer?.name} ·{" "}
                      <a
                        href={`tel:${item.customer?.phone || ""}`}
                        className="inline-flex items-center gap-1 font-medium text-[#E87524] underline"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        {item.customer?.phone}
                      </a>
                    </p>
                  </div>

                  <select
                    value={item.status}
                    onChange={(e) => updateRow(item.id, e.target.value, notes)}
                    className="rounded-lg border border-[#E6E1D6] bg-[#F7F5F0] px-3 py-1.5 text-xs font-semibold uppercase"
                  >
                    {CUSTOM_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-3 rounded-xl bg-[#F7F5F0]/70 p-4 text-xs sm:grid-cols-4">
                  <div>
                    <span className="font-semibold text-[#777777]">
                      Dimensions
                    </span>
                    <p className="mt-0.5 text-[#242424]">{item.dimensions}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-[#777777]">
                      Material
                    </span>
                    <p className="mt-0.5 text-[#242424]">{item.material}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-[#777777]">Finish</span>
                    <p className="mt-0.5 text-[#242424]">{item.finish}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-[#777777]">Budget</span>
                    <p className="mt-0.5 text-[#242424]">{item.budget}</p>
                  </div>
                </div>

                <p className="text-sm text-[#242424]">{item.requirements}</p>

                <div className="flex flex-wrap items-center gap-3">
                  {item.reference_image_url && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadReferenceImage(item.reference_image_url!)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#242424] px-3.5 py-2 text-xs font-semibold text-[#242424]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Reference Image
                    </button>
                  )}

                  <input
                    value={notes}
                    onChange={(e) =>
                      setNotesMap({ ...notesMap, [item.id]: e.target.value })
                    }
                    placeholder="Internal project notes or quotation amount..."
                    className="flex-1 rounded-lg border border-[#E6E1D6] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    disabled={savingId === item.id}
                    onClick={() => updateRow(item.id, item.status, notes)}
                    className="rounded-lg bg-[#242424] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E87524]"
                  >
                    {savingId === item.id ? "Saving..." : "Save Note"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
