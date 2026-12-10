"use client";

import { Printer } from "lucide-react";

export function PrintLabelButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg bg-[#242424] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#E87524]"
    >
      <Printer className="h-4 w-4" />
      Print Showroom Tag
    </button>
  );
}
