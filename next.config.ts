import type { NextConfig } from "next";
import { renamedPosts, retiredPosts } from "./src/data/movedPosts";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["192.168.0.220"],
  // Renamed products and moved blog posts keep their old addresses working (and their search ranking).
  redirects() {
    return [
      ...Object.entries({ ...renamedPosts, ...retiredPosts }).map(([from, to]) => ({
        source: `/blogs/${from}`,
        destination: `/blogs/${to}`,
        permanent: true,
      })),
      { source: "/products/bytescon", destination: "/products/bytesgov", permanent: true },
      { source: "/products/e-invoicing", destination: "/products/bytesbilling", permanent: true },
      { source: "/products/molarline-ai", destination: "/products/bytesagentic", permanent: true },
      // Section addresses without a page of their own: people and crawlers try them, so send them to the
      // homepage section that lists them instead of a 404.
      { source: "/services", destination: "/#services", permanent: true },
      { source: "/products", destination: "/", permanent: true },
      { source: "/government-contractors/services", destination: "/government-contractors", permanent: true },
      { source: "/blog", destination: "/blogs", permanent: true },
      // iPhones ask for this address directly; the icon itself is src/app/apple-icon.png.
      { source: "/apple-touch-icon.png", destination: "/apple-icon.png", permanent: true },
      // Denton page taken down pending team review; temporary so it can come back.
      { source: "/ai-digital-marketing-denton-tx", destination: "/services/marketing", permanent: false },
    ];
  },
};

export default nextConfig;
