import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { notFound } from "next/navigation";
import ServicePage from "@/components/services/ServicePage";
import { getPageExplore } from "@/lib/internalLinks";
import { serviceContent } from "@/data/serviceContent";
import { serviceLinks, type ServiceSlug } from "@/data/services";
import { breadcrumbs, faqPage, JsonLd, service } from "@/lib/structuredData";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceLinks.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => serviceContent[slug as ServiceSlug];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const content = find((await params).slug);
  if (!content) return {};
  const url = `/services/${content.slug}`;
  return {
    title: { absolute: content.meta.title },
    description: content.meta.description,
    alternates: { canonical: url },
    openGraph: { images: [SHARE_IMAGE], title: content.meta.title, description: content.meta.description, url },
  };
}

export default async function Page({ params }: Props) {
  const content = find((await params).slug);
  if (!content) notFound();
  const path = `/services/${content.slug}`;
  const name = serviceLinks.find((link) => link.slug === content.slug)?.label ?? content.hero.title.join(" ");
  const schema = [
    service({ name, description: content.meta.description, path }),
    breadcrumbs([{ name, path }]),
    faqPage(content.faqs),
  ].filter((item) => item !== null);
  return (
    <>
      <JsonLd data={schema} />
      <ServicePage content={content} indexed explore={await getPageExplore(path)} />
    </>
  );
}
