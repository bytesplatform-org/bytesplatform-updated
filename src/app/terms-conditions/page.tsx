import type { Metadata } from "next";
import { SHARE_IMAGE } from "@/lib/shareImage";
import LegalPage from "@/components/legal/LegalPage";
import TermsContent, { subtitle } from "@/components/legal/TermsContent";

const description =
  "Review the official Terms & Conditions of Bytes Platform. Understand your rights, responsibilities, and our policies before using our services.";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description,
  alternates: { canonical: "/terms-conditions" },
  openGraph: { images: [SHARE_IMAGE], title: "Terms & Conditions · Bytes Platform", description, url: "/terms-conditions" },
};

export default function Page() {
  return (
    <LegalPage title="Terms & Conditions" subtitle={subtitle}>
      <TermsContent />
    </LegalPage>
  );
}
