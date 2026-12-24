import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import LegalPage from "@/components/legal/LegalPage";
import RefundContent, { subtitle } from "@/components/legal/RefundContent";

const description =
  "Review refund policy for digital services, subscriptions, and SEO projects. Learn about eligibility, non-refundable items, and cancellation terms.";

export const metadata: Metadata = {
  title: "Refund Policy",
  description,
  alternates: { canonical: "/refund-policy" },
  openGraph: { images: [SHARE_IMAGE], title: "Refund Policy · Bytes Platform", description, url: "/refund-policy" },
};

export default function Page() {
  return (
    <LegalPage title="Refund Policy" subtitle={subtitle}>
      <RefundContent />
    </LegalPage>
  );
}
