"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Meldet jeden Seitenaufruf an /api/statistik. Setzt keine Cookies und speichert nichts im Browser.
export function StatistikZaehler() {
  const pfad = usePathname();
  const erster = useRef(true);

  useEffect(() => {
    if (!pfad || pfad.startsWith("/statistik")) return;
    const einstieg = erster.current;
    erster.current = false;
    const daten: Record<string, unknown> = { p: pfad };
    if (einstieg) {
      daten.e = 1;
      daten.r = document.referrer;
      daten.u = new URLSearchParams(window.location.search).get("utm_source") ?? "";
    }
    const text = JSON.stringify(daten);
    try {
      if (!navigator.sendBeacon?.("/api/statistik", text)) {
        fetch("/api/statistik", { method: "POST", body: text, keepalive: true }).catch(() => {});
      }
    } catch {}
  }, [pfad]);

  return null;
}
