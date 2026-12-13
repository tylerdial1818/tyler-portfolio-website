import type { NextConfig } from "next";

const SUBSTACK_URL = "https://tylerdial1818.substack.com/";

const nextConfig: NextConfig = {
  // Writing now lives on Substack; send old /blog and /writing links there.
  async redirects() {
    return [
      { source: "/blog", destination: SUBSTACK_URL, permanent: false },
      { source: "/blog/:slug*", destination: SUBSTACK_URL, permanent: false },
      { source: "/writing/:path*", destination: SUBSTACK_URL, permanent: false },
    ];
  },
};

export default nextConfig;
