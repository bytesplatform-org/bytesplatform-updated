import { getSitemapPages } from "@/lib/sitemapPages";
import type { MetadataRoute } from "next";

// Without this the sitemap is built once per deploy and misses posts published
// afterwards. Rebuilt every 20 minutes, like the blog and sitemap-static.xml.
export const revalidate = 1200;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { pages, postPages } = await getSitemapPages();
  // Only url and lastmod: Google ignores changefreq and priority.
  return [...pages, ...postPages];
}
