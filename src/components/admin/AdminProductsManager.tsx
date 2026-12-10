"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Archive, Trash2, Upload, Star, X } from "lucide-react";
import { formatPriceINR } from "@/lib/constants";
import type { Category, Product } from "@/types/database";

interface EditableProduct {
  id?: string;
  name: string;
  slug: string;
  sku: string;
  short_description: string;
  description: string;
  price: string;
  compare_at_price: string;
  price_on_request: boolean;
  material: string;
  finish: string;
  width_cm: string;
  depth_cm: string;
  height_cm: string;
  availability_status: string;
  warranty_information: string;
  delivery_details: string;
  featured: boolean;
  new_arrival: boolean;
  bestseller: boolean;
  status: string;
  seo_title: string;
  seo_description: string;
  categoryIds: string[];
  images: Array<{ image_url: string; alt_text: string; is_primary: boolean }>;
  variants: Array<{ variant_type: string; variant_value: string }>;
}

function emptyProduct(categories: Category[]): EditableProduct {
  return {
    name: "",
    slug: "",
    sku: "",
    short_description: "",
    description: "",
    price: "",
    compare_at_price: "",
    price_on_request: false,
    material: "",
    finish: "",
    width_cm: "",
    depth_cm: "",
    height_cm: "",
    availability_status: "in_stock",
    warranty_information: "",
    delivery_details: "",
    featured: false,
    new_arrival: true,
    bestseller: false,
    status: "published",
    seo_title: "",
    seo_description: "",
    categoryIds: categories[0] ? [categories[0].id] : [],
    images: [],
    variants: [],
  };
}

