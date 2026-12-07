import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/about-staff",
        destination: "/our-staff",
        permanent: true,
      },
      {
        source: "/youth-ministry",
        destination: "/student-ministry",
        permanent: true,
      },
      {
        source: "/our-history-1",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/mens-ministry",
        destination: "/adult-ministry",
        permanent: true,
      },
      {
        source: "/womens-ministry",
        destination: "/adult-ministry",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
