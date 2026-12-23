import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import EInvoicingPage from "@/components/einvoicing/EInvoicingPage";
import { faqs } from "@/data/einvoicing";
import { breadcrumbs, faqPage, JsonLd } from "@/lib/structuredData";

export const metadata: Metadata = {
  title: { absolute: "UAE E-Invoicing: 2027 Deadlines, Rules & ERP Readiness" },
  description:
    "UAE e-invoicing starts 1 Jan 2027 for AED 50M+ firms. Check UAE e-invoicing requirements, PINT AE and ASP deadlines, then get your ERP ready with us.",
  alternates: { canonical: "/e-invoicing" },
  openGraph: { images: [SHARE_IMAGE],
    title: "UAE E-Invoicing: 2027 Deadlines, Rules & ERP Readiness",
    description:
      "UAE e-invoicing starts 1 Jan 2027 for AED 50M+ firms. Check UAE e-invoicing requirements, PINT AE and ASP deadlines, then get your ERP ready with us.",
    url: "/e-invoicing",
  },
};

export default function Page() {
  const schema = [breadcrumbs([{ name: "UAE E-Invoicing", path: "/e-invoicing" }]), faqPage(faqs)].filter((item) => item !== null);
  return (
    <>
      <JsonLd data={schema} />
      <EInvoicingPage />
    </>
  );
}
