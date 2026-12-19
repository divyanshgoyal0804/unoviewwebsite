import type { MetadataRoute } from "next";
import { routes } from "@/content/routes";
import { absoluteUrl, indexingAllowed } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingAllowed()) return [];
  return routes.map(({ path }) => ({ url: absoluteUrl(path) }));
}
