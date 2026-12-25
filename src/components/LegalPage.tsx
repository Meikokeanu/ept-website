import type { ReactNode } from "react";
import Link from "next/link";
import "@/app/landing.css";
import SiteNav from "@/components/landing/SiteNav";
import SiteFooter from "@/components/landing/SiteFooter";

type LegalPageProps = {
  title: string;
  lang?: "de" | "en";
  // Path of the same page in the other language.
  otherHref: string;
  children: ReactNode;
};

export default function LegalPage({ title, lang = "de", otherHref, children }: LegalPageProps) {
  return (
    <div className="landing">
      <SiteNav />
      <main className="legal">
        <article className="legal__article" lang={lang}>
          <h1 className="legal__title">{title}</h1>
          <p className="legal__updated">
            <Link href={otherHref} hrefLang={lang === "de" ? "en" : "de"} lang={lang === "de" ? "en" : "de"} style={{ textDecoration: "underline" }}>
              {lang === "de" ? "Read in English" : "Auf Deutsch lesen"}
            </Link>
          </p>
          <div className="legal__body">{children}</div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
