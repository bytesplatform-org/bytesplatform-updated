import { site } from "@/data/site";
import type { Post } from "@/lib/blogFormat";

/**
 * Schema.org structured data shared by the page templates. Search engines and
 * AI assistants read it to tell what a page offers, where it sits in the site
 * and which questions it answers.
 */

type Json = Record<string, unknown>;
type Faq = { readonly q: string; readonly a: string };

/** A JSON-LD script tag. `<` is escaped so page text can never close the tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Identifies the company described in full in the root layout, so other schemas can point to it. */
export const ORG_ID = `${site.url}/#organization`;

export const provider = { "@type": "Organization", "@id": ORG_ID, name: site.name, legalName: site.legalName, url: site.url };

/** The About or Contact page, whose subject is the company itself. */
export function companyPage(type: "AboutPage" | "ContactPage", { name, path }: { name: string; path: string }): Json {
  const url = `${site.url}${path}`;
  return { "@context": "https://schema.org", "@type": type, "@id": url, url, name, mainEntity: { "@id": ORG_ID } };
}

/** A team member's profile page: who they are, what they know, and that they work here. */
export function profilePage(person: {
  path: string;
  name: string;
  jobTitle: string;
  description: string;
  image?: string;
  knowsAbout: string[];
  sameAs: string[];
}): Json {
  const url = `${site.url}${person.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url,
    url,
    name: person.name,
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#person`,
      name: person.name,
      jobTitle: person.jobTitle,
      description: person.description,
      url,
      image: person.image ? new URL(person.image, site.url).toString() : undefined,
      knowsAbout: person.knowsAbout,
      sameAs: person.sameAs.length ? person.sameAs : undefined,
      worksFor: provider,
    },
  };
}

/** FAQPage for the questions a page shows, or null when it shows none. */
export function faqPage(faqs: readonly Faq[]): Json | null {
  const items = faqs.filter((faq) => faq.q.trim() && faq.a.trim());
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.q.trim(),
      acceptedAnswer: { "@type": "Answer", text: faq.a.trim() },
    })),
  };
}

/** BreadcrumbList from the home page down to this page. Paths are site-relative. */
export function breadcrumbs(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** Service offered by Bytes Platform, for a service page. */
export function service({ name, description, path }: { name: string; description: string; path: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${site.url}${path}`,
    areaServed: { "@type": "Country", name: "United States" },
    provider,
  };
}

/** A Bytes Platform software product, for a product page. No price: the pages don't list one. */
export function softwareApplication({ name, description, path }: { name: string; description: string; path: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: `${site.url}${path}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    publisher: provider,
  };
}

const FAQ_HEADING = /\b(faqs?|frequently asked|questions)\b/i;

/**
 * The question-and-answer pairs in a post's FAQ section: the H3s under an H2
 * such as "FAQs" or "Frequently Asked Questions", each answered by the text up
 * to the next heading. Questions without an answer are left out.
 */
export function postFaqs(body: Post["body"]): Faq[] {
  const lines: { level: number; text: string }[] =
    body.kind === "portable"
      ? body.blocks
          .filter((block) => block._type === "contentBlock" || block._type === "block")
          .map((block) => ({
            level: block.style === "h2" ? 2 : block.style === "h3" ? 3 : block.style?.match(/^h[1456]$/) ? 1 : 0,
            text: (block.children ?? []).map((child) => child.text ?? "").join("").trim(),
          }))
      : body.text.split("\n").map((raw) => {
          const heading = raw.match(/^(#{1,6})\s+(.*)$/);
          return heading
            ? { level: heading[1].length === 2 ? 2 : heading[1].length === 3 ? 3 : 1, text: heading[2].trim() }
            : { level: 0, text: raw.replace(/^\s*[-*]\s+/, "").replace(/\*\*/g, "").trim() };
        });

  const faqs: Faq[] = [];
  let inSection = false;
  let current: { q: string; a: string[] } | null = null;
  const flush = () => {
    if (current && current.a.length) faqs.push({ q: current.q, a: current.a.join(" ") });
    current = null;
  };

  for (const line of lines) {
    if (line.level === 2 || line.level === 1) {
      flush();
      inSection = line.level === 2 && FAQ_HEADING.test(line.text);
    } else if (!inSection) {
      continue;
    } else if (line.level === 3) {
      flush();
      if (line.text.endsWith("?")) current = { q: line.text, a: [] };
    } else if (current && line.text) {
      current.a.push(line.text);
    }
  }
  flush();
  return faqs;
}
