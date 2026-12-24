import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { breadcrumbs, companyPage, JsonLd } from "@/lib/structuredData";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: { absolute: "About Bytes Platform | Texas Digital Transformation Company" },
  description:
    "Meet Bytes Platform, a Texas-based digital transformation company building web, app, AI and CRM platforms for clients across the US. Get to know us.",
  alternates: { canonical: "/about" },
  openGraph: { images: [SHARE_IMAGE],
    title: "About Bytes Platform | Texas Digital Transformation Company",
    description:
      "Meet Bytes Platform, a Texas-based digital transformation company building web, app, AI and CRM platforms for clients across the US. Get to know us.",
    url: "/about",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={[companyPage("AboutPage", { name: "About", path: "/about" }), breadcrumbs([{ name: "About", path: "/about" }])]} />
      <AboutPage />
    </>
  );
}
