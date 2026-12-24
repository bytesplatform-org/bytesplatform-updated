import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import LegalPage from "@/components/legal/LegalPage";
import PrivacyContent, { subtitle } from "@/components/legal/PrivacyContent";

const description =
  "Our Privacy Policy governs how Bytes Platform collects, uses, maintains, and discloses information collected from users.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { images: [SHARE_IMAGE], title: "Privacy Policy · Bytes Platform", description, url: "/privacy-policy" },
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" subtitle={subtitle}>
      <PrivacyContent />
    </LegalPage>
  );
}
