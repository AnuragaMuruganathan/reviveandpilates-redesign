import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Serve the pre-compressed WebP files in /public as-is, so the Vercel
  // Image Optimization quota is never used. Responsive sizes come from the
  // two hand-made widths per image (see components/Pic.tsx).
  images: { unoptimized: true },
  async redirects() {
    return [
      // Single-page site: every old page lands on its section.
      { source: "/classes", destination: "/#classes", permanent: true },
      { source: "/pricing", destination: "/#pricing", permanent: true },
      { source: "/black-card", destination: "/#pricing", permanent: true },
      { source: "/getting-started", destination: "/#visit", permanent: true },
      { source: "/schedule", destination: "/#visit", permanent: true },
      { source: "/contact", destination: "/#visit", permanent: true },
      { source: "/canggu-schedule", destination: "/#visit", permanent: true },
      { source: "/umalas-schedule", destination: "/#visit", permanent: true },
      { source: "/new-dropdown", destination: "/#visit", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:dir(images|brand)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
