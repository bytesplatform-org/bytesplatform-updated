import { Fragment } from "react";
import PostCard from "@/components/blog/PostCard";
import blog from "@/components/blog/Blog.module.css";
import ActionPill from "@/components/ui/ActionPill";
import type { Expert } from "@/data/experts";
import { serviceLinks } from "@/data/services";
import type { PostSummary } from "@/lib/blogFormat";
import styles from "./ExpertPage.module.css";

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className={blog.wordSlot}><span data-word className={blog.word}>{word}</span></span>
        </Fragment>
      ))}
    </>
  );
}

const initials = (name: string) => {
  const words = name.split(" ").filter(Boolean);
  return [words[0], words.length > 1 ? words[words.length - 1] : ""].map((word) => word?.[0] ?? "").join("");
};

/** One team member's profile. Everything on it comes from src/data/experts.ts. */
export default function ExpertPage({ expert, articles }: { expert: Expert; articles: PostSummary[] }) {
  const firstName = expert.name.split(" ")[0];
  const services = expert.services.flatMap((slug) => serviceLinks.filter((link) => link.slug === slug));
  const profiles = [...(expert.linkedin ? [{ label: "LinkedIn", href: expert.linkedin }] : []), ...(expert.otherProfiles ?? [])];

  return (
    <article>
      <header id="top" className={styles.hero}>
        <div className={styles.heroText}>
          <a data-hero-fade href="/about" className={blog.back}><span aria-hidden>←</span> About us</a>
          <div className={styles.heroMain}>
            <p data-hero-fade className={blog.label}>{expert.role}</p>
            <h1 data-hero-title className={styles.name}><Words text={expert.name} /></h1>
            <p data-hero-fade className={styles.intro}>{expert.intro}</p>
            <div data-hero-fade className={styles.actions}>
              <ActionPill href="/contact" label="Talk to us" />
              {profiles.map((profile) => (
                <a key={profile.href} href={profile.href} target="_blank" rel="noreferrer" className={styles.profileLink}>
                  {profile.label} <span aria-hidden>↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>
        </div>
        <div data-hero-fade className={styles.photo}>
          {expert.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={expert.photo.src} alt={expert.photo.alt} fetchPriority="high" />
          ) : (
            <span aria-hidden className={styles.initials}>{initials(expert.name)}</span>
          )}
        </div>
      </header>

      <section className={styles.section}>
        <h2 className={blog.h2}>About {firstName}</h2>
        <div className={styles.bio}>
          {expert.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={blog.h2}>Expertise</h2>
        <ul className={styles.rows}>
          {expert.expertise.map((item) => <li key={item} className={styles.expertise}>{item}</li>)}
        </ul>
      </section>

      {!!expert.credentials?.length && (
        <section className={styles.section}>
          <h2 className={blog.h2}>Credentials</h2>
          <ul className={styles.rows}>
            {expert.credentials.map((item) => (
              <li key={item.title} className={styles.credential}>
                <span>{item.title}</span>
                <span className={styles.credentialDetail}>{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {services.length > 0 && (
        <section className={styles.section}>
          <h2 className={blog.h2}>Works on</h2>
          <ul className={styles.rows}>
            {services.map((service) => (
              <li key={service.slug}>
                <a href={`/services/${service.slug}`} className={styles.service}>
                  {service.label} <span aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {articles.length > 0 && (
        <section className={blog.section}>
          <div className={blog.listHead}>
            <h2 className={blog.h2}>Written by {firstName}</h2>
            <a href="/blogs" className={blog.readMore}>All articles <span aria-hidden>→</span></a>
          </div>
          <div className={blog.grid}>
            {articles.map((post) => <PostCard key={post.slug} post={post} />)}
          </div>
        </section>
      )}
    </article>
  );
}
