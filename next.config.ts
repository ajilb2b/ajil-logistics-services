import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  compress: true,

  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000, // 1 year
  },

  async redirects() {
    return [
      // The redesign folds these pages into sections of others; permanent so links and rankings carry over.
      { source: "/services/dedicated", destination: "/services?tab=dedicated#s-deck", permanent: true },
      { source: "/dedicated", destination: "/services?tab=dedicated#s-deck", permanent: true },
      { source: "/trust-security", destination: "/why#s-trust", permanent: true },
      { source: "/careers", destination: "/join#s-careers", permanent: true },
      { source: "/partner-programme", destination: "/join#s-partners", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
      // Long-lived cache for hashed static assets. Production only: dev serves changing files under
      // stable names, and an immutable header there pins stale CSS in the browser.
      ...(process.env.NODE_ENV === "production"
        ? [{ source: "/_next/static/(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }]
        : []),
      {
        // Cache public images / fonts for 30 days
        source: "/(.*\\.(?:png|jpg|jpeg|webp|avif|gif|svg|ico|woff|woff2))",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
