import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import { breadcrumbs, JsonLd } from "@/lib/structuredData";
import CareersPage from "@/components/careers/CareersPage";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Bytes Platform in Denton, Texas. Open roles in engineering, design, marketing and project management. Build the future with us.",
  alternates: { canonical: "/careers" },
  openGraph: { images: [SHARE_IMAGE],
    title: "Careers · Bytes Platform",
    description: "Innovate, collaborate and grow alongside a passionate team. See our open roles.",
    url: "/careers",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Careers", path: "/careers" }])} />
      <CareersPage />
    </>
  );
}
