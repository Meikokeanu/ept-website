export type Tone = {
  screen: string;
  bg: string;
  ink: string;
  muted: string;
  accent: string;
  onAccent: string;
};

export type Look = {
  id: string;
  name: string;
  swatch: string;
  // Seasons are shown in one mode only.
  light?: Tone;
  dark?: Tone;
};

const INK = "#1A1A1A";
const PAPER = "#EDE8E3";

function light(screen: string, bg: string, muted: string, accent: string): Tone {
  return { screen: "/screens/" + screen + ".webp", bg, ink: INK, muted, accent, onAccent: "#FFFFFF" };
}

function dark(screen: string, bg: string, muted: string, accent: string): Tone {
  return { screen: "/screens/" + screen + ".webp", bg, ink: PAPER, muted, accent, onAccent: bg };
}

// Gradients follow the app designs, muted and accent colors are the ones
// from constants/seasons.ts in the app.
export const APP_LOOKS: Look[] = [
  {
    id: "standard",
    name: "Standard",
    swatch: "linear-gradient(135deg, #EDE8E3 50%, #1A1A1A 50%)",
    light: light("home-light", "#EDE8E3", "#5F5B57", "#1A1A1A"),
    dark: dark("home-dark", "#1A1A1A", "#9A9A9A", "#EDE8E3"),
  },
  {
    id: "dune",
    name: "Düne",
    swatch: "linear-gradient(160deg, #E8B283, #F6E3C5)",
    light: light("design-dune-light", "#F5E0C2", "#6F543E", "#A85A38"),
    dark: dark("design-dune-dark", "#2A1C13", "#B5A595", "#E3B48F"),
  },
  {
    id: "sage",
    name: "Salbei",
    swatch: "linear-gradient(160deg, #BCD3BA, #EEF0DC)",
    light: light("design-sage-light", "#DDE7D2", "#4F5D53", "#445A48"),
    dark: dark("design-sage-dark", "#18221B", "#9DAEA1", "#B9D2BE"),
  },
  {
    id: "dusk",
    name: "Dämmerung",
    swatch: "linear-gradient(160deg, #D6C8EA, #F0CFD2)",
    light: light("design-dusk-light", "#EBD5DB", "#5E566B", "#4B3F6E"),
    dark: dark("design-dusk-dark", "#251B2E", "#A9A0BA", "#CDBDF2"),
  },
  {
    id: "cobalt",
    name: "Kobalt",
    swatch: "linear-gradient(160deg, #A79DF8, #D6DAFB)",
    light: light("design-cobalt-light", "#D3D1FB", "#4B557D", "#2A3FBB"),
    dark: dark("design-cobalt-dark", "#110F3D", "#9BA4CF", "#8596F7"),
  },
  {
    id: "lagoon",
    name: "Lagune",
    swatch: "linear-gradient(160deg, #C5EBE2, #ABD0EE)",
    light: light("design-lagoon-light", "#CFE3F2", "#456065", "#306C72"),
    dark: dark("design-lagoon-dark", "#0E1D33", "#93B0B4", "#8ADED1"),
  },
  {
    id: "ember",
    name: "Glut",
    swatch: "linear-gradient(160deg, #F5C9AE, #EBA0AC)",
    light: light("design-ember-light", "#F2CFD2", "#6E4F48", "#B14132"),
    dark: dark("design-ember-dark", "#2C101F", "#BD9A94", "#F09268"),
  },
];

export const SEASON_LOOKS: Look[] = [
  {
    id: "spring",
    name: "Frühling",
    swatch: "linear-gradient(160deg, #A8C3E8 45%, #526B4B 45%)",
    light: light("home-spring", "#F2F5EE", "#5B6857", "#526B4B"),
  },
  {
    id: "halloween",
    name: "Halloween",
    swatch: "linear-gradient(160deg, #E08A3C 45%, #2B1B3F 45%)",
    light: light("home-halloween", "#E9D5BE", "#5E5751", "#2B1B3F"),
  },
  {
    id: "winter",
    name: "Winter",
    swatch: "linear-gradient(160deg, #DEE6FD 45%, #0B101A 45%)",
    dark: dark("home-winter", "#0B101A", "#94A0B4", "#DEE6FD"),
  },
];

export const CARDS = [
  { id: "pump", name: "Pump" },
  { id: "chestday", name: "Chest Day" },
  { id: "winterarc", name: "Winter Arc" },
];
