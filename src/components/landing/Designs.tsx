"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { APP_LOOKS, CARDS, SEASON_LOOKS, type Look, type Tone } from "./designData";
import { StatusBar } from "./Phone";
import { useInView, useReducedMotion } from "./hooks";

const CARD_SPOTS = ["back", "mid", "front"];

function toneOf(look: Look, wantDark: boolean): Tone {
  return (wantDark ? look.dark || look.light : look.light || look.dark) as Tone;
}

export default function Designs() {
  const [look, setLook] = useState<Look>(APP_LOOKS[0]);
  const [wantDark, setWantDark] = useState(false);
  const [last, setLast] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const near = useInView(sectionRef, 0.15);

  const tone = toneOf(look, wantDark);
  const isDark = tone === look.dark;
  const bothModes = !!look.light && !!look.dark;

  // Load the other screens once the section is on screen, so switching is instant.
  useEffect(
    function () {
      if (!near) return;
      APP_LOOKS.concat(SEASON_LOOKS).forEach(function (l) {
        [l.light, l.dark].forEach(function (t) {
          if (t) new Image().src = t.screen;
        });
      });
    },
    [near],
  );

  function show(nextLook: Look, nextDark: boolean) {
    if (toneOf(nextLook, nextDark) !== tone) setLast(tone.screen);
    setLook(nextLook);
    setWantDark(nextDark);
  }

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const node = cardsRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
    node.style.setProperty("--ry", (x * 14).toFixed(2) + "deg");
  }

  function onLeave() {
    const node = cardsRef.current;
    if (!node) return;
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
  }

  function renderLook(l: Look) {
    const active = l.id === look.id;
    return (
      <button
        key={l.id}
        type="button"
        aria-pressed={active}
        className={"looks__btn" + (active ? " is-active" : "")}
        onClick={function () {
          show(l, wantDark);
        }}
      >
        <span className="looks__swatch" style={{ background: l.swatch }} aria-hidden="true" />
        {l.name}
      </button>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="designs"
      className={"designs" + (isDark ? " is-dark" : "")}
      aria-labelledby="designs-title"
      style={
        {
          "--s-bg": tone.bg,
          "--s-ink": tone.ink,
          "--s-muted": tone.muted,
          "--s-accent": tone.accent,
          "--s-on": tone.onAccent,
        } as CSSProperties
      }
    >
      <div className="wrap designs__grid">
        <div className="designs__copy">
          <h2 id="designs-title" className="h2">
            Dein Training. Dein Look.
          </h2>
          <p className="lead">
            Sechs App Designs, acht Saisons und 16 Designs für deine EPT Card.
            Alles liegt in deinem Spind.
          </p>
          <div className="seg seg--mode" role="group" aria-label="Hell oder dunkel">
            {[false, true].map(function (d) {
              return (
                <button
                  key={String(d)}
                  type="button"
                  aria-pressed={isDark === d}
                  disabled={!bothModes && isDark !== d}
                  className={"seg__btn" + (isDark === d ? " is-active" : "")}
                  onClick={function () {
                    show(look, d);
                  }}
                >
                  {d ? "Dunkel" : "Hell"}
                </button>
              );
            })}
          </div>
          <p className="looks__label">App Designs</p>
          <div className="looks" role="group" aria-label="App Design auswählen">
            {APP_LOOKS.map(renderLook)}
          </div>
          <p className="looks__label">Saisons, wechseln von allein</p>
          <div className="looks" role="group" aria-label="Saison auswählen">
            {SEASON_LOOKS.map(renderLook)}
          </div>
        </div>

        <div className="designs__phone">
          <div className={"phone phone--" + (isDark ? "dark" : "light")}>
            <div className="phone__screen">
              {last && last !== tone.screen ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={last} alt="" width={780} height={1688} className="designs__screen" />
              ) : null}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={tone.screen}
                src={tone.screen}
                alt={"EPT Startseite im Design " + look.name + (isDark ? ", dunkel" : ", hell")}
                width={780}
                height={1688}
                loading="lazy"
                className={"designs__screen" + (last ? " is-new" : "")}
              />
              <StatusBar />
              <span className="phone__island" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="designs__cards">
          <div ref={cardsRef} className="cards" onPointerMove={onMove} onPointerLeave={onLeave}>
            {CARDS.map(function (card, i) {
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={card.id}
                  src={"/screens/card-" + card.id + ".webp"}
                  alt={"EPT Card im Design " + card.name}
                  width={1070}
                  height={760}
                  loading="lazy"
                  className={"cards__card cards__card--" + CARD_SPOTS[i]}
                />
              );
            })}
          </div>
          <p className="designs__caption">
            Deine EPT Card zeigt Rang, Bestwerte und Streak. Ein Tipp und sie
            ist in deiner Story.
          </p>
        </div>
      </div>
    </section>
  );
}
