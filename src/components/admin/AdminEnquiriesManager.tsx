"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { EnquiryRecord } from "@/types/database";

const STATUSES = ["all", "new", "contacted", "in_progress", "quoted", "completed", "closed"];

export function AdminEnquiriesManager({
  initialEnquiries,
}: {
  initialEnquiries: EnquiryRecord[];
}) {
  const router = useRouter();
  const [filterStatus, setFilterStatus] = useState("all");
  const [notesMap, setNotesMap] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filterStatus === "all") return initialEnquiries;
    return initialEnquiries.filter((e) => e.status === filterStatus);
  }, [initialEnquiries, filterStatus]);

  async function updateEnquiry(id: string, status: string, notes: string) {
    setSavingId(id);
    await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        kind: "product",
        id,
        status,
        internal_notes: notes,
      }),
    });
    setSavingId(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242424]">
            Customer Enquiries
          </h1>
          <p className="mt-1 text-sm text-[#777777]">
            Track callback requests, product questions, and showroom leads.
          </p>
        </div>

        <select
          aria-label="Filter enquiries by status"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2 text-xs font-semibold uppercase"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              Status: {s.replace("_", " ")}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E6E1D6] bg-white p-10 text-center text-sm text-[#777777]">
            No enquiries found in this status.
          </div>
        ) : (
          filtered.map((enq) => {
            const notes = notesMap[enq.id] ?? enq.internal_notes ?? "";
            return (
              <div
                key={enq.id}
                className="rounded-2xl border border-[#E6E1D6] bg-white p-5 space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[#242424]">
                      {enq.customer?.name || "Customer"} ·{" "}
                      <a
                        href={`tel:${enq.customer?.phone || ""}`}
                        className="text-[#E87524] underline"
                      >
                        {enq.customer?.phone}
                      </a>
                      {enq.customer?.email && (
                        <span className="ml-2 text-xs font-normal text-[#777777]">
                          {enq.customer.email}
                        </span>
                      )}
                    </p>
                    {enq.product && (
                      <p className="mt-0.5 text-xs font-medium text-[#A68B70]">
                        Product: {enq.product.name} ({enq.product.sku})
                      </p>
                    )}
                    <p className="mt-1 text-xs text-[#777777]">
                      Source: {enq.source} ·{" "}
                      {new Date(enq.created_at).toLocaleString("en-IN")}
                    </p>
                  </div>

                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiry(enq.id, e.target.value, notes)
                    }
                    className="rounded-lg border border-[#E6E1D6] bg-[#F7F5F0] px-3 py-1.5 text-xs font-semibold uppercase"
                  >
                    {STATUSES.filter((s) => s !== "all").map((s) => (
                      <option key={s} value={s}>
                        {s.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="rounded-lg bg-[#F7F5F0]/70 p-3 text-sm text-[#242424]">
                  {enq.message}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={notes}
                    onChange={(e) =>
                      setNotesMap({ ...notesMap, [enq.id]: e.target.value })
                    }
                    placeholder="Add internal showroom follow-up notes..."
                    className="flex-1 rounded-lg border border-[#E6E1D6] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    disabled={savingId === enq.id}
                    onClick={() => updateEnquiry(enq.id, enq.status, notes)}
                    className="rounded-lg bg-[#242424] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E87524]"
                  >
                    {savingId === enq.id ? "Saving..." : "Save Note"}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
