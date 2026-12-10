"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Info, Ruler } from "lucide-react";
import type { Product } from "@/types/database";

const CM_PER_FOOT = 30.48;

export function RoomCalculatorClient({
  allProducts,
}: {
  allProducts: Product[];
}) {
  const searchParams = useSearchParams();

  const initialW = Number(searchParams.get("w")) || 212;
  const initialD = Number(searchParams.get("d")) || 88;
  const initialName = searchParams.get("name") || "Selected Furniture Piece";

  // Room dimensions in feet (more natural in Indian homes)
  const [roomLengthFt, setRoomLengthFt] = useState(14);
  const [roomWidthFt, setRoomWidthFt] = useState(12);

  // Furniture dimensions in cm
  const [furnWidthCm, setFurnWidthCm] = useState(initialW);
  const [furnDepthCm, setFurnDepthCm] = useState(initialD);
  const [furnLabel, setFurnLabel] = useState(initialName);

  const productsWithDims = useMemo(
    () =>
      allProducts.filter(
        (p) => p.dimensions?.width_cm && p.dimensions?.depth_cm
      ),
    [allProducts]
  );

  const calc = useMemo(() => {
    const roomLenCm = Math.max(60, roomLengthFt * CM_PER_FOOT);
    const roomWidCm = Math.max(60, roomWidthFt * CM_PER_FOOT);

    const remainingWidthCm = roomLenCm - furnWidthCm;
    const remainingDepthCm = roomWidCm - furnDepthCm;

    const fitsFootprint = furnWidthCm <= roomLenCm && furnDepthCm <= roomWidCm;
    const recommendedClearanceCm = 60; // ~2 ft walkway estimate
    const comfortableFit =
      fitsFootprint &&
      remainingWidthCm >= recommendedClearanceCm &&
      remainingDepthCm >= recommendedClearanceCm;

    const widthPct = Math.min(100, (furnWidthCm / roomLenCm) * 100);
    const depthPct = Math.min(100, (furnDepthCm / roomWidCm) * 100);

    return {
      roomLenCm: Math.round(roomLenCm),
      roomWidCm: Math.round(roomWidCm),
      remainingWidthCm: Math.round(remainingWidthCm),
      remainingDepthCm: Math.round(remainingDepthCm),
      fitsFootprint,
      comfortableFit,
      widthPct,
      depthPct,
    };
  }, [roomLengthFt, roomWidthFt, furnWidthCm, furnDepthCm]);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-6 rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0]/70 p-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
            Step 1 · Your Room Size (Feet)
          </p>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rc-len"
                className="block text-xs font-medium text-[#242424]"
              >
                Room Length (ft)
              </label>
              <input
                id="rc-len"
                type="number"
                min={4}
                max={60}
                step={0.5}
                value={roomLengthFt}
                onChange={(e) => setRoomLengthFt(Number(e.target.value) || 4)}
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-sm text-[#242424]"
              />
            </div>
            <div>
              <label
                htmlFor="rc-wid"
                className="block text-xs font-medium text-[#242424]"
              >
                Room Width (ft)
              </label>
              <input
                id="rc-wid"
                type="number"
                min={4}
                max={60}
                step={0.5}
                value={roomWidthFt}
                onChange={(e) => setRoomWidthFt(Number(e.target.value) || 4)}
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-sm text-[#242424]"
              />
            </div>
          </div>
          <p className="mt-2 text-xs text-[#777777]">
            Estimated room size: {calc.roomLenCm} × {calc.roomWidCm} cm
          </p>
        </div>

        <div className="border-t border-[#E6E1D6] pt-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E87524]">
            Step 2 · Pick a Furnico Piece or Enter Dimensions
          </p>
          <select
            aria-label="Select a Furnico product"
            defaultValue=""
            onChange={(e) => {
              const found = productsWithDims.find(
                (p) => p.id === e.target.value
              );
              if (found && found.dimensions) {
                setFurnWidthCm(found.dimensions.width_cm || 180);
                setFurnDepthCm(found.dimensions.depth_cm || 90);
                setFurnLabel(found.name);
              }
            }}
            className="mt-3 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2.5 text-xs font-medium text-[#242424]"
          >
            <option value="">Choose a catalogue piece to autofill...</option>
            {productsWithDims.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.dimensions.width_cm} × {p.dimensions.depth_cm} cm)
              </option>
            ))}
          </select>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="rc-fw"
                className="block text-xs font-medium text-[#242424]"
              >
                Furniture Width (cm)
              </label>
              <input
                id="rc-fw"
                type="number"
                min={30}
                max={600}
                value={furnWidthCm}
                onChange={(e) => setFurnWidthCm(Number(e.target.value) || 30)}
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-sm text-[#242424]"
              />
            </div>
            <div>
              <label
                htmlFor="rc-fd"
                className="block text-xs font-medium text-[#242424]"
              >
                Furniture Depth (cm)
              </label>
              <input
                id="rc-fd"
                type="number"
                min={30}
                max={600}
                value={furnDepthCm}
                onChange={(e) => setFurnDepthCm(Number(e.target.value) || 30)}
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-sm text-[#242424]"
              />
            </div>
          </div>
        </div>

        {/* Guidance */}
        <div className="rounded-xl border border-[#E6E1D6] bg-white p-4 text-xs leading-relaxed text-[#5C5954]">
          <div className="flex items-center gap-1.5 font-semibold text-[#242424]">
            <Info className="h-4 w-4 text-[#E87524]" />
            <span>Measurement &amp; Clearance Guidance (Estimates)</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>
              Allow at least <strong>60–75 cm (2–2.5 ft)</strong> of walkway
              clearance around sofas, beds, and dining chairs.
            </li>
            <li>
              For dining tables, add roughly <strong>90 cm (3 ft)</strong> on
              sides where chairs pull out.
            </li>
            <li>
              Check staircase turns, lift doors, and room entrance width before
              finalizing large pieces.
            </li>
          </ul>
        </div>
      </div>

      {/* Visual Representation & Fit Summary */}
      <div className="space-y-6 lg:col-span-7">
        {/* Status Banner */}
        <div
          className={`flex items-start gap-3 rounded-2xl border p-5 ${
            !calc.fitsFootprint
              ? "border-red-200 bg-red-50 text-red-900"
              : calc.comfortableFit
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          {calc.comfortableFit ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          ) : (
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          )}
          <div>
            <h2 className="font-serif text-xl">
              {!calc.fitsFootprint
                ? "Exceeds Room Dimensions (Estimate)"
                : calc.comfortableFit
                ? "Comfortable Fit with Walkway Clearance (Estimate)"
                : "Tight Fit — Limited Walkway Clearance (Estimate)"}
            </h2>
            <p className="mt-1 text-xs leading-relaxed opacity-90">
              Remaining clearance estimate:{" "}
              <strong>{calc.remainingWidthCm} cm</strong> along room length ·{" "}
              <strong>{calc.remainingDepthCm} cm</strong> along room width.
            </p>
          </div>
        </div>

        {/* Scaled Top-Down Floor Diagram */}
        <div className="rounded-2xl border border-[#E6E1D6] bg-white p-6">
          <div className="mb-3 flex items-center justify-between text-xs text-[#777777]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#242424]">
              <Ruler className="h-4 w-4 text-[#E87524]" />
              Top-Down Scaled Floor Plan Estimate
            </span>
            <span>
              Room: {roomLengthFt} ft × {roomWidthFt} ft
            </span>
          </div>

          <div className="flex items-center justify-center rounded-xl bg-[#F7F5F0] p-6">
            <div
              className="relative flex items-center justify-center border-2 border-dashed border-[#A68B70] bg-white transition-all duration-300"
              style={{
                width: "100%",
                maxWidth: "520px",
                aspectRatio: `${Math.max(0.4, roomLengthFt / roomWidthFt)}`,
              }}
            >
              {/* Furniture rectangle */}
              <div
                className={`flex flex-col items-center justify-center rounded-md border-2 p-2 text-center shadow-xs transition-all duration-300 ${
                  !calc.fitsFootprint
                    ? "border-red-600 bg-red-100/80 text-red-900"
                    : "border-[#242424] bg-[#E87524]/15 text-[#242424]"
                }`}
                style={{
                  width: `${calc.widthPct}%`,
                  height: `${calc.depthPct}%`,
                  minWidth: "60px",
                  minHeight: "44px",
                }}
              >
                <span className="line-clamp-1 text-[11px] font-semibold">
                  {furnLabel}
                </span>
                <span className="text-[10px] text-[#5C5954]">
                  {furnWidthCm} × {furnDepthCm} cm
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EFE8] pt-4 text-xs text-[#777777]">
            <span>
              Want furniture tailored precisely to your wall or alcove?
            </span>
            <Link
              href="/custom-furniture"
              className="font-semibold text-[#E87524] hover:underline"
            >
              Request Custom Sizing →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
