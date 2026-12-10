"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { productEnquirySchema } from "@/lib/validation";
import { buildWhatsAppLink } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";
import { useFurnico } from "@/components/providers/FurnicoProvider";
import type { z } from "zod";

type ContactValues = z.input<typeof productEnquirySchema>;

export function ContactEnquiryForm() {
  const { businessProfile } = useFurnico();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ContactValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(productEnquirySchema),
    defaultValues: {
      source: "contact_page",
    },
  });

  async function onSubmit(values: ContactValues) {
    setServerError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Could not submit your enquiry.");
        return;
      }
      trackEvent("submit_product_enquiry", { source: "contact_page" });
      setSubmitted(values);
    } catch {
      setServerError("Network error while sending message.");
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#E6E1D6] bg-[#F7F5F0] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
        <h3 className="mt-3 font-serif text-2xl text-[#242424]">
          Thank You, {submitted.name}
        </h3>
        <p className="mt-2 text-sm text-[#5C5954]">
          Your message has been logged for our Midnapore showroom team.
        </p>
        <a
          href={buildWhatsAppLink(
            businessProfile.whatsappNumber,
            `Hello Furnico Medinipur, I just sent a message from your Contact page:\n${submitted.message}`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
        >
          <MessageCircle className="h-4 w-4" />
          Also Message on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-2xl border border-[#E6E1D6] bg-white p-6 sm:p-8"
      noValidate
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
        {...register("website")}
      />

      <div>
        <label
          htmlFor="ct-name"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Full Name *
        </label>
        <input
          id="ct-name"
          {...register("name")}
          placeholder="Your full name"
          className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="ct-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Phone / WhatsApp *
          </label>
          <input
            id="ct-phone"
            type="tel"
            {...register("phone")}
            placeholder="+91 98XXXXXXXX"
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="ct-email"
            className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
          >
            Email (Optional)
          </label>
          <input
            id="ct-email"
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="ct-msg"
          className="block text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          How Can We Help? *
        </label>
        <textarea
          id="ct-msg"
          rows={4}
          {...register("message")}
          placeholder="Ask about availability, showroom visit timing, delivery, or custom dimensions..."
          className="mt-1.5 w-full rounded-lg border border-[#E6E1D6] px-3.5 py-2.5 text-sm text-[#242424] focus:border-[#E87524] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      {serverError && (
        <p className="text-xs font-medium text-red-600">{serverError}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-[#E87524] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#D46416] disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
