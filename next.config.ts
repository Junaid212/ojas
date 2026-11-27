import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // allow opening the dev server via 127.0.0.1 / the LAN address (otherwise its scripts are blocked and nothing hydrates)
  allowedDevOrigins: ["127.0.0.1", "192.168.1.8"],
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
