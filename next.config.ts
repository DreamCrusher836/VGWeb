import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photography is hotlinked from the Pexels CDN (see lib/media.ts). Nothing
    // is stored in the repo, so this host must be allowed for next/image to
    // optimise it. Trade-off documented in README.
    remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }],
  },
};

export default nextConfig;
