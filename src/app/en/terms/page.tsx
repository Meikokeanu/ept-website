import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import LegalDocument from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Use | EPT",
  description: "Terms of Use of EPT.",
};

export default function Page() {
  return (
    <LegalPage title="Terms of Use" lang="en" otherHref="/nutzungsbedingungen">
      <LegalDocument doc="terms" lang="en" />
    </LegalPage>
  );
}
