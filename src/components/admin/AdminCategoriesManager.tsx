"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, X } from "lucide-react";
import type { Category } from "@/types/database";

export function AdminCategoriesManager({
  initialCategories,
}: {
  initialCategories: Category[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<Partial<Category> | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    await fetch("/api/admin/categories", {
      method: editing.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    setSaving(false);
    setEditing(null);
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242424]">Categories</h1>
          <p className="mt-1 text-sm text-[#777777]">
            Manage category images, display order, descriptions, and SEO tags.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              name: "",
              slug: "",
              description: "",
              image_url: "/images/hero-living.jpg",
              display_order: initialCategories.length + 1,
              is_active: true,
              seo_title: "",
              seo_description: "",
            })
          }
          className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
        >
          <Plus className="h-4 w-4" />
          Add Category
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#E6E1D6] bg-white p-6"
        >
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h2 className="font-serif text-xl text-[#242424]">
              {editing.id ? `Edit: ${editing.name}` : "New Category"}
            </h2>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="h-5 w-5 text-[#777777]" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Name *
              </label>
              <input
                required
                value={editing.name || ""}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Slug *
              </label>
              <input
                required
                value={editing.slug || ""}
                onChange={(e) =>
                  setEditing({ ...editing, slug: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Display Order
              </label>
              <input
                type="number"
                value={editing.display_order ?? 1}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    display_order: Number(e.target.value),
                  })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Banner Image URL
            </label>
            <input
              value={editing.image_url || ""}
              onChange={(e) =>
                setEditing({ ...editing, image_url: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Description
            </label>
            <textarea
              rows={2}
              value={editing.description || ""}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                SEO Title
              </label>
              <input
                value={editing.seo_title || ""}
                onChange={(e) =>
                  setEditing({ ...editing, seo_title: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                SEO Meta Description
              </label>
              <input
                value={editing.seo_description || ""}
                onChange={(e) =>
                  setEditing({ ...editing, seo_description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs font-medium text-[#242424]">
            <input
              type="checkbox"
              checked={editing.is_active ?? true}
              onChange={(e) =>
                setEditing({ ...editing, is_active: e.target.checked })
              }
            />
            Active on Public Storefront
          </label>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg border border-[#E6E1D6] px-4 py-2 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#E87524] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white"
            >
              {saving ? "Saving..." : "Save Category"}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {initialCategories.map((cat) => (
          <div
            key={cat.id}
            className="flex items-start justify-between gap-4 rounded-2xl border border-[#E6E1D6] bg-white p-5"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A68B70]">
                Order #{cat.display_order} · {cat.is_active ? "Active" : "Hidden"}
              </span>
              <h2 className="mt-1 font-serif text-xl text-[#242424]">
                {cat.name}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-[#777777]">
                {cat.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(cat)}
              aria-label={`Edit ${cat.name}`}
              className="rounded-lg border border-[#E6E1D6] p-2 text-[#242424] hover:border-[#E87524]"
            >
              <Pencil className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
