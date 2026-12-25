"use client";

import { useRef } from "react";
import { useInView } from "./hooks";

export function RunnerIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.5 5.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M12.9 19.4l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3A7.3 7.3 0 0 0 22 13v-2a4.8 4.8 0 0 1-4.3-2.4l-1-1.6A2 2 0 0 0 15 6c-.3 0-.5.1-.8.1L9 8.3V13h2V9.6l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4M4 9a1 1 0 0 1 0-2h3v2H4m1-4a1 1 0 0 1 0-2h5v2H5M3 13a1 1 0 0 1 0-2h4v2H3z" />
    </svg>
  );
}

// Unlock goals from constants/ghostForms.ts in the app.
const FORMS = [
  { id: "siege3", goal: "120 Ghost Siege" },
  { id: "pr3", goal: "150 PRs" },
  { id: "streak3", goal: "40 Wochen Streak" },
  { id: "vol3", goal: "1.000 Tonnen" },
  { id: "goat", goal: "Rang GOAT" },
];

export default function GhostRace() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, 0.5);
  return (
    <div id="ghost" className="ghost">
      <div className="ghost__copy">
        <h3 className="ghost__title">Dein Ghost läuft mit.</h3>
        <p className="ghost__text">
          Er ist dein Stand vom letzten Training. Schlägst du ihn bei einer
          Übung, ziehst du vorbei. Schlägst du ihn oft genug, schaltest du neue
          Ghosts frei.
        </p>
      </div>
      <div ref={ref} className={"race" + (seen ? " is-seen" : "")} aria-hidden="true">
        <p className="race__status">
          <span>Trainiere gegen dein letztes Training</span>
          <span>Überholt!</span>
        </p>
        <div className="race__lane">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ghosts/start.svg" alt="" width={140} height={160} className="race__ghost" loading="lazy" />
          <span className="race__you">
            <RunnerIcon size={34} />
          </span>
        </div>
      </div>
      <ul className="ghost__forms">
        {FORMS.map(function (form) {
          return (
            <li key={form.id}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={"/ghosts/" + form.id + ".svg"} alt="" width={140} height={160} loading="lazy" />
              <span>{form.goal}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
