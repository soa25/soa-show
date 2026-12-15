import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Only redirect in production so localhost still serves the site for editing.
    if (process.env.NODE_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        destination: "https://slabofafrica.com",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
