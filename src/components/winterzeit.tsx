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
      <p className="container-px mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2 gap-y-0.5 py-2 text-center text-[13px] leading-snug">
        <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
        <strong className="font-semibold">{FERIEN_TEXT}.</strong>
        <span className="text-white/85">{WIEDER_DA} Frohe Weihnachten und einen guten Rutsch!</span>
      </p>
    </div>
  );
}

// feste, nicht zufällige Werte, damit Server und Browser gleich rendern
const FLOCKEN = Array.from({ length: 28 }, (_, i) => ({
  links: (i * 37) % 100,
  groesse: 4 + ((i * 7) % 6),
  dauer: 9 + ((i * 5) % 9),
  verzoegerung: -((i * 3.7) % 16),
  drift: ((i % 5) - 2) * 18,
  deckkraft: 0.45 + ((i * 11) % 5) / 10,
}));

export function Schneefall() {
  if (!useWinterzeit()) return null;
  return (
    <div className="schneefall pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {FLOCKEN.map((f, i) => (
        <span
          key={i}
          className="schneeflocke"
          style={
            {
              left: `${f.links}%`,
              width: f.groesse,
              height: f.groesse,
              opacity: f.deckkraft,
              animationDuration: `${f.dauer}s`,
              animationDelay: `${f.verzoegerung}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
