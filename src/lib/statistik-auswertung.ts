import { LIVE, LIVE_FENSTER_MS, redis, schluessel } from "@/lib/statistik";

// Liest die Tageszähler der Besucherstatistik für beliebige Tage zusammen.
// Genutzt von der Seite /statistik und vom Monatsbericht.

export const LISTEN = [
  "seiten",
  "einstieg",
  "herkunft",
  "geraet",
  "browser",
  "system",
  "land",
  "stadt",
  "stunden",
  "ereignisse",
  "bilder",
  "bildaktion",
] as const;
export type Liste = (typeof LISTEN)[number];
export type Eintrag = { name: string; wert: number };

export const zahl = (n: number) => n.toLocaleString("de-DE");

const laender = new Intl.DisplayNames(["de"], { type: "region" });

export function landName(code: string): string {
  if (code === "??") return "Unbekannt";
  try {
    return laender.of(code) ?? code;
  } catch {
    return code;
  }
}

export const BILDAKTIONEN: Record<string, string> = {
  rechtsklick: "Rechtsklick",
  ziehen: "Mit der Maus gezogen",
  "lang-gedrueckt": "Lange gedrückt (Handy/Tablet)",
};

function paare(roh: unknown): Eintrag[] {
  if (!Array.isArray(roh)) return [];
  const liste: Eintrag[] = [];
  for (let i = 0; i + 1 < roh.length; i += 2) liste.push({ name: String(roh[i]), wert: Number(roh[i + 1]) });
  return liste.sort((a, b) => b.wert - a.wert);
}

/** Alle Tage eines Kalendermonats als JJJJ-MM-TT (monat 1–12) */
export function tageImMonat(jahr: number, monat: number): string[] {
  const anzahl = new Date(Date.UTC(jahr, monat, 0)).getUTCDate();
  const mm = String(monat).padStart(2, "0");
  return Array.from({ length: anzahl }, (_, i) => `${jahr}-${mm}-${String(i + 1).padStart(2, "0")}`);
}

export async function ladeDaten(tage: string[]) {
  const k = (art: string) => tage.map((t) => schluessel(t, art));
  const befehle: (string | number)[][] = [
    ["MGET", ...k("aufrufe")],
    ["MGET", ...k("besuche")],
    ["PFCOUNT", ...k("besucher")],
    ["ZCOUNT", LIVE, Date.now() - LIVE_FENSTER_MS, "+inf"],
    ...LISTEN.map((art) => ["ZUNION", tage.length, ...k(art), "WITHSCORES"]),
    ...tage.map((t) => ["PFCOUNT", schluessel(t, "besucher")]),
  ];
  const r = await redis(befehle);
  if (!r) return null;

  const aufrufeJeTag = (r[0] as (string | null)[]).map((v) => Number(v ?? 0));
  const besucheJeTag = (r[1] as (string | null)[]).map((v) => Number(v ?? 0));
  const listen = Object.fromEntries(LISTEN.map((art, i) => [art, paare(r[4 + i])])) as Record<Liste, Eintrag[]>;
  const besucherJeTag = r.slice(4 + LISTEN.length).map((v) => Number(v ?? 0));

  return {
    tage,
    aufrufeJeTag,
    besucherJeTag,
    aufrufe: aufrufeJeTag.reduce((a, b) => a + b, 0),
    besuche: besucheJeTag.reduce((a, b) => a + b, 0),
    besucher: Number(r[2] ?? 0),
    live: Number(r[3] ?? 0),
    listen,
  };
}

export type StatistikDaten = NonNullable<Awaited<ReturnType<typeof ladeDaten>>>;
