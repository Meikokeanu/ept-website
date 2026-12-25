import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy | EPT",
  description: "Privacy Policy of EPT.",
};

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" lang="en" otherHref="/datenschutz">
      <LegalDocument doc="privacy" lang="en" />
    </LegalPage>
  );
}
