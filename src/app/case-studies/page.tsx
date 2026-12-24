import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { breadcrumbs, JsonLd } from "@/lib/structuredData";
import CaseStudiesPage from "@/components/casestudies/CaseStudiesPage";

const title = "Case Studies & Live Demos | Bytes Platform";
const description =
  "How we built BytesGov for federal contractors and BytesBilling for UAE e-invoicing. Read the case studies, then try each platform in a live demo.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/case-studies" },
  openGraph: { images: [SHARE_IMAGE], title, description, url: "/case-studies" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Case Studies", path: "/case-studies" }])} />
      <CaseStudiesPage />
    </>
  );
}
