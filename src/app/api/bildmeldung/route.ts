import { after, NextResponse, type NextRequest } from "next/server";
import { referenzen } from "@/lib/referenzen";
import { redis, schluessel, SITZUNG_COOKIE, tag } from "@/lib/statistik";

// Zählt, wenn jemand ein Referenzfoto per Rechtsklick, Ziehen oder langem Drücken speichern will.
// Gespeichert werden nur Tageszähler je Foto und je Aktion in der Besucherstatistik; sie erscheinen
// in /statistik und im Monatsbericht. Keine IP-Adressen, kein Verlauf einzelner Besucher.

const ARTEN = ["rechtsklick", "ziehen", "lang-gedrueckt"] as const;
const BILDER = new Set<string>(referenzen.map((r) => r.bild));

// Gegen künstliches Hochzählen: je IP höchstens 5 Meldungen in 10 Minuten und jedes Bild je IP nur
// einmal pro Stunde (nur im Arbeitsspeicher dieses Servers, die IP wird nicht gespeichert)
const FENSTER_MS = 10 * 60 * 1000;
const GRENZE = 5;
const BILD_SPERRE_MS = 60 * 60 * 1000;
const zeiten = new Map<string, number[]>();
const gemeldet = new Map<string, number>();

function zulassen(ip: string, bild: string): boolean {
  const jetzt = Date.now();
  if (zeiten.size > 5000) zeiten.clear();
  if (gemeldet.size > 5000) gemeldet.clear();

  const schluesselBild = `${ip}|${bild}`;
  const zuletzt = gemeldet.get(schluesselBild);
  if (zuletzt && jetzt - zuletzt < BILD_SPERRE_MS) return false;

  const liste = (zeiten.get(ip) ?? []).filter((t) => jetzt - t < FENSTER_MS);
  if (liste.length >= GRENZE) return false;
  liste.push(jetzt);
  zeiten.set(ip, liste);
  gemeldet.set(schluesselBild, jetzt);
  return true;
}

export async function POST(request: NextRequest) {
  let daten: Record<string, unknown>;
  try {
    // sendBeacon schickt den Text ggf. als text/plain, deshalb selbst parsen
    daten = JSON.parse(await request.text());
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const bild = String(daten.bild ?? "");
  const art = ARTEN.find((a) => a === daten.art);
  if (!BILDER.has(bild) || !art) return new NextResponse(null, { status: 400 });

  // Eigene Aufrufe (angemeldet in der Statistik) nicht zählen, wie bei den Seitenaufrufen
  if (request.cookies.has(SITZUNG_COOKIE)) return new NextResponse(null, { status: 204 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
  if (!zulassen(ip, bild)) return new NextResponse(null, { status: 204 });

  const t = tag();
  after(() =>
    redis([
      ["ZINCRBY", schluessel(t, "bilder"), 1, bild],
      ["ZINCRBY", schluessel(t, "bildaktion"), 1, art],
    ])
  );

  return new NextResponse(null, { status: 204 });
}
