import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// Eigene Besucherstatistik ohne Cookies beim Besucher. Daten liegen in Upstash Redis
// (über den Vercel-Marktplatz angelegt; Vercel setzt KV_REST_API_URL/KV_REST_API_TOKEN).
// Gespeichert werden nur Zähler je Tag. IP-Adressen werden nie gespeichert: Für die Zahl
// der Besucher wird ein Hash aus IP, Browserkennung und Tag in ein HyperLogLog gezählt,
// aus dem sich die Einzelwerte nicht zurückgewinnen lassen.

const REDIS_URL = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? "";
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? "";

export const statistikBereit = Boolean(REDIS_URL && REDIS_TOKEN);

type Befehl = (string | number)[];

/** Mehrere Redis-Befehle in einem Aufruf. Liefert null, wenn Redis fehlt oder nicht antwortet. */
export async function redis(befehle: Befehl[]): Promise<unknown[] | null> {
  if (!statistikBereit || befehle.length === 0) return null;
  try {
    const antwort = await fetch(`${REDIS_URL}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
      body: JSON.stringify(befehle),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!antwort.ok) {
      console.error(`Statistik: Redis antwortete mit ${antwort.status}`);
      return null;
    }
    const daten = (await antwort.json()) as { result?: unknown; error?: string }[];
    return daten.map((d) => d.result ?? null);
  } catch (error) {
    console.error("Statistik: Redis nicht erreichbar:", error);
    return null;
  }
}

const tagFormat = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" });
const stundeFormat = new Intl.DateTimeFormat("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", hourCycle: "h23" });

/** Datum in deutscher Zeit als JJJJ-MM-TT */
export function tag(datum = new Date()): string {
  return tagFormat.format(datum);
}

export function stunde(datum = new Date()): string {
  return (stundeFormat.formatToParts(datum).find((t) => t.type === "hour")?.value ?? "00").padStart(2, "0");
}

/** Die letzten n Tage (heute zuletzt) */
export function letzteTage(n: number): string[] {
  const tage: string[] = [];
  for (let i = n - 1; i >= 0; i--) tage.push(tag(new Date(Date.now() - i * 86400000)));
  return [...new Set(tage)];
}

export const schluessel = (t: string, art: string) => `st:${t}:${art}`;
export const LIVE = "st:live";
export const LIVE_FENSTER_MS = 5 * 60 * 1000;

function geheimnis(): string {
  return process.env.STATISTIK_GEHEIMNIS ?? process.env.STATISTIK_PASSWORT ?? "";
}

/** Anonymer Tageswert für die Besucherzählung (ändert sich täglich, nicht umkehrbar) */
export function besucherHash(ip: string, browser: string, t: string): string {
  return createHash("sha256").update(`${geheimnis()}|${t}|${ip}|${browser}`).digest("hex").slice(0, 16);
}

/** Zählt ein Ereignis (z. B. abgeschickte Anfrage). Fehler werden verschluckt. */
export async function zaehleEreignis(name: string): Promise<void> {
  await redis([["ZINCRBY", schluessel(tag(), "ereignisse"), 1, name]]);
}

// ---------- Anmeldung für die Auswertung ----------

export const SITZUNG_COOKIE = "km-statistik";
export const SITZUNG_TAGE = 30;

function sitzungsSchluessel(): Buffer {
  return createHash("sha256").update(`statistik-sitzung|${process.env.STATISTIK_PASSWORT ?? ""}`).digest();
}

export function passwortRichtig(eingabe: string): boolean {
  const soll = process.env.STATISTIK_PASSWORT ?? "";
  if (!soll) return false;
  const a = createHash("sha256").update(eingabe).digest();
  const b = createHash("sha256").update(soll).digest();
  return timingSafeEqual(a, b);
}

export function neueSitzung(): string {
  const ablauf = Date.now() + SITZUNG_TAGE * 86400000;
  const signatur = createHmac("sha256", sitzungsSchluessel()).update(String(ablauf)).digest("hex");
  return `${ablauf}.${signatur}`;
}

export function sitzungGueltig(wert: string | undefined): boolean {
  if (!wert || !process.env.STATISTIK_PASSWORT) return false;
  const [ablauf, signatur] = wert.split(".");
  if (!ablauf || !signatur || Number(ablauf) < Date.now()) return false;
  const soll = createHmac("sha256", sitzungsSchluessel()).update(ablauf).digest();
  const ist = Buffer.from(signatur, "hex");
  return ist.length === soll.length && timingSafeEqual(ist, soll);
}
