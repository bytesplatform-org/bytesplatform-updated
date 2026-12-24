import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { breadcrumbs, companyPage, JsonLd } from "@/lib/structuredData";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Bytes Platform in Denton, Texas. Tell us about your website, app, SEO, marketing or AI project. Call 833-323-0371 or send us a message.",
  alternates: { canonical: "/contact" },
  openGraph: { images: [SHARE_IMAGE], title: "Contact · Bytes Platform", url: "/contact" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={[companyPage("ContactPage", { name: "Contact", path: "/contact" }), breadcrumbs([{ name: "Contact", path: "/contact" }])]} />
      <ContactPage />
    </>
  );
}
