import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import BlogShell from "@/components/blog/BlogShell";
import BlogIndex from "@/components/blog/BlogIndex";
import { getAllPosts } from "@/lib/blog";
import { breadcrumbs, JsonLd } from "@/lib/structuredData";

// Matches BLOG_REVALIDATE: refresh from Sanity at most every 20 minutes.
export const revalidate = 1200;

export const metadata: Metadata = {
  title: "Blog Insights on Web, SEO, Apps & Marketing",
  description:
    "Guides and insights from Bytes Platform on web development, SEO, mobile apps, digital marketing and AI, written for growing businesses.",
  alternates: { canonical: "/blogs" },
  openGraph: { images: [SHARE_IMAGE], title: "Blog · Bytes Platform", url: "/blogs" },
};

export default async function Page() {
  const posts = await getAllPosts();
  return (
    <BlogShell>
      <JsonLd data={breadcrumbs([{ name: "Blog", path: "/blogs" }])} />
      <BlogIndex posts={posts} />
    </BlogShell>
  );
}
