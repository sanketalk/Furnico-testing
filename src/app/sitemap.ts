import type { MetadataRoute } from "next";
import { getCategories, getPublishedProducts } from "@/lib/data/queries";
import { SITE_URL } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, { products }] = await Promise.all([
    getCategories(),
    getPublishedProducts(),
  ]);

  const staticRoutes = [
    "",
    "/shop",
    "/collections",
    "/custom-furniture",
    "/room-inspiration",
    "/packages",
    "/finder",
    "/room-calculator",
    "/compare",
    "/about",
    "/showroom",
    "/contact",
    "/faq",
    "/privacy-policy",
    "/terms",
    "/delivery-policy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${SITE_URL}/collections/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const productRoutes = products.map((prod) => ({
    url: `${SITE_URL}/products/${prod.slug}`,
    lastModified: prod.updated_at ? new Date(prod.updated_at) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
