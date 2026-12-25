// Postal address and phone number for the legal pages. This repository is
// public, so the values live in the Netlify environment variables
// LEGAL_STREET, LEGAL_CITY and LEGAL_PHONE (server side only, read at build).
const street = (process.env.LEGAL_STREET || "").trim();
const city = (process.env.LEGAL_CITY || "").trim();
const phone = (process.env.LEGAL_PHONE || "").trim();

export type LegalLang = "de" | "en";

const hasAddress = street !== "" && city !== "";

const address: Record<LegalLang, string> = {
  de: hasAddress
    ? street + "\n" + city + "\nDeutschland"
    : "Eine ladungsfähige Postanschrift teilen wir dir auf Anfrage per E-Mail mit.",
  en: hasAddress
    ? street + "\n" + city + "\nGermany"
    : "We will send you a postal address for service on request by e-mail.",
};

const phoneLabel: Record<LegalLang, string> = { de: "Telefon: ", en: "Phone: " };

export function fillContact(text: string, lang: LegalLang = "de"): string {
  return text
    .split("{{ADDRESS}}")
    .join(address[lang])
    .split("{{PHONE}}")
    .join(phone ? phoneLabel[lang] + phone + "\n" : "");
}
