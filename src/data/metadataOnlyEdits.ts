/**
 * Bulk edits in Sanity that changed only metadata (image alt text, focus
 * keywords). Sanity stamps _updatedAt on every save, so without this list
 * those posts would report a new "modified" date in the sitemap and in the
 * BlogPosting schema although the article a reader sees did not change.
 * Google only trusts lastmod when it matches real changes.
 *
 * A post saved inside one of these windows counts as modified only if it is
 * listed in `rewritten` (slug as stored in Sanity, without a leading slash).
 * Any later edit, outside the window, counts as usual.
 *
 * Add a window here whenever posts are edited in bulk without a content change.
 */
export const metadataOnlyEdits: { from: string; to: string; rewritten: string[] }[] = [
  {
    // Alt text and focus keywords added to every post; the posts below were also rewritten or re-illustrated.
    from: "2026-12-17T00:00:00Z",
    to: "2026-12-19T00:00:00Z",
    rewritten: [
      "10-local-seo-factors-2025",
      "10-strategies-to-improve-digital-marketing-roi-in-2025",
      "7-best-practices-for-designing-mobile-first",
      "7-cyber-security-solutions-for-businesses-2025",
      "7-digital-marketing-trends-in-2026",
      "how-does-ai-impact-seo-strategies",
      "how-to-build-a-strong-brand-community-2025",
      "how-to-build-an-augmented-reality-app-in-2025",
      "top-5-mobile-app-development-trends-2026",
      "ways-to-improve-your-website-page-load-speed-in-2025",
      "what-is-authenticity-in-social-media",
      "what-is-iot-data-analytics",
      "why-bytes-platform-is-the-right-ai-partner-for-your-business",
      "why-you-need-more-than-ai-to-still-win-at-seo",
      "wix-vs-bigcommerce-detailed-comparison",
      "8-seo-trends-for-2026",
      "what-are-the-benefits-of-ai-in-customer-service",
    ],
  },
  {
    // Brand name spelling made consistent ("Bytes Platform") in 14 posts. The two trends posts below
    // were also reworked that day (summary list, new figures, method note).
    from: "2026-12-21T00:00:00Z",
    to: "2026-12-22T00:00:00Z",
    rewritten: ["8-seo-trends-for-2026", "7-digital-marketing-trends-in-2026"],
  },
];
