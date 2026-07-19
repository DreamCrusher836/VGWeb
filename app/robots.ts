import type { MetadataRoute } from "next";

const BASE_URL = "https://heartwoodandgrain.co";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/styleguide", // internal design reference (also noindex)
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
