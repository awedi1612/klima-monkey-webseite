"use client";

import { useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";

// Betriebsferien 2026/27 – nach dem Ende blenden sich Hinweis und Schnee von selbst aus
const FERIEN_TEXT = "Betriebsferien vom 21.12.2026 bis 06.01.2027";
const WIEDER_DA = "Ab dem 07.01.2027 sind wir wieder für Sie da.";
const ENDE = new Date("2027-01-07T00:00:00+01:00");

const nieAendern = () => () => {};
const istWinterzeit = () => Date.now() < ENDE.getTime();
// Beim Bauen auf dem Server: anzeigen; im Browser zählt das echte Datum
const serverWert = () => true;

function useWinterzeit() {
  return useSyncExternalStore(nieAendern, istWinterzeit, serverWert);
}

export function BetriebsferienBanner() {
  if (!useWinterzeit()) return null;
  return (
    <div className="winter-banner relative z-[51] text-white">
      <Kugeln seite="links" />
      <Kugeln seite="rechts" />
      <p className="mx-auto px-16 sm:px-20 flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 py-2 text-center text-[13px] leading-snug">
        <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
        <strong className="font-semibold">{FERIEN_TEXT}.</strong>
        <span className="text-white/85">{WIEDER_DA} Frohe Weihnachten und einen guten Rutsch!</span>
      </p>
    </div>
  );
}

// Weihnachtskugeln oben links und rechts: auf kleinen Bildschirmen kurz im Balken,
// ab 2xl hängen sie in den freien Rand neben dem Menü
const KUGELN = [
  { farbe: "#c8102e", faden: "h-1 2xl:h-8", groesse: "h-4 w-4 2xl:h-7 2xl:w-7", takt: "3.4s" },
  { farbe: "#d4a017", faden: "h-3 2xl:h-16", groesse: "h-3.5 w-3.5 2xl:h-6 2xl:w-6", takt: "4.1s" },
  { farbe: "#3dc617", faden: "h-0.5 2xl:h-4", groesse: "h-4 w-4 2xl:h-8 2xl:w-8", takt: "3.8s" },
];

function Kugeln({ seite }: { seite: "links" | "rechts" }) {
  const reihe = seite === "links" ? KUGELN : [...KUGELN].reverse();
  return (
    <div
      className={`pointer-events-none absolute top-0 flex items-start gap-2 2xl:gap-4 ${
        seite === "links" ? "left-2 2xl:left-6" : "right-2 2xl:right-6"
      }`}
      aria-hidden="true"
    >
      {reihe.map((k, i) => (
        <div
          key={i}
          className="kugel-schwingen flex flex-col items-center"
          style={{ animationDuration: k.takt, animationDelay: `${-i * 0.9}s` }}
        >
          <span className={`w-px bg-amber-200/80 ${k.faden}`} />
          <span className="h-1 w-1.5 rounded-t-sm bg-gradient-to-b from-zinc-200 to-zinc-400 2xl:h-1.5 2xl:w-2" />
          <span
            className={`rounded-full shadow-md ${k.groesse}`}
            style={{
              background: `radial-gradient(circle at 32% 30%, rgba(255,255,255,0.85) 0 12%, ${k.farbe} 45%, color-mix(in srgb, ${k.farbe} 60%, #000) 100%)`,
            }}
          />
        </div>
      ))}
    </div>
  );
}

// feste, nicht zufällige Werte, damit Server und Browser gleich rendern
const FLOCKEN = Array.from({ length: 28 }, (_, i) => ({
  links: (i * 37) % 100,
  groesse: 10 + ((i * 7) % 13),
  dauer: 9 + ((i * 5) % 9),
  verzoegerung: -((i * 3.7) % 16),
  drift: ((i % 5) - 2) * 18,
  deckkraft: 0.55 + ((i * 11) % 5) / 10,
  drehung: (i % 2 ? 1 : -1) * (120 + ((i * 13) % 4) * 60),
}));

// ein Arm mit Verästelungen, sechsmal gedreht = Schneekristall
function FlockenVorlage() {
  return (
    <svg width="0" height="0" className="absolute">
      <defs>
        <g id="flocken-arm">
          <path d="M0 0V-10M0 -4.5L-2.6 -7M0 -4.5L2.6 -7M0 -7.5L-1.8 -9.3M0 -7.5L1.8 -9.3" />
        </g>
        <symbol id="flocke" viewBox="-11 -11 22 22">
          <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
            {[0, 60, 120, 180, 240, 300].map((w) => (
              <use key={w} href="#flocken-arm" transform={`rotate(${w})`} />
            ))}
          </g>
        </symbol>
      </defs>
    </svg>
  );
}

export function Schneefall() {
  if (!useWinterzeit()) return null;
  return (
    <div className="schneefall pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      <FlockenVorlage />
      {FLOCKEN.map((f, i) => (
        <svg
          key={i}
          className="schneeflocke"
          width={f.groesse}
          height={f.groesse}
          style={
            {
              left: `${f.links}%`,
              opacity: f.deckkraft,
              animationDuration: `${f.dauer}s`,
              animationDelay: `${f.verzoegerung}s`,
              "--drift": `${f.drift}px`,
              "--drehung": `${f.drehung}deg`,
            } as React.CSSProperties
          }
        >
          <use href="#flocke" />
        </svg>
      ))}
    </div>
  );
}
