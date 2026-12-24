import { getSitemapPages } from "@/lib/sitemapPages";
import type { MetadataRoute } from "next";
import { connection } from "next/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Built on request. A prerendered /sitemap.xml is deployed as a fixed file, even
  // with `revalidate` set or as a route handler, so it would miss posts published
  // after the deploy. The posts still come from the 20-minute cache in src/lib/blog.ts.
  await connection();
  const { pages, postPages } = await getSitemapPages();
  // Only url and lastmod: Google ignores changefreq and priority.
  return [...pages, ...postPages];
}
