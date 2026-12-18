import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";
import { renamedPosts, retiredPosts } from "./src/data/movedPosts";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets other devices on the network (phones, other laptops) use the dev server
  // at this machine's network address. Read when the dev server starts, so a new
  // address from the router only needs a restart, not an edit.
  allowedDevOrigins: Object.values(networkInterfaces())
    .flat()
    .filter((net) => net?.family === "IPv4" && !net.internal)
    .map((net) => net!.address),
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
    ];
  },
};

export default nextConfig;
