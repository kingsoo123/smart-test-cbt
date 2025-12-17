import type { NextConfig } from "next";
const withPWA = require("next-pwa");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  
};

export default withPWA({
  dest: "public",                       // where sw.js will be generated
  disable: process.env.NODE_ENV === "development",
  register: true,                        // auto-register service worker
  skipWaiting: true,                      // take control immediately
  runtimeCaching: [                       // optional, custom caching rules
    {
      urlPattern: /^https?.*/,            // cache all http(s) requests
      handler: "NetworkFirst",            // try network first
      options: {
        cacheName: "offlineCache",
        expiration: {
          maxEntries: 200,
          maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
        },
        cacheableResponse: {
          statuses: [0, 200],
        },
      },
    },
  ],
})(nextConfig);