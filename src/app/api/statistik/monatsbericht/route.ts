import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/lib/site-config";
import { referenzen } from "@/lib/referenzen";
import { statistikBereit, tag } from "@/lib/statistik";
import {
  BILDAKTIONEN,
  ladeDaten,
  landName,
  tageImMonat,
  zahl,
  type Eintrag,
  type StatistikDaten,
} from "@/lib/statistik-auswertung";

// Monatsbericht der Besucherstatistik als fertige HTML-Mail. n8n ruft das am 1. jedes Monats ab
// (Header X-Webhook-Token = N8N_ANFRAGE_TOKEN) und verschickt es an info@.
// Ohne Angabe gilt der Vormonat, sonst ?monat=JJJJ-MM.

export const dynamic = "force-dynamic";

const TOKEN = process.env.N8N_ANFRAGE_TOKEN ?? "";
const BILDTITEL = new Map<string, string>(referenzen.map((r) => [r.bild, r.titel]));

function berechtigt(request: NextRequest): boolean {
  if (!TOKEN) return false;
  const a = createHash("sha256").update(request.headers.get("x-webhook-token") ?? "").digest();
  const b = createHash("sha256").update(TOKEN).digest();
  return timingSafeEqual(a, b);
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function vorMonat(jahr: number, monat: number): [number, number] {
  return monat === 1 ? [jahr - 1, 12] : [jahr, monat - 1];
}

function monatsName(jahr: number, monat: number): string {
  return new Date(Date.UTC(jahr, monat - 1, 15)).toLocaleDateString("de-DE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function kontakte(d: StatistikDaten): number {
  // wie auf /statistik: alle Ereignisse außer Newsletter-Anmeldungen
  return d.listen.ereignisse.filter((e) => e.name !== "Newsletter").reduce((s, e) => s + e.wert, 0);
}

function veraenderung(jetzt: number, vorher: number): string {
  if (!vorher) return jetzt ? "neu" : "–";
  const prozent = Math.round(((jetzt - vorher) / vorher) * 100);
  return `${prozent > 0 ? "+" : ""}${prozent} %`;
}

const td = 'style="padding:4px 10px;border-bottom:1px solid #eee"';
const tdr = 'style="padding:4px 10px;border-bottom:1px solid #eee;text-align:right"';

function liste(titel: string, eintraege: Eintrag[], anzahl = 10, leer = "Keine Daten im Monat."): string {
  const zeilen = eintraege
    .slice(0, anzahl)
    .map((e) => `<tr><td ${td}>${esc(e.name)}</td><td ${tdr}>${zahl(e.wert)}</td></tr>`)
    .join("");
  return `<h3 style="margin:24px 0 6px">${esc(titel)}</h3>${
    zeilen ? `<table style="border-collapse:collapse;min-width:360px">${zeilen}</table>` : `<p style="color:#777">${leer}</p>`
  }`;
}

function berichtHtml(name: string, d: StatistikDaten, v: StatistikDaten): string {
  const kennzahlen: [string, number, number][] = [
    ["Besucher (je Tag gezählt)", d.besucher, v.besucher],
    ["Besuche", d.besuche, v.besuche],
    ["Seitenaufrufe", d.aufrufe, v.aufrufe],
    ["Anfragen, Rückrufe, Bewerbungen", kontakte(d), kontakte(v)],
  ];
  const kopf = `<tr><th ${td}></th><th ${tdr}>${esc(name)}</th><th ${tdr}>Vormonat</th><th ${tdr}>Veränderung</th></tr>`;
  const zeilen = kennzahlen
    .map(
      ([titel, jetzt, vorher]) =>
        `<tr><td ${td}><b>${titel}</b></td><td ${tdr}>${zahl(jetzt)}</td><td ${tdr}>${zahl(vorher)}</td><td ${tdr}>${veraenderung(jetzt, vorher)}</td></tr>`
    )
    .join("");

  let besterTag = "";
  const max = Math.max(0, ...d.besucherJeTag);
  if (max > 0) {
    const i = d.besucherJeTag.indexOf(max);
    const datum = new Date(`${d.tage[i]}T12:00:00Z`).toLocaleDateString("de-DE", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    });
    besterTag = `<p>Stärkster Tag: <b>${datum}</b> mit ${zahl(max)} Besuchern.</p>`;
  }
  const seitenJeBesuch = d.besuche ? (d.aufrufe / d.besuche).toLocaleString("de-DE", { maximumFractionDigits: 1 }) : "–";

  const bilderGesamt = d.listen.bilder.reduce((s, e) => s + e.wert, 0);
  const bilder =
    `<h2 style="margin:32px 0 4px">Referenzfotos</h2>` +
    `<p>Versuche, ein Referenzfoto zu speichern (Rechtsklick, Ziehen, langes Drücken): <b>${zahl(bilderGesamt)}</b>. ` +
    `Ob das Foto wirklich gespeichert wurde, lässt sich nicht feststellen.</p>` +
    (bilderGesamt
      ? liste(
          "Nach Foto",
          d.listen.bilder.map((e) => ({ ...e, name: BILDTITEL.get(e.name) ?? e.name })),
          20
        ) +
        liste(
          "Nach Art",
          d.listen.bildaktion.map((e) => ({ ...e, name: BILDAKTIONEN[e.name] ?? e.name }))
        )
      : "");

  return `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222">
<h2 style="margin:0 0 12px">Besucherstatistik ${esc(name)}</h2>
<table style="border-collapse:collapse">${kopf}${zeilen}</table>
<p>Seiten je Besuch: ${seitenJeBesuch}</p>
${besterTag}
${liste("Meistbesuchte Seiten", d.listen.seiten, 10)}
${liste("Woher die Besucher kommen", d.listen.herkunft, 10)}
${liste("Einstiegsseiten", d.listen.einstieg, 5)}
${liste("Anfragen und Anmeldungen", d.listen.ereignisse, 10, "Keine im Monat.")}
${liste("Geräte", d.listen.geraet, 5)}
${liste("Städte", d.listen.stadt, 8)}
${liste("Länder", d.listen.land.map((e) => ({ ...e, name: landName(e.name) })), 5)}
${bilder}
<p style="margin-top:32px"><a href="${siteConfig.url}/statistik?tage=30">Statistik im Browser öffnen</a></p>
<p style="color:#777;font-size:12px">Automatisch erstellt von klima-monkey.de. Besucher werden je Tag gezählt;
wer an mehreren Tagen kommt, zählt mehrfach. Eigene Aufrufe mit Anmeldung in der Statistik sind nicht enthalten.</p>
</div>`;
}

export async function GET(request: NextRequest) {
  if (!berechtigt(request)) return NextResponse.json({ error: "Nicht berechtigt." }, { status: 401 });
  if (!statistikBereit) return NextResponse.json({ error: "Statistik-Datenbank nicht verbunden." }, { status: 503 });

  const angabe = request.nextUrl.searchParams.get("monat");
  let jahr: number;
  let monat: number;
  if (angabe) {
    const treffer = /^(\d{4})-(\d{2})$/.exec(angabe);
    if (!treffer || Number(treffer[2]) < 1 || Number(treffer[2]) > 12) {
      return NextResponse.json({ error: "monat bitte als JJJJ-MM angeben." }, { status: 400 });
    }
    jahr = Number(treffer[1]);
    monat = Number(treffer[2]);
  } else {
    const [j, m] = tag().split("-").map(Number);
    [jahr, monat] = vorMonat(j, m);
  }

  const [vj, vm] = vorMonat(jahr, monat);
  const [daten, vorher] = await Promise.all([ladeDaten(tageImMonat(jahr, monat)), ladeDaten(tageImMonat(vj, vm))]);
  if (!daten || !vorher) return NextResponse.json({ error: "Datenbank nicht erreichbar." }, { status: 502 });

  const name = monatsName(jahr, monat);
  return NextResponse.json({
    monat: `${jahr}-${String(monat).padStart(2, "0")}`,
    betreff: `Webseite ${name}: ${zahl(daten.besucher)} Besucher, ${zahl(kontakte(daten))} Anfragen`,
    html: berichtHtml(name, daten, vorher),
  });
}
