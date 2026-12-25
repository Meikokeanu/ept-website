"use client";

import { useEffect, useRef, useState } from "react";
import GhostRace from "./GhostRace";
import { useInView, useReducedMotion } from "./hooks";

const ROWS = [
  { name: "Seitheben am Kabel", from: "9 × 9", to: "14 × 8 pro Seite", pct: 52 },
  { name: "T-Bar Rudern", from: "35 × 6", to: "48 × 6", pct: 37 },
  { name: "Bankdrücken", from: "70 × 6", to: "80 × 7", pct: 17 },
];

function useCountUp(target: number, run: boolean, duration = 1400): number {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(
    function () {
      if (!run) return;
      if (reduced) {
        setValue(target);
        return;
      }
      let frame = 0;
      const start = performance.now();
      function step(now: number) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(target * eased));
        if (t < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
      return function () {
        cancelAnimationFrame(frame);
      };
    },
    [run, target, duration, reduced],
  );
  return value;
}

function Row({ row, run, delay }: { row: (typeof ROWS)[number]; run: boolean; delay: number }) {
  const [go, setGo] = useState(false);
  useEffect(
    function () {
      if (!run) return;
      const id = window.setTimeout(function () {
        setGo(true);
      }, delay);
      return function () {
        window.clearTimeout(id);
      };
    },
    [run, delay],
  );
  const value = useCountUp(row.pct, go);
  return (
    <li className="vj__row">
      <div>
        <p className="vj__name">{row.name}</p>
        <p className="vj__sets">
          {row.from} <span aria-hidden="true">→</span>
          <span className="sr-only"> auf </span> {row.to}
        </p>
      </div>
      <div className="vj__gain">
        <p className="vj__pct">+{value} %</p>
        <p className="vj__since">seit Beginn</p>
      </div>
    </li>
  );
}

export default function PastYou() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, 0.35);

  return (
    <section id="past-you" className="pastyou" aria-labelledby="pastyou-title">
      <div className="wrap pastyou__grid">
        <div className="pastyou__copy">
          <h2 id="pastyou-title" className="h2">
            Dein früheres Ich hat die Messlatte gelegt.
          </h2>
          <p className="lead">
            Nach jedem Training siehst du genau, wo du stärker geworden bist.
            Nicht im Vergleich zu irgendwem, sondern zu dir vor ein paar Wochen.
          </p>
        </div>

        <div ref={ref} className={"vj" + (seen ? " is-seen" : "")}>
          <p className="vj__label">Vorher und jetzt</p>
          <ul className="vj__list">
            {ROWS.map(function (row, i) {
              return <Row key={row.name} row={row} run={seen} delay={i * 220} />;
            })}
          </ul>
        </div>

        <GhostRace />
      </div>
    </section>
  );
}
