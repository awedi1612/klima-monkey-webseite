"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Art = "rechtsklick" | "ziehen" | "lang-gedrueckt";

// Je Seitenaufruf jedes Bild nur einmal melden
const schonGemeldet = new Set<string>();

function melden(bild: string, art: Art) {
  if (schonGemeldet.has(bild)) return;
  schonGemeldet.add(bild);
  const daten = JSON.stringify({ bild, art, seite: window.location.pathname });
  if (!navigator.sendBeacon?.("/api/bildmeldung", daten)) {
    fetch("/api/bildmeldung", { method: "POST", body: daten, keepalive: true }).catch(() => {});
  }
}

/**
 * Umrahmt ein eigenes Foto: zeigt einen ©-Vermerk und beim Versuch, das Bild zu speichern
 * (Rechtsklick, Ziehen, langes Drücken), einen Urheberrechtshinweis. Das Speichern wird nicht blockiert.
 */
export function GeschuetztesBild({ bild, children }: { bild: string; children: ReactNode }) {
  const [hinweis, setHinweis] = useState(false);
  const ausblenden = useRef<ReturnType<typeof setTimeout> | null>(null);
  const druck = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (ausblenden.current) clearTimeout(ausblenden.current);
      if (druck.current) clearTimeout(druck.current);
    },
    []
  );

  function ausloesen(art: Art) {
    setHinweis(true);
    if (ausblenden.current) clearTimeout(ausblenden.current);
    ausblenden.current = setTimeout(() => setHinweis(false), 6000);
    melden(bild, art);
  }

  function druckEnde() {
    if (druck.current) clearTimeout(druck.current);
    druck.current = null;
  }

  return (
    <div
      className="absolute inset-0"
      onContextMenu={() => ausloesen("rechtsklick")}
      onDragStart={() => ausloesen("ziehen")}
      // iOS zeigt beim langen Drücken kein contextmenu-Ereignis, deshalb selbst messen
      onTouchStart={() => {
        druckEnde();
        druck.current = setTimeout(() => ausloesen("lang-gedrueckt"), 600);
      }}
      onTouchEnd={druckEnde}
      onTouchMove={druckEnde}
      onTouchCancel={druckEnde}
    >
      {children}
      <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/45 px-1.5 py-0.5 text-[10px] font-medium text-white/90">
        © Klima-Monkey
      </span>
      {hinweis && (
        <div
          role="status"
          className="absolute inset-x-3 bottom-3 rounded-xl bg-black/80 p-3 text-xs leading-relaxed text-white shadow-lg"
        >
          <strong className="block">© Klima-Monkey – urheberrechtlich geschützt</strong>
          Dieses Foto zeigt eine Anlage aus unseren Projekten. Eine Verwendung ist nur mit unserer
          schriftlichen Zustimmung erlaubt. Anfragen gern an info@klima-monkey.de.
        </div>
      )}
    </div>
  );
}
