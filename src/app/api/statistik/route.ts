import { NextRequest, NextResponse, userAgent } from "next/server";
import { besucherHash, LIVE, LIVE_FENSTER_MS, redis, schluessel, SITZUNG_COOKIE, stunde, tag } from "@/lib/statistik";

// Nimmt Seitenaufrufe vom Zähler im Browser an (siehe components/statistik-zaehler.tsx).
// Antwortet immer mit 204, damit Fehler hier nie die Webseite stören.

const GERAETE: Record<string, string> = { mobile: "Handy", tablet: "Tablet" };

function herkunft(referrer: string, utm: string, eigenerHost: string): string {
  if (utm) return utm.toLowerCase().slice(0, 60);
  if (!referrer) return "Direkt / unbekannt";
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    if (!host || host === eigenerHost.replace(/^www\./, "")) return "Direkt / unbekannt";
    if (/(^|\.)google\./.test(host)) return "Google";
    if (/(^|\.)bing\.com$/.test(host)) return "Bing";
    if (/duckduckgo\.com$/.test(host)) return "DuckDuckGo";
    if (/(^|\.)(facebook\.com|fb\.com|fb\.me)$/.test(host)) return "Facebook";
    if (/instagram\.com$/.test(host)) return "Instagram";
    if (/tiktok\.com$/.test(host)) return "TikTok";
    if (/youtube\.com$|youtu\.be$/.test(host)) return "YouTube";
    if (/chatgpt\.com$|openai\.com$/.test(host)) return "ChatGPT";
    if (/perplexity\.ai$/.test(host)) return "Perplexity";
    return host.slice(0, 80);
  } catch {
    return "Direkt / unbekannt";
  }
}

export async function POST(request: NextRequest) {
  const leer = new NextResponse(null, { status: 204 });
  const ua = userAgent(request);
  // Bots, Vorab-Laden und eigene Aufrufe (angemeldet in der Statistik) nicht zählen
  if (ua.isBot || !ua.ua || request.cookies.has(SITZUNG_COOKIE)) return leer;
  if (request.headers.get("sec-purpose")?.includes("prefetch")) return leer;

  let d: Record<string, unknown>;
  try {
    d = JSON.parse(await request.text());
  } catch {
    return leer;
  }
  const pfad = String(d.p ?? "").slice(0, 200);
  if (!pfad.startsWith("/") || pfad.startsWith("/statistik") || pfad.startsWith("/api")) return leer;
  const einstieg = d.e === 1;

  const jetzt = Date.now();
  const t = tag();
  const k = (art: string) => schluessel(t, art);
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";
  const hash = besucherHash(ip, ua.ua, t);

  const befehle: (string | number)[][] = [
    ["INCR", k("aufrufe")],
    ["ZINCRBY", k("seiten"), 1, pfad],
    ["PFADD", k("besucher"), hash],
    ["ZINCRBY", k("stunden"), 1, stunde()],
    ["ZADD", LIVE, jetzt, hash],
    ["ZREMRANGEBYSCORE", LIVE, 0, jetzt - LIVE_FENSTER_MS],
  ];

  if (einstieg) {
    const land = request.headers.get("x-vercel-ip-country") ?? "";
    let stadt = request.headers.get("x-vercel-ip-city") ?? "";
    try {
      stadt = decodeURIComponent(stadt);
    } catch {}
    befehle.push(
      ["INCR", k("besuche")],
      ["ZINCRBY", k("einstieg"), 1, pfad],
      ["ZINCRBY", k("herkunft"), 1, herkunft(String(d.r ?? "").slice(0, 500), String(d.u ?? ""), request.nextUrl.hostname)],
      ["ZINCRBY", k("geraet"), 1, GERAETE[ua.device.type ?? ""] ?? "Computer"],
      ["ZINCRBY", k("browser"), 1, ua.browser.name ?? "Unbekannt"],
      ["ZINCRBY", k("system"), 1, ua.os.name ?? "Unbekannt"],
      ["ZINCRBY", k("land"), 1, land || "??"],
    );
    if (stadt) befehle.push(["ZINCRBY", k("stadt"), 1, stadt.slice(0, 80)]);
  }

  await redis(befehle);
  return leer;
}
