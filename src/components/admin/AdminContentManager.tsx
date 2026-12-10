"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import type { SiteSettingsBundle } from "@/types/database";

export function AdminContentManager({
  initialSettings,
}: {
  initialSettings: SiteSettingsBundle;
}) {
  const router = useRouter();
  const [bp, setBp] = useState(initialSettings.business_profile);
  const [hero, setHero] = useState(initialSettings.hero_content);
  const [story, setStory] = useState(initialSettings.brand_story);
  const [seo, setSeo] = useState(initialSettings.seo_defaults);
  const [faqs, setFaqs] = useState(initialSettings.faqs);
  const [savedKey, setSavedKey] = useState<string | null>(null);

  async function saveSetting(key: string, value: unknown) {
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    if (res.ok) {
      setSavedKey(key);
      setTimeout(() => setSavedKey(null), 2500);
      router.refresh();
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl text-[#242424]">
          Content, Showroom NAP &amp; SEO
        </h1>
        <p className="mt-1 text-sm text-[#777777]">
          Configure Furnico&apos;s showroom phone, WhatsApp number, opening
          hours, homepage hero, brand story, FAQs, and Google Analytics / Search
          Console keys.
        </p>
      </div>

      {/* Business Contact & Showroom Details */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#242424]">
            Showroom Contact &amp; Business Profile (NAP)
          </h2>
          {savedKey === "business_profile" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Showroom Phone (e.g. +91 ...)
            </label>
            <input
              value={bp.phone}
              onChange={(e) => setBp({ ...bp, phone: e.target.value })}
              placeholder="+91 ..."
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              WhatsApp Number (with 91)
            </label>
            <input
              value={bp.whatsappNumber}
              onChange={(e) => setBp({ ...bp, whatsappNumber: e.target.value })}
              placeholder="9198XXXXXXXX"
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Email (Optional)
            </label>
            <input
              value={bp.email}
              onChange={(e) => setBp({ ...bp, email: e.target.value })}
              placeholder="hello@furnico.in"
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#777777]">
            Verified Showroom Address
          </label>
          <input
            value={bp.addressLine}
            onChange={(e) => setBp({ ...bp, addressLine: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => saveSetting("business_profile", bp)}
            className="rounded-lg bg-[#E87524] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
          >
            Save Showroom Details
          </button>
        </div>
      </section>

      {/* Homepage Hero */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#242424]">Homepage Hero</h2>
          {savedKey === "hero_content" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Headline
            </label>
            <input
              value={hero.headline}
              onChange={(e) => setHero({ ...hero, headline: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Hero Image URL
            </label>
            <input
              value={hero.imageUrl}
              onChange={(e) => setHero({ ...hero, imageUrl: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#777777]">
            Supporting Text
          </label>
          <input
            value={hero.supportingText}
            onChange={(e) =>
              setHero({ ...hero, supportingText: e.target.value })
            }
            className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => saveSetting("hero_content", hero)}
            className="rounded-lg bg-[#242424] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#E87524]"
          >
            Save Hero Content
          </button>
        </div>
      </section>

      {/* Brand Story */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#242424]">Brand Story</h2>
          {savedKey === "brand_story" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#777777]">
            Story Summary
          </label>
          <textarea
            rows={3}
            value={story.summary}
            onChange={(e) => setStory({ ...story, summary: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => saveSetting("brand_story", story)}
            className="rounded-lg bg-[#242424] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#E87524]"
          >
            Save Brand Story
          </button>
        </div>
      </section>

      {/* FAQs Editor */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#242424]">
            Manage FAQ Answers
          </h2>
          {savedKey === "faqs" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#EFECE4] bg-[#F7F5F0]/50 p-4 space-y-2"
            >
              <input
                value={faq.question}
                onChange={(e) => {
                  const next = [...faqs];
                  next[idx].question = e.target.value;
                  setFaqs(next);
                }}
                className="w-full rounded border border-[#E6E1D6] bg-white px-3 py-1.5 text-sm font-medium"
              />
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => {
                  const next = [...faqs];
                  next[idx].answer = e.target.value;
                  setFaqs(next);
                }}
                className="w-full rounded border border-[#E6E1D6] bg-white px-3 py-1.5 text-xs text-[#5C5954]"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => saveSetting("faqs", faqs)}
            className="rounded-lg bg-[#242424] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#E87524]"
          >
            Save FAQs
          </button>
        </div>
      </section>

      {/* SEO & Analytics */}
      <section className="rounded-2xl border border-[#E6E1D6] bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl text-[#242424]">
            SEO Defaults &amp; Analytics
          </h2>
          {savedKey === "seo_defaults" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Default Site Title
            </label>
            <input
              value={seo.siteTitle}
              onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              GA4 Measurement ID (G-XXXX)
            </label>
            <input
              value={seo.ga4MeasurementId}
              onChange={(e) =>
                setSeo({ ...seo, ga4MeasurementId: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Google Search Console Verification Code
            </label>
            <input
              value={seo.gscVerification}
              onChange={(e) =>
                setSeo({ ...seo, gscVerification: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Default Meta Description
            </label>
            <input
              value={seo.siteDescription}
              onChange={(e) =>
                setSeo({ ...seo, siteDescription: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => saveSetting("seo_defaults", seo)}
            className="rounded-lg bg-[#242424] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#E87524]"
          >
            Save SEO &amp; Analytics
          </button>
        </div>
      </section>
    </div>
  );
}
