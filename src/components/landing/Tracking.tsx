"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { RunnerIcon } from "./GhostRace";
import { StatusBar } from "./Phone";

// last: reps of the previous workout, only where today is better.
type SetRow = { kg: number; reps: number; last?: number };

const EXERCISES: { name: string; muscle: string; setting?: string; image: string; sets: SetRow[] }[] = [
  {
    name: "Butterfly (Maschine)",
    muscle: "Mittlere Brust",
    setting: "5",
    image: "/screens/ex-butterfly.webp",
    sets: [
      { kg: 107, reps: 9, last: 8 },
      { kg: 107, reps: 7, last: 6 },
    ],
  },
  {
    name: "Bauchmaschine",
    muscle: "Bauch",
    image: "/screens/ex-crunch.webp",
    sets: [
      { kg: 94, reps: 11, last: 10 },
      { kg: 94, reps: 9 },
    ],
  },
];

const REST = 120;

function clock(seconds: number): string {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ":" + (r < 10 ? "0" : "") + r;
}

function duration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const r = seconds % 60;
  return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}

// Fits the 390pt wide app screen into the phone frame at any size.
function useFitScale(ref: RefObject<HTMLDivElement | null>): number {
  const [scale, setScale] = useState(0.86);
  useEffect(
    function () {
      const node = ref.current;
      if (!node) return;
      const observer = new ResizeObserver(function (entries) {
        setScale(entries[0].contentRect.width / 390);
      });
      observer.observe(node);
      return function () {
        observer.disconnect();
      };
    },
    [ref],
  );
  return scale;
}

