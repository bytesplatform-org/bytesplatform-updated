import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import ServicePage from "@/components/services/ServicePage";
import { getPageExplore } from "@/lib/internalLinks";
import { DENTON_PATH, dentonAreas, dentonContent } from "@/data/dentonContent";
import { breadcrumbs, faqPage, JsonLd, localService } from "@/lib/structuredData";

const { title, description } = dentonContent.meta;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: DENTON_PATH },
  openGraph: { images: [SHARE_IMAGE], title, description, url: DENTON_PATH },
};

export default async function Page() {
  const name = "AI & digital marketing in Denton, TX";
  const schema = [
    localService({ name, description, path: DENTON_PATH, areas: dentonAreas }),
    breadcrumbs([{ name, path: DENTON_PATH }]),
    faqPage(dentonContent.faqs),
  ].filter((item) => item !== null);
  return (
    <>
      <JsonLd data={schema} />
      <ServicePage content={dentonContent} indexed explore={await getPageExplore(DENTON_PATH)} />
    </>
  );
}
