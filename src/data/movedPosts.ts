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
  "what-is-api-first-development-2026-guide": "api-first-development",
  "what-are-the-7-cs-of-website-design-in-2026": "7-cs-of-website-design",
  "biggest-marketing-problem-2026-guide": "biggest-marketing-problem",
  "website-development-roadmap-in-2026-guide": "website-development-roadmap",
  "why-choose-flutter-for-mobile-app-development-in-2026": "flutter-for-mobile-app-development",
  "why-website-speed-matters-more-than-ever-in-2026": "why-website-speed-matters",
  "seo-vs-geo-what-matters-in-2026": "seo-vs-geo",
  "why-invest-in-ai-app-development-in-2026": "ai-app-development",
  "how-to-optimize-for-voice-seo-search-in-2026": "voice-search-seo",
  "how-marketers-are-spending-in-2026": "how-marketers-are-spending",
  "8-top-web-development-trends-in-2026": "web-development-trends",
  "best-wordpress-plugins-small-business-websites-2026": "wordpress-plugins-small-business",
  "digital-marketing-roi-measuring-success-2026": "measuring-digital-marketing-roi",
  "ai-in-app-development-statistics-2026": "ai-in-app-development-statistics",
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
