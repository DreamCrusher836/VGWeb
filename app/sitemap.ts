import type { MetadataRoute } from "next";

const BASE_URL = "https://heartwoodandgrain.co";

/** Public routes (the internal /styleguide is noindex and intentionally omitted). */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/commercial", "/residential", "/our-work", "/story", "/contact"];
  const lastModified = new Date();
  return routes.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
