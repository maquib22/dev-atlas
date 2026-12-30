import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [{
      source: "/js-runner.js",
      headers: [{
        key: "Content-Security-Policy",
        value: "default-src 'none'; script-src 'unsafe-eval'; connect-src 'none'; worker-src 'none'",
      }],
    }];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
