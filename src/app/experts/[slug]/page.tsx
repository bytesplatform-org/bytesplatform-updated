import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogShell from "@/components/blog/BlogShell";
import ExpertPage from "@/components/experts/ExpertPage";
import { expertPath, visibleExperts } from "@/data/experts";
import { getAllPosts } from "@/lib/blog";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { breadcrumbs, JsonLd, profilePage } from "@/lib/structuredData";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return visibleExperts.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => visibleExperts.find((expert) => expert.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const expert = find((await params).slug);
  if (!expert) return {};
  const { title, description } = expert.meta;
  const url = expertPath(expert.slug);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "profile", images: [SHARE_IMAGE], title, description, url },
    ...(expert.draft && { robots: { index: false, follow: false } }),
  };
}

export default async function Page({ params }: Props) {
  const expert = find((await params).slug);
  if (!expert) notFound();
  const written = expert.articles ?? [];
  const articles = written.length ? (await getAllPosts()).filter((post) => written.includes(post.slug)) : [];
  const path = expertPath(expert.slug);
  return (
    <>
      <JsonLd
        data={[
          profilePage({
            path,
            name: expert.name,
            jobTitle: expert.role,
            description: expert.intro,
            image: expert.photo?.src,
            knowsAbout: expert.expertise,
            sameAs: [expert.linkedin, ...(expert.otherProfiles ?? []).map(({ href }) => href)].filter((href) => href !== undefined),
          }),
          breadcrumbs([{ name: "About", path: "/about" }, { name: expert.name, path }]),
        ]}
      />
      <BlogShell>
        <ExpertPage expert={expert} articles={articles} />
      </BlogShell>
    </>
  );
}
