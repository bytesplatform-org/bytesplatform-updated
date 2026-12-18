/**
 * Blog posts whose address changed. next.config.ts turns both lists into
 * permanent redirects, so old links and search rankings carry over.
 *
 * renamedPosts: the same post at a new address. The post keeps its old slug
 * in Sanity; src/lib/blog.ts serves it under the new one, so nothing has to
 * be changed in the CMS (changing the slug there to the new one also works).
 *
 * retiredPosts: a post that was unpublished in favour of another one. Its old
 * address forwards to the post that replaced it.
 */
export const renamedPosts: Record<string, string> = {
  "10-local-seo-factors-2025": "local-seo-factors",
  "10-strategies-to-improve-digital-marketing-roi-in-2025": "digital-marketing-roi-strategies",
  "7-cyber-security-solutions-for-businesses-2025": "cybersecurity-solutions",
  "ways-to-improve-your-website-page-load-speed-in-2025": "page-load-speed",
  "how-to-build-a-strong-brand-community-2025": "brand-community",
  "how-to-build-an-augmented-reality-app-in-2025": "augmented-reality-app",
  "top-5-mobile-app-development-trends-2026": "mobile-app-development-trends",
  "8-seo-trends-for-2026": "seo-trends",
  "7-digital-marketing-trends-in-2026": "digital-marketing-trends",
};

export const retiredPosts: Record<string, string> = {
  "what-is-omnichannel-marketing": "what-is-omni-channel-marketing",
  "top-mobile-app-development-trends-2025": "mobile-app-development-trends",
  "how-ai-is-changing-seo": "how-does-ai-impact-seo-strategies",
  "artificial-intelligence-transforming-search-optimization": "how-does-ai-impact-seo-strategies",
  "what-ai-means-for-seo-in-2026": "how-does-ai-impact-seo-strategies",
  "predictions-future-ai-search-2026": "seo-trends",
  "ai-cant-replace-humans-in-seo": "why-you-need-more-than-ai-to-still-win-at-seo",
  "8-top-digital-marketing-trends-2026": "digital-marketing-trends",
};
