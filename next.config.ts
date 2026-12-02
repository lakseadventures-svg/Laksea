import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is prerendered at build time. Cache Components are off so that unknown URLs
  // get a real HTTP 404 (with them on, the static shell streams as 200 + noindex: a soft 404).
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // Source photos rarely change; cache optimized variants for 31 days (default is 4 hours).
    minimumCacheTTL: 2678400,
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    // Files in /public aren't content-hashed, so cache for a week and revalidate in the background.
    const publicAssetCache = [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }];
    return [
      { source: "/:path*", headers: security },
      { source: "/images/:path*", headers: publicAssetCache },
      { source: "/videos/:path*", headers: publicAssetCache },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Old slug for the instructor story.
      {
        source: "/jamna-bader-first-female-padi-instructor-lakshadweep",
        destination: "/first-female-padi-scuba-diving-instructor-lakshadweep",
        permanent: true,
      },
      // Legacy static-site URLs ended in .html; keep old links and rankings working.
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:path*.html", destination: "/:path*", permanent: true },
    ];
  },
};

export default nextConfig;
