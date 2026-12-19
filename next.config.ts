import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www\\.unoview\\.in" }],
        destination: "https://unoview.in/:path*",
        permanent: true,
      },
    ];
  },
  // Lets several local servers run side by side during development and review.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