export function AdminProductsManager({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<EditableProduct | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function startEdit(p: Product) {
    setError(null);
    setEditing({
      id: p.id,
      name: p.name,
      slug: p.slug,
      sku: p.sku,
      short_description: p.short_description,
      description: p.description,
      price: p.price !== null ? String(p.price) : "",
      compare_at_price:
        p.compare_at_price !== null ? String(p.compare_at_price) : "",
      price_on_request: p.price_on_request,
      material: p.material,
      finish: p.finish,
      width_cm: p.dimensions?.width_cm ? String(p.dimensions.width_cm) : "",
      depth_cm: p.dimensions?.depth_cm ? String(p.dimensions.depth_cm) : "",
      height_cm: p.dimensions?.height_cm ? String(p.dimensions.height_cm) : "",
      availability_status: p.availability_status,
      warranty_information: p.warranty_information || "",
      delivery_details: p.delivery_details || "",
      featured: p.featured,
      new_arrival: p.new_arrival,
      bestseller: p.bestseller,
      status: p.status,
      seo_title: p.seo_title || "",
      seo_description: p.seo_description || "",
      categoryIds: (p.categories || []).map((c) => c.id),
      images: (p.images || []).map((i) => ({
        image_url: i.image_url,
        alt_text: i.alt_text,
        is_primary: i.is_primary,
      })),
      variants: (p.variants || []).map((v) => ({
        variant_type: v.variant_type,
        variant_value: v.variant_value,
      })),
    });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        setEditing({
          ...editing,
          images: [
            ...editing.images,
            {
              image_url: data.url,
              alt_text: editing.name || "Furnico product image",
              is_primary: editing.images.length === 0,
            },
          ],
        });
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setError(null);

    const payload = {
      id: editing.id,
      name: editing.name,
      slug:
        editing.slug ||
        editing.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, ""),
      sku: editing.sku,
      short_description: editing.short_description,
      description: editing.description,
      price: editing.price_on_request
        ? null
        : editing.price
        ? Number(editing.price)
        : null,
      compare_at_price: editing.compare_at_price
        ? Number(editing.compare_at_price)
        : null,
      price_on_request: editing.price_on_request,
      material: editing.material,
      finish: editing.finish,
      dimensions: {
        width_cm: editing.width_cm ? Number(editing.width_cm) : undefined,
        depth_cm: editing.depth_cm ? Number(editing.depth_cm) : undefined,
        height_cm: editing.height_cm ? Number(editing.height_cm) : undefined,
        unit: "cm",
      },
      availability_status: editing.availability_status,
      warranty_information: editing.warranty_information || null,
      delivery_details: editing.delivery_details || null,
      featured: editing.featured,
      new_arrival: editing.new_arrival,
      bestseller: editing.bestseller,
      status: editing.status,
      seo_title: editing.seo_title || null,
      seo_description: editing.seo_description || null,
      categoryIds: editing.categoryIds,
      images: editing.images,
      variants: editing.variants.filter(
        (v) => v.variant_type.trim() && v.variant_value.trim()
      ),
    };

    try {
      const res = await fetch("/api/admin/products", {
        method: editing.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save product");
      } else {
        setEditing(null);
        router.refresh();
      }
    } catch {
      setError("Network error while saving");
    } finally {
      setSaving(false);
    }
  }

  async function handleArchiveOrDelete(id: string, mode: "archive" | "delete") {
    if (
      mode === "delete" &&
      !confirm("Permanently delete this product? This cannot be undone.")
    ) {
      return;
    }
    await fetch(`/api/admin/products?id=${id}&mode=${mode}`, {
      method: "DELETE",
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242424]">Products</h1>
          <p className="mt-1 text-sm text-[#777777]">
            Manage Furnico&apos;s live product catalogue, photos, variants, and
            visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setError(null);
            setEditing(emptyProduct(categories));
          }}
          className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D46416]"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Editor Modal / Panel */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-[#E6E1D6] bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h2 className="font-serif text-2xl text-[#242424]">
              {editing.id ? `Edit: ${editing.name}` : "New Furniture Product"}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-full p-1 text-[#777777] hover:bg-[#F7F5F0]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Product Name *
              </label>
              <input
                required
                value={editing.name}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                URL Slug
              </label>
              <input
                value={editing.slug}
                onChange={(e) =>
                  setEditing({ ...editing, slug: e.target.value })
                }
                placeholder="auto-generated-from-name"
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                SKU *
              </label>
              <input
                required
                value={editing.sku}
                onChange={(e) =>
                  setEditing({ ...editing, sku: e.target.value })
                }
                placeholder="FRN-SOF-010"
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Price (INR)
              </label>
              <input
                type="number"
                disabled={editing.price_on_request}
                value={editing.price}
                onChange={(e) =>
                  setEditing({ ...editing, price: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm disabled:bg-[#F7F5F0]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Compare-at Price
              </label>
              <input
                type="number"
                value={editing.compare_at_price}
                onChange={(e) =>
                  setEditing({ ...editing, compare_at_price: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Availability
              </label>
              <select
                value={editing.availability_status}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    availability_status: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-sm"
              >
                <option value="in_stock">In Stock</option>
                <option value="made_to_order">Made to Order</option>
                <option value="low_stock">Low Stock</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Status
              </label>
              <select
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] bg-white px-3 py-2 text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-xs font-medium text-[#242424]">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editing.price_on_request}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    price_on_request: e.target.checked,
                  })
                }
              />
              Price on Request
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) =>
                  setEditing({ ...editing, featured: e.target.checked })
                }
              />
              Featured on Homepage
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editing.new_arrival}
                onChange={(e) =>
                  setEditing({ ...editing, new_arrival: e.target.checked })
                }
              />
              New Arrival
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editing.bestseller}
                onChange={(e) =>
                  setEditing({ ...editing, bestseller: e.target.checked })
                }
              />
              Bestseller
            </label>
          </div>

          {/* Categories */}
          <div>
            <p className="text-xs font-semibold uppercase text-[#777777]">
              Assigned Categories
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {categories.map((cat) => {
                const checked = editing.categoryIds.includes(cat.id);
                return (
                  <label
                    key={cat.id}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium ${
                      checked
                        ? "border-[#E87524] bg-[#E87524]/10 text-[#242424]"
                        : "border-[#E6E1D6] text-[#5C5954]"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={checked}
                      onChange={() => {
                        setEditing({
                          ...editing,
                          categoryIds: checked
                            ? editing.categoryIds.filter((id) => id !== cat.id)
                            : [...editing.categoryIds, cat.id],
                        });
                      }}
                    />
                    {cat.name}
                  </label>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-5">
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Width (cm)
              </label>
              <input
                type="number"
                value={editing.width_cm}
                onChange={(e) =>
                  setEditing({ ...editing, width_cm: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Depth (cm)
              </label>
              <input
                type="number"
                value={editing.depth_cm}
                onChange={(e) =>
                  setEditing({ ...editing, depth_cm: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Height (cm)
              </label>
              <input
                type="number"
                value={editing.height_cm}
                onChange={(e) =>
                  setEditing({ ...editing, height_cm: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Material
              </label>
              <input
                value={editing.material}
                onChange={(e) =>
                  setEditing({ ...editing, material: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-1">
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Finish
              </label>
              <input
                value={editing.finish}
                onChange={(e) =>
                  setEditing({ ...editing, finish: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Short Description
              </label>
              <input
                value={editing.short_description}
                onChange={(e) =>
                  setEditing({ ...editing, short_description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                Warranty Information
              </label>
              <input
                value={editing.warranty_information}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    warranty_information: e.target.value,
                  })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#777777]">
              Full Description
            </label>
            <textarea
              rows={3}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
            />
          </div>

          {/* Product Images */}
          <div className="rounded-xl bg-[#F7F5F0] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase text-[#242424]">
                Product Photos
              </p>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#242424] px-3 py-1.5 text-xs font-semibold text-white">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? "Uploading..." : "Upload Image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
            </div>
            <div className="mt-3 space-y-2">
              {editing.images.map((img, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap items-center gap-2 rounded-lg bg-white p-2 text-xs"
                >
                  <input
                    value={img.image_url}
                    onChange={(e) => {
                      const next = [...editing.images];
                      next[idx].image_url = e.target.value;
                      setEditing({ ...editing, images: next });
                    }}
                    placeholder="/images/..."
                    className="flex-1 rounded border border-[#E6E1D6] px-2 py-1"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = editing.images.map((item, i) => ({
                        ...item,
                        is_primary: i === idx,
                      }));
                      setEditing({ ...editing, images: next });
                    }}
                    className={`inline-flex items-center gap-1 rounded px-2 py-1 ${
                      img.is_primary
                        ? "bg-[#E87524] text-white"
                        : "border border-[#E6E1D6] text-[#5C5954]"
                    }`}
                  >
                    <Star className="h-3 w-3" />
                    Primary
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        images: editing.images.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    images: [
                      ...editing.images,
                      {
                        image_url: "",
                        alt_text: editing.name,
                        is_primary: editing.images.length === 0,
                      },
                    ],
                  })
                }
                className="text-xs font-semibold text-[#E87524] hover:underline"
              >
                + Add Image URL Row
              </button>
            </div>
          </div>

          {/* Variants */}
          <div className="rounded-xl bg-[#F7F5F0] p-4">
            <p className="text-xs font-semibold uppercase text-[#242424]">
              Variants (Colour, Size, Finish)
            </p>
            <div className="mt-2 space-y-2">
              {editing.variants.map((v, idx) => (
                <div key={idx} className="flex gap-2 text-xs">
                  <input
                    value={v.variant_type}
                    onChange={(e) => {
                      const next = [...editing.variants];
                      next[idx].variant_type = e.target.value;
                      setEditing({ ...editing, variants: next });
                    }}
                    placeholder="Colour"
                    className="w-36 rounded border border-[#E6E1D6] bg-white px-2 py-1.5"
                  />
                  <input
                    value={v.variant_value}
                    onChange={(e) => {
                      const next = [...editing.variants];
                      next[idx].variant_value = e.target.value;
                      setEditing({ ...editing, variants: next });
                    }}
                    placeholder="Warm Oat"
                    className="flex-1 rounded border border-[#E6E1D6] bg-white px-2 py-1.5"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        variants: editing.variants.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-red-600"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    variants: [
                      ...editing.variants,
                      { variant_type: "Colour", variant_value: "" },
                    ],
                  })
                }
                className="text-xs font-semibold text-[#E87524] hover:underline"
              >
                + Add Variant
              </button>
            </div>
          </div>

          {/* SEO */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#777777]">
                SEO Title
              </label>
              <input
                value={editing.seo_title}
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
                value={editing.seo_description}
                onChange={(e) =>
                  setEditing({ ...editing, seo_description: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-[#E6E1D6] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {error && <p className="text-xs text-red-600">{error}</p>}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-lg border border-[#E6E1D6] px-4 py-2 text-xs font-semibold text-[#5C5954]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[#E87524] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#D46416]"
            >
              {saving ? "Saving..." : "Save Product"}
            </button>
          </div>
        </form>
      )}

      {/* Products Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#E6E1D6] bg-white">
        <table className="w-full min-w-[700px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#EFECE4] bg-[#F7F5F0]/70 text-xs uppercase tracking-wider text-[#777777]">
              <th className="p-4">Product</th>
              <th className="p-4">SKU</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F2EFE8]">
            {initialProducts.map((p) => (
              <tr key={p.id}>
                <td className="p-4">
                  <p className="font-medium text-[#242424]">{p.name}</p>
                  <p className="text-xs text-[#777777]">
                    {p.categories?.map((c) => c.name).join(", ") || "—"}
                  </p>
                </td>
                <td className="p-4 text-xs text-[#5C5954]">{p.sku}</td>
                <td className="p-4 font-medium text-[#242424]">
                  {formatPriceINR(p.price, p.price_on_request)}
                </td>
                <td className="p-4">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
                      p.status === "published"
                        ? "bg-emerald-50 text-emerald-800"
                        : p.status === "draft"
                        ? "bg-amber-50 text-amber-800"
                        : "bg-neutral-100 text-neutral-600"
                    }`}
                  >
                    {p.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(p)}
                      aria-label={`Edit ${p.name}`}
                      className="rounded p-1.5 text-[#242424] hover:bg-[#F7F5F0]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleArchiveOrDelete(p.id, "archive")}
                      aria-label={`Archive ${p.name}`}
                      className="rounded p-1.5 text-[#777777] hover:bg-[#F7F5F0]"
                    >
                      <Archive className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleArchiveOrDelete(p.id, "delete")}
                      aria-label={`Delete ${p.name}`}
                      className="rounded p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