function WorkoutScreen() {
  const screenRef = useRef<HTMLDivElement>(null);
  const scale = useFitScale(screenRef);
  const [done, setDone] = useState<boolean[][]>([
    [false, false],
    [false, false],
  ]);
  const [rest, setRest] = useState<number | null>(null);
  const [restTotal, setRestTotal] = useState(REST);
  const [elapsed, setElapsed] = useState(7);

  useEffect(function () {
    const id = window.setInterval(function () {
      setElapsed(function (e) {
        return e + 1;
      });
      setRest(function (r) {
        if (r === null) return null;
        return r <= 1 ? null : r - 1;
      });
    }, 1000);
    return function () {
      window.clearInterval(id);
    };
  }, []);

  function toggle(ex: number, i: number) {
    const next = done.map(function (row) {
      return row.slice();
    });
    next[ex][i] = !next[ex][i];
    setDone(next);
    if (next[ex][i]) {
      setRest(REST);
      setRestTotal(REST);
    }
  }

  function adjust(delta: number) {
    if (rest === null) return;
    const value = Math.max(5, rest + delta);
    setRest(value);
    setRestTotal(Math.max(restTotal, value));
  }

  const resting = rest !== null;

  // Like the ghost race in the app: one step per exercise you are beating.
  const lead = EXERCISES.filter(function (ex, e) {
    return ex.sets.some(function (set, i) {
      return done[e][i] && set.last !== undefined && set.reps > set.last;
    });
  }).length;
  const started = done.some(function (row) {
    return row.some(Boolean);
  });
  const raceText =
    lead > 0
      ? lead === 1
        ? "Überholt! Du liegst bei 1 Übung vorn"
        : "Du liegst bei " + lead + " Übungen vorn"
      : started
        ? "Gleichauf mit deinem letzten Training"
        : "Trainiere gegen dein letztes Training";

  return (
    <div ref={screenRef} className="phone__screen app">
      <div className="app__canvas" style={{ transform: "scale(" + scale + ")" }}>
        <div className="app__head">
          <p className="app__title">Aktives Workout</p>
          <p className="app__day">Tag 1</p>
          <p className="app__meta">Dauer: {duration(elapsed)}</p>
          <p className="app__meta">Fertig um 19:00</p>
          <p className="app__meta app__locker">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="16" cy="8" r="5" />
              <path d="M12.3 11.7L3.5 20.5M6 18l2.5 2.5" strokeLinecap="round" />
            </svg>
            Spind 27
          </p>
          <div className="app__actions" aria-hidden="true">
            <span className="app__cancel">Abbrechen</span>
            <span className="app__finish">Workout beenden</span>
          </div>
        </div>

        <div className="app__race" aria-hidden="true">
          <p className={"app__race-text" + (lead > 0 ? " is-ahead" : "")}>{raceText}</p>
          <div className="app__lane">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ghosts/pr2.svg" alt="" width={140} height={160} className="app__lane-ghost" loading="lazy" />
            <span className="app__lane-you" style={{ transform: "translateX(" + lead * 46 + "px)" }}>
              <RunnerIcon size={20} />
            </span>
          </div>
        </div>

        <div className="app__list">
          {EXERCISES.map(function (ex, e) {
            return (
              <div key={ex.name} className="app__ex">
                <div className="app__ex-head">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ex.image} alt="" width={120} height={120} className="app__thumb" loading="lazy" />
                  <div className="app__ex-text">
                    <p className="app__ex-name">{ex.name}</p>
                    {ex.setting ? (
                      <p className="app__ex-muscle app__setting">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                          <path d="M3 6h9M17 6h4M3 12h3M11 12h10M3 18h9M17 18h4" />
                          <circle cx="14.5" cy="6" r="2.2" />
                          <circle cx="8.5" cy="12" r="2.2" />
                          <circle cx="14.5" cy="18" r="2.2" />
                        </svg>
                        {ex.setting}
                      </p>
                    ) : null}
                    <p className="app__ex-muscle">{ex.muscle}</p>
                  </div>
                  <span className="app__dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="app__cols" aria-hidden="true">
                  <span>Satz</span>
                  <span>
                    Letztes
                    <br />
                    Mal
                  </span>
                  <span>kg</span>
                  <span>Wdh</span>
                  <span />
                </div>
                {ex.sets.map(function (set, i) {
                  const on = done[e][i];
                  return (
                    <div key={i} className={"app__row" + (on ? " is-done" : "")}>
                      <span className="app__n">{i + 1}</span>
                      <span className="app__last">
                        {set.kg} x {set.last ?? set.reps}
                      </span>
                      <span className="app__cell">{set.kg}</span>
                      <span className="app__cell">{set.reps}</span>
                      <button
                        type="button"
                        className="app__check"
                        aria-pressed={on}
                        aria-label={ex.name + ", Satz " + (i + 1) + (on ? " abgehakt" : " abhaken")}
                        onClick={function () {
                          toggle(e, i);
                        }}
                      >
                        {on ? (
                          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
                            <path
                              d="M6 16l6 6L25 7"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        ) : (
                          <span className="app__ring" />
                        )}
                      </button>
                    </div>
                  );
                })}
                <p className="app__add" aria-hidden="true">
                  + Satz
                </p>
              </div>
            );
          })}
        </div>

        <div className={"app__timer" + (resting ? " is-on" : "")} aria-hidden={!resting}>
          <span className="app__time">{clock(rest ?? 0)}</span>
          <span className="app__bar">
            <span style={{ transform: "scaleX(" + (resting ? (rest ?? 0) / restTotal : 0) + ")" }} />
          </span>
          <button
            type="button"
            className="app__adj"
            tabIndex={resting ? 0 : -1}
            onClick={function () {
              adjust(-15);
            }}
          >
            -15
          </button>
          <button
            type="button"
            className="app__adj"
            tabIndex={resting ? 0 : -1}
            onClick={function () {
              adjust(15);
            }}
          >
            +15
          </button>
          <button
            type="button"
            className="app__close"
            tabIndex={resting ? 0 : -1}
            aria-label="Pausentimer schließen"
            onClick={function () {
              setRest(null);
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <StatusBar time="17:40" />
      <span className="phone__island" aria-hidden="true" />
    </div>
  );
}

const FACTS = [
  {
    title: "Letztes Mal steht immer daneben",
    text: "Gewicht und Wiederholungen aus deiner letzten Einheit sind schon eingetragen. Gleich geblieben? Ein Tipp.",
  },
  {
    title: "Der Pausentimer startet von selbst",
    text: "Mit Ton, Vibration und einer Mitteilung, falls dein Handy in der Tasche ist.",
  },
  {
    title: "Fertig um 19:00",
    text: "EPT rechnet mit und sagt dir, wann du durch bist. Auch deine Spindnummer und deine Geräteeinstellung merkt sich die App.",
  },
];

export default function Tracking() {
  return (
    <section id="tracking" className="tracking" aria-labelledby="tracking-title">
      <div className="wrap tracking__grid">
        <div className="tracking__copy">
          <h2 id="tracking-title" className="h2">
            <span className="h2__line">Satz eintragen.</span>
            <span className="h2__line">Haken dran.</span>
            <span className="h2__line">Weiter.</span>
          </h2>
          <p className="lead">
            Du bist zum Trainieren im Gym, nicht zum Tippen. Deshalb kostet
            ein Satz in EPT genau einen Tipp.
          </p>
          <ul className="facts">
            {FACTS.map(function (fact) {
              return (
                <li key={fact.title} className="facts__item">
                  <p className="facts__title">{fact.title}</p>
                  <p className="facts__text">{fact.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="tracking__demo">
          <div className="phone phone--light tracking__phone">
            <WorkoutScreen />
          </div>
          <p className="tracking__try">Hak einen Satz ab und zieh an deinem Ghost vorbei.</p>
        </div>
      </div>
    </section>
  );
}
