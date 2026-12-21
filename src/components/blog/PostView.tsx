import { Fragment } from "react";
import ActionPill from "@/components/ui/ActionPill";
import { postLinks } from "@/data/internalLinks";
import { site } from "@/data/site";
import { breadcrumbs, faqPage, JsonLd, postFaqs } from "@/lib/structuredData";
import GoogleSourceButton from "@/components/ui/GoogleSourceButton";
import heroFoot from "@/components/ui/HeroFoot.module.css";
import { categoryLabel, formatDate, imageUrl, postHeadings, readingMinutes, type Post, type PostSummary } from "@/lib/blog";
import PostBody from "./PostBody";
import PostCard from "./PostCard";
import PostToc from "./PostToc";
import styles from "./Blog.module.css";

/** Where each blog category's readers go next: the service the post supports. */
const categoryService: Record<string, { href: string; name: string }> = {
  WEB: { href: "/services/web", name: "web development services" },
  APP: { href: "/services/app", name: "app development services" },
  SEO: { href: "/services/seo", name: "SEO services" },
  MARKETING: { href: "/services/marketing", name: "digital marketing services" },
  "ADVANCED SERVICES": { href: "/services/advanced-services", name: "AI, cloud and data services" },
};

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className={styles.wordSlot}><span data-word className={styles.word}>{word}</span></span>
        </Fragment>
      ))}
    </>
  );
}

export default function PostView({ post, related }: { post: Post; related: PostSummary[] }) {
  const headings = postHeadings(post.body);
  const service = categoryService[post.category ?? ""];
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: `${site.url}/blogs/${post.slug}`,
    image: post.detailImage ? imageUrl(post.detailImage, 1200) : undefined,
    author: { "@type": "Organization", name: site.name, url: site.url, sameAs: [site.social.linkedin] },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <article>
      <JsonLd
        data={[
          articleLd,
          breadcrumbs([{ name: "Blog", path: "/blogs" }, { name: post.title, path: `/blogs/${post.slug}` }]),
          ...[faqPage(postFaqs(post.body))].filter((item) => item !== null),
        ]}
      />

      <header id="top" className={styles.postHero}>
        <div className={heroFoot.topRow}>
          <a data-hero-fade href="/blogs" className={styles.back}><span aria-hidden>←</span> All articles</a>
          <div data-hero-fade><GoogleSourceButton /></div>
        </div>
        <p data-hero-fade className={styles.meta}>
          {post.category && <span>{categoryLabel(post.category)}</span>}
          <span>{formatDate(post.date)}</span>
          <span>{readingMinutes(post)} min read</span>
        </p>
        <h1 data-hero-title className={styles.postTitle}><Words text={post.title} /></h1>
        {post.excerpt && <p data-hero-fade className={styles.postLead}>{post.excerpt}</p>}
      </header>

      {post.detailImage && (
        <div data-hero-fade className={styles.postMedia}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imageUrl(post.detailImage, 2000)} alt={post.detailImageAlt ?? post.imageAlt ?? ""} />
        </div>
      )}

      <div className={styles.postBody}>
        <aside className={styles.postAside}>
          <div className={styles.postAsideSticky}>
            {headings.length > 1 && <PostToc headings={headings} />}
            <div className={styles.postAbout}>
              <p className={styles.label}>Written by</p>
              <p>{site.name}</p>
              <p className={styles.label}>Need help with this?</p>
              <ActionPill href="/contact" label="Talk to us" />
            </div>
          </div>
        </aside>
        <div>
          <PostBody body={post.body} links={postLinks[post.slug]} />
          <aside className={styles.postCta} aria-label="Work with Bytes Platform">
            <p className={styles.label}>Next step</p>
            <p className={styles.postCtaTitle}>Want this handled for your business?</p>
            <p className={styles.postCtaText}>
              {site.name} helps small and mid-size businesses put ideas like these into practice
              {service ? <>, from strategy to launch. See how our <a href={service.href}>{service.name}</a> work, or tell us what you need.</> : <>. Tell us what you need.</>}
            </p>
            <ActionPill href="/contact" label="Talk to us" />
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className={styles.section}>
          <div className={styles.listHead}>
            <h2 className={styles.h2}>Keep reading</h2>
            <a href="/blogs" className={styles.readMore}>All articles <span aria-hidden>→</span></a>
          </div>
          <div className={styles.grid}>
            {related.map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </section>
      )}
    </article>
  );
}
