import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Legal Notice | EPT",
  description: "Legal Notice of EPT.",
};

export default function Page() {
  return (
    <LegalPage title="Legal Notice" lang="en" otherHref="/impressum">
      <LegalDocument doc="imprint" lang="en" />
    </LegalPage>
  );
}
