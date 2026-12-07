import { after, NextResponse } from "next/server";
import { referenzen } from "@/lib/referenzen";

// Meldet per n8n eine Mail an info@, wenn jemand ein Referenzfoto per Rechtsklick, Ziehen oder
// langem Drücken speichern will. Es werden keine IP-Adressen weitergegeben.
const WEBHOOK =
  process.env.N8N_BILDMELDUNG_WEBHOOK_URL ?? "https://friends.dyndns.info:8443/webhook/website-bildmeldung";
const WEBHOOK_TOKEN = process.env.N8N_ANFRAGE_TOKEN ?? "";

const ARTEN = ["rechtsklick", "ziehen", "lang-gedrueckt"] as const;
const BILDER = new Map<string, string>(referenzen.map((r) => [r.bild, r.titel]));

// Gegen Mail-Fluten: je IP höchstens 5 Meldungen in 10 Minuten und jedes Bild je IP nur einmal pro Stunde
// (im Speicher dieses Servers; die IP wird nur dafür kurz gehalten und nicht weitergegeben)
const FENSTER_MS = 10 * 60 * 1000;
const GRENZE = 5;
const BILD_SPERRE_MS = 60 * 60 * 1000;
const zeiten = new Map<string, number[]>();
const gemeldet = new Map<string, number>();

function zulassen(ip: string, bild: string): boolean {
  const jetzt = Date.now();
  if (zeiten.size > 5000) zeiten.clear();
  if (gemeldet.size > 5000) gemeldet.clear();

  const schluessel = `${ip}|${bild}`;
  const zuletzt = gemeldet.get(schluessel);
  if (zuletzt && jetzt - zuletzt < BILD_SPERRE_MS) return false;

  const liste = (zeiten.get(ip) ?? []).filter((t) => jetzt - t < FENSTER_MS);
  if (liste.length >= GRENZE) return false;
  liste.push(jetzt);
  zeiten.set(ip, liste);
  gemeldet.set(schluessel, jetzt);
  return true;
}

function geraetAus(userAgent: string): string {
  const ua = userAgent.toLowerCase();
  const geraet = /ipad|tablet/.test(ua) ? "Tablet" : /mobile|iphone|android/.test(ua) ? "Handy" : "Computer";
  const browser = ua.includes("edg/")
    ? "Edge"
    : ua.includes("firefox/")
      ? "Firefox"
      : ua.includes("chrome/")
        ? "Chrome"
        : ua.includes("safari/")
          ? "Safari"
          : "anderer Browser";
  const system = /iphone|ipad|mac os/.test(ua)
    ? "Apple"
    : ua.includes("android")
      ? "Android"
      : ua.includes("windows")
        ? "Windows"
        : ua.includes("linux")
          ? "Linux"
          : "unbekannt";
  return `${geraet}, ${system}, ${browser}`;
}

export async function POST(request: Request) {
  let daten: Record<string, unknown>;
  try {
    // sendBeacon schickt den Text ggf. als text/plain, deshalb selbst parsen
    daten = JSON.parse(await request.text());
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const bild = String(daten.bild ?? "");
  const titel = BILDER.get(bild);
  const art = ARTEN.find((a) => a === daten.art);
  const seite = String(daten.seite ?? "").slice(0, 200);
  if (!titel || !art || !seite.startsWith("/")) return new NextResponse(null, { status: 400 });

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
  if (!zulassen(ip, bild)) return new NextResponse(null, { status: 204 });

  const meldung = {
    bild,
    titel,
    art,
    seite,
    geraet: geraetAus(request.headers.get("user-agent") ?? ""),
    zeit: new Date().toISOString(),
  };

  after(async () => {
    try {
      const antwort = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(WEBHOOK_TOKEN ? { "X-Webhook-Token": WEBHOOK_TOKEN } : {}) },
        body: JSON.stringify(meldung),
        signal: AbortSignal.timeout(8000),
      });
      if (!antwort.ok) console.error(`Bildmeldung-Webhook antwortete mit ${antwort.status}`);
    } catch (fehler) {
      console.error("Bildmeldung-Webhook nicht erreichbar", fehler);
    }
  });

  return new NextResponse(null, { status: 204 });
}
