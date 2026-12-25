"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ARENAS, DUEL_ROWS } from "./arenaData";
import { useInView, useReducedMotion } from "./hooks";

const WINS = DUEL_ROWS.filter(function (row) {
  return row.now > row.then;
}).length;
const LOSSES = DUEL_ROWS.length - WINS;
const DONE = DUEL_ROWS.length + 1;

const MONTHS = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

function kg(value: number): string {
  return value.toLocaleString("de-DE") + " kg";
}

// step 0: before the duel. 1..n: that many exercises are revealed. n + 1: won.
type DuelProps = {
  step: number;
  now: string;
  then: string;
  onStart: () => void;
  onReset: () => void;
};

function Duel({ step, now, then, onStart, onReset }: DuelProps) {
  const won = step >= DONE;
  return (
    <div className="duel">
      <div className="duel__head">
        <p className="duel__title">Monatsduell</p>
        <p className="duel__vs">{now} gegen {then}</p>
      </div>
      <ul className="duel__rows">
        {DUEL_ROWS.map(function (row, i) {
          const shown = step > i;
          const better = row.now > row.then;
          return (
            <li
              key={row.name}
              className={"duel__row" + (shown ? " is-shown" : "") + (better ? " is-better" : "")}
            >
              <span className="duel__name">{row.name}</span>
              <span className="duel__then">{kg(row.then)}</span>
              <span className="duel__now">{shown ? kg(row.now) : "?"}</span>
            </li>
          );
        })}
      </ul>
      <p className="duel__result" aria-live="polite">
        {won
          ? "Gewonnen, " + WINS + " zu " + LOSSES + ". Du gehst aufs Podest."
          : "Wer hat die besseren Bestwerte?"}
      </p>
      <button
        type="button"
        className="duel__btn"
        disabled={step > 0 && !won}
        onClick={won ? onReset : onStart}
      >
        {won ? "Nochmal" : step > 0 ? "Duell läuft" : "Monatsduell starten"}
      </button>
    </div>
  );
}

export default function Arena() {
  const [active, setActive] = useState(1);
  const [step, setStep] = useState(0);
  const [month, setMonth] = useState(11);
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, 0.05);
  const reduced = useReducedMotion();
  const arena = ARENAS[active];
  const won = step >= DONE;
  const thenName = MONTHS[(month + 11) % 12];

  // The page is prerendered, so the visitor's month is set in the browser.
  useEffect(function () {
    setMonth(new Date().getMonth());
  }, []);

  useEffect(
    function () {
      if (step === 0 || step >= DONE) return;
      const id = window.setTimeout(
        function () {
          setStep(step + 1);
        },
        reduced ? 0 : 800,
      );
      return function () {
        window.clearTimeout(id);
      };
    },
    [step, reduced],
  );

  return (
    <section
      ref={ref}
      id="arena"
      className="arena"
      aria-labelledby="arena-title"
      style={{ "--a-glow": arena.glow } as CSSProperties}
    >
      <div className="wrap arena__grid">
        <div className="arena__copy">
          <h2 id="arena-title" className="h2">
            Du gegen dich selbst.
          </h2>
          <p className="lead">
            In deiner Arena steht dein stärkstes früheres Ich auf dem Podest.
            Jeden Monat kannst du es herausfordern, Übung für Übung. Sind deine
            Bestwerte besser, gehört der Platz dir.
          </p>
        </div>

        <div className={"stage" + (won ? " is-won" : "")}>
          <div className="stage__view">
            {ARENAS.map(function (a, i) {
              if (i !== active && !near) return null;
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={a.id}
                  src={"/arena/" + a.id + ".webp"}
                  alt={i === active ? "Arena " + a.name + " mit Podest in der Mitte" : ""}
                  width={880}
                  height={1100}
                  loading="lazy"
                  decoding="async"
                  className={"stage__bg" + (i === active ? " is-active" : "")}
                />
              );
            })}
            <span className="stage__shade" aria-hidden="true" />
            <span className="stage__shadow" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={"/arena/then-" + arena.light + ".webp"}
              alt="Dein früheres Ich auf dem Podest"
              width={257}
              height={640}
              loading="lazy"
              className="stage__fig stage__fig--then"
            />
            {near ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={"/arena/win-" + arena.light + ".webp"}
                alt=""
                width={363}
                height={640}
                className="stage__fig stage__fig--win"
              />
            ) : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={"/arena/you-" + arena.light + ".webp"}
              alt=""
              width={322}
              height={900}
              loading="lazy"
              className="stage__you"
            />
            <p className="stage__tag">
              <strong>{won ? "Du bist Champion" : "Dein Ich vom " + thenName}</strong>
              <span>auf dem Podest</span>
            </p>
          </div>
          <div className="stage__picker" role="group" aria-label="Arena auswählen">
            {ARENAS.map(function (a, i) {
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={i === active}
                  className={"stage__pick" + (i === active ? " is-active" : "")}
                  onClick={function () {
                    setActive(i);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={"/arena/" + a.id + "-sm.webp"} alt="" width={320} height={160} loading="lazy" />
                  <span className="stage__pick-name">{a.name}</span>
                  <span className="stage__pick-rank">ab {a.rank}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="arena__side">
          <Duel
            step={step}
            now={MONTHS[month]}
            then={thenName}
            onStart={function () {
              setStep(1);
            }}
            onReset={function () {
              setStep(0);
            }}
          />
          <dl className="arena__facts">
            <div>
              <dt>5 Arenen</dt>
              <dd>Vom Hinterhof bis ins Kolosseum. Jede verdienst du dir mit deinem Rang.</dd>
            </div>
            <div>
              <dt>42 Trophäen</dt>
              <dd>Für Siege, Rekorde und alles, was du durchgezogen hast.</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
