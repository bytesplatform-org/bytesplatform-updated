import type { ServiceContent } from "./serviceContent";

/** Cities around the Denton office, used on the page and in its structured data. */
export const dentonAreas = [
  "Denton",
  "Lewisville",
  "Flower Mound",
  "Corinth",
  "Argyle",
  "Lake Dallas",
  "Little Elm",
  "Aubrey",
  "Krum",
  "Sanger",
  "Frisco",
  "McKinney",
  "Plano",
  "Dallas",
  "Fort Worth",
];

export const DENTON_PATH = "/ai-digital-marketing-denton-tx";

/** Local landing page for AI and digital marketing in Denton, Texas. */
export const dentonContent: ServiceContent = {
  slug: "ai-digital-marketing-denton-tx",
  meta: {
    title: "AI & Digital Marketing Agency in Denton, TX | Bytes Platform",
    description:
      "AI and digital marketing agency in Denton, TX: SEO, AI search visibility, paid ads, social media, websites and AI automation for North Texas.",
  },
  hero: {
    title: ["AI & digital marketing", "in Denton, Texas"],
    intro:
      "Bytes Platform is an AI and digital marketing agency based at 2809 Joshua Street in Denton, Texas. One team handles SEO, AI search visibility, paid ads, social media, websites and AI automation for businesses across Denton County and Dallas-Fort Worth.",
  },
  statement:
    "Most local businesses juggle a web designer, an SEO freelancer and an ad agency. We bring the website, the marketing and the AI under one roof, so every part works toward the same goal: more customers.",
  labels: { statement: "Why one team", offer: "What we do", highlights: "Why Denton businesses choose us", process: "How we work", faq: "FAQ" },
  offer: {
    heading: "AI and digital marketing services in Denton",
    body: "Pick one service or combine them. Each one is planned around the customers you want to reach in North Texas.",
    items: [
      { title: "SEO and local SEO", body: "Technical SEO, content and Google Business Profile work that helps you show up when people in Denton and nearby cities search for what you sell.", tags: ["Google Business Profile", "Local citations", "Technical SEO"] },
      { title: "AI search visibility", body: "Answer-first content, structured data and FAQ markup that make it easier for ChatGPT, Gemini, Perplexity and Google AI Overviews to understand and cite your business.", tags: ["AEO", "GEO", "Structured data"] },
      { title: "Paid advertising", body: "Google Ads, Microsoft Ads, Meta and LinkedIn campaigns with GA4 and conversion tracking, so you can see which ads bring in calls and leads.", tags: ["Google Ads", "Meta ads", "Conversion tracking"] },
      { title: "Social media marketing", body: "Content calendars, posts and short-form video for Facebook, Instagram and LinkedIn, made by our team in formats each platform rewards." },
      { title: "Websites and apps", body: "Fast, mobile-first websites and apps built to turn visitors into enquiries, with the SEO foundations in place from day one." },
      { title: "AI automation and chatbots", body: "Website chatbots, AI agents and automated follow-up that answer customers at any hour and pass qualified leads straight to your team." },
    ],
  },
  highlights: {
    heading: "Why Denton businesses choose Bytes Platform",
    items: [
      { title: "A Denton company", body: "Our office is at 2809 Joshua Street in Denton, so you're working with a North Texas business that knows the local market." },
      { title: "Marketing and AI under one roof", body: "We build AI products ourselves, so the AI tools in your marketing are set up by people who understand how they work." },
      { title: "Measured on leads, not likes", body: "Every campaign is tracked with GA4, conversion events and call tracking, and reported in plain language." },
    ],
  },
  process: {
    heading: "How we work",
    steps: [
      { title: "Audit", body: "We review your website, search rankings, Google Business Profile, ads and how AI assistants describe your business today." },
      { title: "Plan", body: "We agree on goals, target customers and the channels that fit them, then set out what we'll do first." },
      { title: "Build and launch", body: "We fix the foundations, create the content and campaigns, and set up tracking before anything goes live." },
      { title: "Report and improve", body: "You get regular reports on traffic, leads and visibility, and we move effort toward what's working." },
    ],
  },
  faqs: [
    { q: "Where is Bytes Platform located?", a: "Our office is at 2809 Joshua Street, Denton, TX 76209, in the Dallas-Fort Worth area. You can reach us through the contact page or by phone at (833) 323-0371." },
    { q: "Which areas around Denton do you serve?", a: `We work with businesses in ${dentonAreas.slice(0, -1).join(", ")} and ${dentonAreas[dentonAreas.length - 1]}, across the wider Dallas-Fort Worth area and throughout the United States.` },
    { q: "What does an AI marketing agency do?", a: "An AI marketing agency uses AI alongside traditional digital marketing: it optimizes your content to appear in AI answers, uses AI to speed up content and reporting, and automates tasks like lead follow-up with chatbots and AI agents." },
    { q: "Can you help my business show up in ChatGPT and Google AI Overviews?", a: "Yes. AI search visibility work covers answer-first content, structured data, FAQ sections and consistent business information across your website and listings, which helps AI tools understand and recommend your business." },
    { q: "Do you manage Google Business Profiles for Denton businesses?", a: "Yes. Local SEO includes setting up and optimizing your Google Business Profile, choosing the right categories, keeping your details consistent across directories and building a steady flow of reviews." },
    { q: "Can one team build our website and run our marketing?", a: "Yes. Our web development and marketing teams work together, so your site is built for search and conversions from the start and your campaigns send traffic to pages designed to turn it into leads." },
    { q: "How do I get started?", a: "Tell us about your business and goals through our contact page. We'll review where you stand today and recommend the services that fit." },
  ],
  cta: {
    heading: "Ready to grow your Denton business",
    body: "Tell us where you want to be found, and we'll map out how to get there.",
  },
};
