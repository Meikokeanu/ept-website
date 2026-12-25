import legalDe from "@/content/legal.de";
import legalEn from "@/content/legal.en";
import websitePrivacyDe from "@/content/website-privacy.de";
import websitePrivacyEn from "@/content/website-privacy.en";
import { fillContact, type LegalLang } from "@/content/contact";

type DocKey = "privacy" | "terms" | "imprint";

type Section = { id: string; title: string; body: string; sub: boolean };

// Sections about the TestFlight test phase. The App Store build of the app
// hides them, and so does the website. Testers still see them in the TestFlight app.
const SHOW_TEST_PHASE = false;
const TEST_PHASE_SECTIONS: Record<DocKey, string[]> = {
  privacy: ["8_1"],
  terms: ["1_1"],
  imprint: [],
};

const URL_PATTERN = /(https:\/\/[^\s]+[^\s.,;:)])/g;

function withLinks(line: string) {
  return line.split(URL_PATTERN).map(function (part, i) {
    if (i % 2 === 0) return part;
    return (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" style={{ overflowWrap: "anywhere", textDecoration: "underline" }}>
        {part}
      </a>
    );
  });
}

// Same texts and order as the app (i18n/legal.de.ts and legal.en.ts in the app repo, copied 1:1).
function sectionsOf(doc: Record<string, string>, lang: LegalLang): Section[] {
  const out: Section[] = [];
  Object.keys(doc).forEach(function (key) {
    const match = key.match(/^section(.+)Title$/);
    if (!match) return;
    const id = match[1];
    out.push({
      id: id,
      title: doc[key],
      body: fillContact(doc["section" + id + "Body"] || "", lang),
      sub: id.indexOf("_") !== -1,
    });
  });
  return out;
}

function Body({ text }: { text: string }) {
  if (!text.trim()) return null;
  const paragraphs = text.split("\n\n");
  return (
    <>
      {paragraphs.map(function (para, i) {
        const lines = para.split("\n");
        return (
          <p key={i} className="legal__p">
            {lines.map(function (line, j) {
              return (
                <span key={j}>
                  {j > 0 ? <br /> : null}
                  {withLinks(line)}
                </span>
              );
            })}
          </p>
        );
      })}
    </>
  );
}

export default function LegalDocument({ doc, lang = "de" }: { doc: DocKey; lang?: LegalLang }) {
  const data = (lang === "en" ? legalEn : legalDe)[doc] as Record<string, string>;
  let sections = sectionsOf(data, lang);
  if (doc === "privacy") sections = sections.concat(sectionsOf(lang === "en" ? websitePrivacyEn : websitePrivacyDe, lang));
  if (!SHOW_TEST_PHASE) {
    sections = sections.filter(function (section) {
      return TEST_PHASE_SECTIONS[doc].indexOf(section.id) === -1;
    });
  }
  return (
    <>
      {data.updated ? <p className="legal__updated">{data.updated}</p> : null}
      {sections.map(function (section) {
        return (
          <section key={section.id} className={"legal__section" + (section.sub ? " legal__section--sub" : "")}>
            {section.sub ? (
              <h3 className="legal__h3">{section.title}</h3>
            ) : (
              <h2 className="legal__h2">{section.title}</h2>
            )}
            <Body text={section.body} />
          </section>
        );
      })}
    </>
  );
}
