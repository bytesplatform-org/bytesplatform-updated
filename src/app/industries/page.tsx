import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import IndustriesPage from "@/components/industries/IndustriesPage";

export const metadata: Metadata = {
  title: { absolute: "Industry-Specific Software Development | Bytes Platform" },
  description:
    "Industry-specific software development for federal contractors, retail, banking and health: custom software development by industry. Explore your sector.",
  alternates: { canonical: "/industries" },
  openGraph: { images: [SHARE_IMAGE],
    title: "Industry-Specific Software Development | Bytes Platform",
    description:
      "Industry-specific software development for federal contractors, retail, banking and health: custom software development by industry. Explore your sector.",
    url: "/industries",
  },
};

export default function Page() {
  return <IndustriesPage />;
}
