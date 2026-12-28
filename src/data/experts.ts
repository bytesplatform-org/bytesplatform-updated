import type { ServiceSlug } from "./services";

/**
 * The people behind Bytes Platform, one profile page each at /experts/<slug>.
 *
 * To add someone: copy the sample below, fill it in, put the photo in
 * public/experts/ and leave `draft` out. The page, its schema and its sitemap
 * entry all come from this list. Run `npm run sitemap:dates` afterwards.
 */
export type Expert = {
  /** The page address: /experts/<slug>. Don't change it once the page is live. */
  slug: string;
  name: string;
  /** Job title, as it should read on the page and in Google. */
  role: string;
  /** Portrait, 4:5, at least 1000px wide. Without one the page shows initials. */
  photo?: { src: string; alt: string };
  /** One or two sentences beside the photo, about 30 to 50 words. */
  intro: string;
  /** The full bio, one entry per paragraph, about 150 words in total. */
  bio: string[];
  /** What they know best, 3 to 6 short phrases. */
  expertise: string[];
  /** Degrees, certifications, awards. Only ones that can be proven. */
  credentials?: { title: string; detail: string }[];
  /** The services they work on, linked from the page. */
  services: ServiceSlug[];
  /** Slugs of the blog posts they wrote. */
  articles?: string[];
  linkedin?: string;
  /** Other public profiles that are theirs (GitHub, a personal site). */
  otherProfiles?: { label: string; href: string }[];
  meta: { title: string; description: string };
  /** Drafts show in development and on Vercel previews only: never on the live site. */
  draft?: boolean;
};

export const experts: Expert[] = [
  {
    slug: "sample-profile",
    name: "Sample Name",
    role: "Job title",
    intro:
      "Placeholder: one or two sentences on what this person does here, who they help and how long they have done it. Aim for 30 to 50 words, written in the third person.",
    bio: [
      "Placeholder, first paragraph: what they are responsible for at Bytes Platform, and the kind of projects and clients they work with day to day.",
      "Placeholder, second paragraph: where their experience comes from. Earlier roles, industries and the work they are known for, with real facts a reader could check.",
      "Placeholder, third paragraph: how they like to work, or something personal that helps a client know who they will be talking to.",
    ],
    expertise: ["First area of expertise", "Second area of expertise", "Third area of expertise", "Fourth area of expertise"],
    credentials: [
      { title: "Degree or certification", detail: "Who issued it, and the year" },
      { title: "Another certification", detail: "Who issued it, and the year" },
    ],
    services: ["web-mobile-app-development", "ai-automation", "crm-erp-systems"],
    articles: ["recruitment-process-outsourcing"],
    linkedin: "https://www.linkedin.com/",
    meta: {
      title: "Sample Name, Job Title | Bytes Platform",
      description: "Placeholder: who this person is, what they do at Bytes Platform and what they specialise in, in about 150 characters.",
    },
    draft: true,
  },
];

export const expertPath = (slug: string) => `/experts/${slug}`;

/** Profiles that are live. Only these go in the sitemap. */
export const publishedExperts = experts.filter((expert) => !expert.draft);

const showDrafts = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

/** Profiles this build serves: the live ones, plus drafts outside production. */
export const visibleExperts = showDrafts ? experts : publishedExperts;
