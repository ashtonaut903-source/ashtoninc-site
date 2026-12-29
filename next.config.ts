import type { NextConfig } from "next";

const DEMO_SLUGS = [
  "honey-hole-cafe",
  "flanagans-barbershop",
  "lauras-marshall-barber-shop",
] as const;

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite", "pg"],
  async rewrites() {
    return DEMO_SLUGS.flatMap((slug) => [
      { source: `/demos/${slug}`, destination: `/demos/${slug}/index.html` },
      { source: `/demos/${slug}/`, destination: `/demos/${slug}/index.html` },
    ]);
  },
};

export default nextConfig;
