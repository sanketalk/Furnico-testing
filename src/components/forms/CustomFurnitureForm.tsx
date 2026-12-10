"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  MessageCircle,
  Upload,
  AlertCircle,
} from "lucide-react";
import {
  ALLOWED_UPLOAD_MIME_TYPES,
  customFurnitureSchema,
  MAX_UPLOAD_BYTES,
} from "@/lib/validation";
import { buildWhatsAppLink } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import type { z } from "zod";

type FormValues = z.infer<typeof customFurnitureSchema>;

export function CustomFurnitureForm() {
  const { businessProfile } = useFurnico();
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(customFurnitureSchema),
    defaultValues: {
      furnitureType: "Wardrobe",
      roomType: "Bedroom",
      material: "Solid Teakwood",
      finish: "Natural Matte Polish",
      budget: "₹30,000 – ₹60,000",
    },
  });

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFileError(null);
    const chosen = e.target.files?.[0] || null;
    if (!chosen) {
      setFile(null);
      return;
    }

    if (
      !ALLOWED_UPLOAD_MIME_TYPES.includes(
        chosen.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number]
      )
    ) {
      setFileError("Please select a JPG, PNG, or WebP image.");
      setFile(null);
      return;
    }
    if (chosen.size > MAX_UPLOAD_BYTES) {
      setFileError("Maximum image size is 5 MB.");
      setFile(null);
      return;
    }
    setFile(chosen);
  }

  async function onSubmit(values: FormValues) {
    setServerError(null);
    if (fileError) return;

    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => {
      if (v !== undefined) fd.append(k, v);
    });
    if (file) {
      fd.append("referenceImage", file);
    }

    try {
      const res = await fetch("/api/custom-furniture", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Could not submit your request.");
        return;
      }

      trackEvent("submit_custom_enquiry", {
        furniture_type: values.furnitureType,
        room_type: values.roomType,
      });
      setSubmittedData(values);
    } catch {
      setServerError("Network error while submitting. Please try again.");
    }
  }

  if (submittedData) {
    const waText = `Hello Furnico Medinipur, I just submitted a Custom Furniture request:\n• Name: ${submittedData.fullName}\n• Furniture: ${submittedData.furnitureType} (${submittedData.roomType})\n• Dimensions: ${submittedData.dimensions}\n• Material & Finish: ${submittedData.material}, ${submittedData.finish}\n• Budget: ${submittedData.budget}`;

    return (
      <div className="rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0] p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
        <h3 className="mt-4 font-serif text-3xl text-[#242424]">
          Custom Request Received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C5954]">
          Thank you, <strong>{submittedData.fullName}</strong>. Our showroom
          team in Midnapore will review your dimensions and specifications for
          your custom <strong>{submittedData.furnitureType}</strong> and reach
          out shortly.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsAppLink(businessProfile.whatsappNumber, waText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { source: "custom_confirmation" })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416]"
          >
            <MessageCircle className="h-4 w-4" />
            Share Summary on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setFile(null);
            }}
            className="rounded-lg border border-[#242424] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-[#E6E1D6] bg-white p-6 shadow-xs sm:p-8"
      noValidate
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Full Name *
          </label>
          <input
            id="cf-name"
            {...register("fullName")}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="cf-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="cf-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Email (Optional)
          </label>
          <input
            id="cf-email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-furniture-type"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Furniture Type *
          </label>
          <select
            id="cf-furniture-type"
            {...register("furnitureType")}
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="Sofa / Sectional">Sofa / Sectional</option>
            <option value="Bed / Storage Bed">Bed / Storage Bed</option>
            <option value="Wardrobe">Wardrobe</option>
            <option value="Dining Table Set">Dining Table Set</option>
            <option value="Modular Wall / TV Unit">
              Modular Wall / TV Unit
            </option>
            <option value="Office Desk / Workstation">
              Office Desk / Workstation
            </option>
            <option value="Steel Storage / Almirah">
              Steel Storage / Almirah
            </option>
            <option value="Other Custom Piece">Other Custom Piece</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="cf-room-type"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Room Type *
          </label>
          <select
            id="cf-room-type"
            {...register("roomType")}
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="Living Room">Living Room</option>
            <option value="Bedroom">Bedroom</option>
            <option value="Dining Room">Dining Room</option>
            <option value="Home Office / Study">Home Office / Study</option>
            <option value="Commercial Office">Commercial Office</option>
            <option value="Entryway / Hallway">Entryway / Hallway</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-dimensions"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Approximate Dimensions *
          </label>
          <input
            id="cf-dimensions"
            {...register("dimensions")}
            placeholder="e.g., 7 ft × 2 ft × 7 ft (W × D × H)"
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          />
          {errors.dimensions && (
            <p className="mt-1 text-xs text-red-600">
              {errors.dimensions.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-budget"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Estimated Budget Range *
          </label>
          <select
            id="cf-budget"
            {...register("budget")}
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="Under ₹25,000">Under ₹25,000</option>
            <option value="₹30,000 – ₹60,000">₹30,000 – ₹60,000</option>
            <option value="₹60,000 – ₹1,00,000">₹60,000 – ₹1,00,000</option>
            <option value="₹1,00,000+">₹1,00,000+</option>
            <option value="Flexible / Need Consultation">
              Flexible / Need Consultation
            </option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-material"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Preferred Material *
          </label>
          <select
            id="cf-material"
            {...register("material")}
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="Solid Teakwood">Solid Teakwood</option>
            <option value="Solid Sheesham Wood">Solid Sheesham Wood</option>
            <option value="Engineered Wood / HDHMR">
              Engineered Wood / HDHMR
            </option>
            <option value="Heavy-Gauge Steel">Heavy-Gauge Steel</option>
            <option value="Wood & Upholstery Fabric">
              Wood &amp; Upholstery Fabric
            </option>
            <option value="Need Showroom Guidance">
              Need Showroom Guidance
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="cf-finish"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Preferred Finish *
          </label>
          <select
            id="cf-finish"
            {...register("finish")}
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] bg-white px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          >
            <option value="Natural Matte Polish">Natural Matte Polish</option>
            <option value="Warm Honey Teak">Warm Honey Teak</option>
            <option value="Deep Walnut">Deep Walnut</option>
            <option value="Matte Laminate / Cream">
              Matte Laminate / Cream
            </option>
            <option value="Powder-Coated Charcoal / Sand">
              Powder-Coated Charcoal / Sand
            </option>
            <option value="Custom Fabric / Shade">Custom Fabric / Shade</option>
          </select>
        </div>
      </div>

      {/* Reference Image Upload */}
      <div>
        <label
          htmlFor="cf-image"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Reference Image or Sketch (Optional — JPG, PNG, WebP · Max 5 MB)
        </label>
        <label
          htmlFor="cf-image"
          className="mt-1.5 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#C7BEB0] bg-[#F7F5F0]/60 px-4 py-4 transition hover:border-[#E87524]"
        >
          <div className="flex items-center gap-3 text-sm text-[#5C5954]">
            <Upload className="h-5 w-5 text-[#E87524]" />
            <span>
              {file
                ? `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`
                : "Click to upload an inspiration photo or hand-drawn measurement sketch"}
            </span>
          </div>
          <input
            id="cf-image"
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {fileError && (
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
            <AlertCircle className="h-3.5 w-3.5" />
            {fileError}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="cf-req"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Additional Requirements *
        </label>
        <textarea
          id="cf-req"
          rows={4}
          {...register("requirements")}
          placeholder="Tell us about storage compartments, seating count, upholstery shade, or staircase/doorway clearance..."
          className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
        />
        {errors.requirements && (
          <p className="mt-1 text-xs text-red-600">
            {errors.requirements.message}
          </p>
        )}
      </div>

      {serverError && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#E87524] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#D46416] disabled:opacity-60"
      >
        {isSubmitting
          ? "Submitting Custom Enquiry..."
          : "Submit Custom Furniture Enquiry"}
      </button>
    </form>
  );
}
