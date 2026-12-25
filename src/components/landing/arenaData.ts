export type ArenaEntry = {
  id: string;
  name: string;
  rank: string;
  // Which light the figures were rendered with: warm or cold.
  light: "w" | "c";
  glow: string;
};

// Same arenas and ranks as constants/arenaStyles.ts in the app.
export const ARENAS: ArenaEntry[] = [
  { id: "hinterhof", name: "Hinterhof", rank: "Lifter", light: "w", glow: "#8a4a2c" },
  { id: "untergrund", name: "Untergrund", rank: "Grinder", light: "w", glow: "#6b3b1c" },
  { id: "rooftop", name: "Rooftop", rank: "Competitor", light: "c", glow: "#3c4152" },
  { id: "stadion", name: "Stadion", rank: "Champion", light: "c", glow: "#3f4f86" },
  { id: "kolosseum", name: "Kolosseum", rank: "Legend", light: "w", glow: "#96682f" },
];

// Example duel. Best weight of the month per exercise, like in the app.
export const DUEL_ROWS = [
  { name: "Bankdrücken", then: 75, now: 80 },
  { name: "Rudern", then: 93, now: 90 },
  { name: "Beinstrecker", then: 73, now: 79 },
];
