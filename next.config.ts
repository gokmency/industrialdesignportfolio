import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  turbopack: {
    root: process.cwd(),
  },
  async redirects() {
    // routes from the previous version of the site
    return [
      { source: "/design", destination: "/#work", permanent: true },
      { source: "/about", destination: "/#profile", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
