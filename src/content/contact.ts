// Postal address and phone number for the legal pages. This repository is
// public, so the values live in the Netlify environment variables
// LEGAL_STREET, LEGAL_CITY and LEGAL_PHONE (server side only, read at build).
const street = (process.env.LEGAL_STREET || "").trim();
const city = (process.env.LEGAL_CITY || "").trim();
const phone = (process.env.LEGAL_PHONE || "").trim();

const address =
  street && city
    ? street + "\n" + city + "\nDeutschland"
    : "Eine ladungsfähige Postanschrift teilen wir dir auf Anfrage per E-Mail mit.";

export function fillContact(text: string): string {
  return text
    .split("{{ADDRESS}}")
    .join(address)
    .split("{{PHONE}}")
    .join(phone ? "Telefon: " + phone + "\n" : "");
}
