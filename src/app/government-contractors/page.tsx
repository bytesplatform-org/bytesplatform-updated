import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import GovContractorsPage from "@/components/govcon/GovContractorsPage";
import { faqs } from "@/data/govcon";
import { breadcrumbs, faqPage, JsonLd } from "@/lib/structuredData";

const title = "Section 508 Government Websites & Portals | Bytes Platform";
const description =
  "Accessible, secure websites, portals, CRMs and ERPs for government agencies and contractors, delivered with Section 508 and security evidence.";

// Rebuilt daily so the server-rendered countdown (shown without JavaScript) stays current.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/government-contractors" },
  openGraph: { images: [SHARE_IMAGE], title, description, url: "/government-contractors" },
};

export default function Page() {
  const schema = [breadcrumbs([{ name: "Government Contractors", path: "/government-contractors" }]), faqPage(faqs)].filter((item) => item !== null);
  return (
    <>
      <JsonLd data={schema} />
      <GovContractorsPage />
    </>
  );
}
