import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { letzteTage, SITZUNG_COOKIE, sitzungGueltig, statistikBereit } from "@/lib/statistik";
import { BILDAKTIONEN, ladeDaten, landName, zahl, type Eintrag, type StatistikDaten } from "@/lib/statistik-auswertung";
import { abmelden, anmelden } from "./actions";

export const metadata: Metadata = {
  title: "Statistik",
  robots: { index: false, follow: false },
};

const ZEITRAEUME = [
  { tage: 1, name: "Heute" },
  { tage: 7, name: "7 Tage" },
  { tage: 30, name: "30 Tage" },
  { tage: 90, name: "90 Tage" },
];

export default async function StatistikSeite({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = await searchParams;
  const angemeldet = sitzungGueltig((await cookies()).get(SITZUNG_COOKIE)?.value);

  if (!angemeldet) return <Anmeldung fehler={typeof sp.fehler === "string" ? sp.fehler : undefined} />;

  const gewaehlt = ZEITRAEUME.find((z) => String(z.tage) === sp.tage) ?? ZEITRAEUME[1];
  const daten = statistikBereit ? await ladeDaten(letzteTage(gewaehlt.tage)) : null;

  return (
    <section className="py-12 lg:py-16">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-semibold text-foreground">Besucherstatistik</h1>
          <div className="flex flex-wrap items-center gap-2">
            {ZEITRAEUME.map((z) => (
              <Link
                key={z.tage}
                href={`/statistik?tage=${z.tage}`}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm",
                  z.tage === gewaehlt.tage
                    ? "border-brand-primary bg-brand-primary text-brand-dark"
                    : "border-foreground/15 text-foreground/80 hover:border-brand-primary"
                )}
              >
                {z.name}
              </Link>
            ))}
            <form action={abmelden}>
              <button className="ml-2 rounded-full px-4 py-1.5 text-sm text-foreground/60 underline hover:text-foreground">
                Abmelden
              </button>
            </form>
          </div>
        </div>

        {!daten ? (
          <p className="mt-10 rounded-2xl border border-foreground/10 p-6 text-foreground/80">
            {statistikBereit
              ? "Die Datenbank ist gerade nicht erreichbar. Bitte später neu laden."
              : "Noch keine Datenbank verbunden: In Vercel unter Storage eine Upstash-Redis-Datenbank anlegen und mit diesem Projekt verbinden, dann neu bauen."}
          </p>
        ) : (
          <Auswertung daten={daten} heute={gewaehlt.tage === 1} />
        )}
      </Container>
    </section>
  );
}

function Auswertung({ daten, heute }: { daten: StatistikDaten; heute: boolean }) {
  const { listen } = daten;
  const kontakte = listen.ereignisse.filter((e) => e.name !== "Newsletter").reduce((a, e) => a + e.wert, 0);
  const stunden = Array.from({ length: 24 }, (_, h) => {
    const s = String(h).padStart(2, "0");
    return { name: `${s} Uhr`, wert: listen.stunden.find((e) => e.name === s)?.wert ?? 0 };
  });

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Kennzahl titel="Besucher" wert={zahl(daten.besucher)} hinweis="verschiedene Personen (geschätzt)" />
        <Kennzahl titel="Besuche" wert={zahl(daten.besuche)} />
        <Kennzahl titel="Seitenaufrufe" wert={zahl(daten.aufrufe)} />
        <Kennzahl
          titel="Seiten je Besuch"
          wert={daten.besuche ? (daten.aufrufe / daten.besuche).toLocaleString("de-DE", { maximumFractionDigits: 1 }) : "–"}
        />
        <Kennzahl titel="Anfragen" wert={zahl(kontakte)} hinweis="Anfragen, Rückrufe, Bewerbungen" />
        <Kennzahl titel="Gerade online" wert={zahl(daten.live)} hinweis="letzte 5 Minuten" />
      </div>

      <div className="mt-6 rounded-2xl border border-foreground/10 p-5">
        {heute ? (
          <Balken titel="Seitenaufrufe nach Uhrzeit (heute)" werte={stunden} einheit="Aufrufe" />
        ) : (
          <Balken
            titel="Besucher je Tag"
            einheit="Besucher"
            werte={daten.tage.map((t, i) => ({
              name: new Date(`${t}T12:00:00`).toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" }),
              wert: daten.besucherJeTag[i],
              zusatz: `${zahl(daten.aufrufeJeTag[i])} Seitenaufrufe`,
            }))}
          />
        )}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Rangliste titel="Meistbesuchte Seiten" eintraege={listen.seiten} anzahl={15} />
        <Rangliste titel="Woher die Besucher kommen" eintraege={listen.herkunft} anzahl={15} />
        <Rangliste titel="Einstiegsseiten" eintraege={listen.einstieg} />
        <Rangliste titel="Anfragen und Anmeldungen" eintraege={listen.ereignisse} leer="Noch keine im Zeitraum." />
        <Rangliste titel="Geräte" eintraege={listen.geraet} />
        <Rangliste titel="Städte" eintraege={listen.stadt} />
        <Rangliste titel="Browser" eintraege={listen.browser} />
        <Rangliste titel="Betriebssysteme" eintraege={listen.system} />
        <Rangliste titel="Länder" eintraege={listen.land.map((e) => ({ ...e, name: landName(e.name) }))} />
        <Rangliste titel="Referenzfotos: Speichern versucht" eintraege={listen.bilder} leer="Keine im Zeitraum." />
        <Rangliste
          titel="Referenzfotos: Art des Versuchs"
          eintraege={listen.bildaktion.map((e) => ({ ...e, name: BILDAKTIONEN[e.name] ?? e.name }))}
          leer="Keine im Zeitraum."
        />
        {!heute && <Rangliste titel="Uhrzeiten" eintraege={stunden.filter((s) => s.wert > 0)} sortiert={false} anzahl={24} />}
      </div>

      <p className="mt-8 text-sm text-foreground/60">
        Gezählt wird ohne Cookies; IP-Adressen werden nicht gespeichert. Bots und eigene Aufrufe (angemeldet hier) werden nicht
        mitgezählt. Herkunft, Gerät und Ort beziehen sich auf Besuche, nicht auf einzelne Seitenaufrufe.
      </p>
    </>
  );
}

function Kennzahl({ titel, wert, hinweis }: { titel: string; wert: string; hinweis?: string }) {
  return (
    <div className="rounded-2xl border border-foreground/10 p-4">
      <div className="text-sm text-foreground/70">{titel}</div>
      <div className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{wert}</div>
      {hinweis && <div className="mt-1 text-xs text-foreground/50">{hinweis}</div>}
    </div>
  );
}

function Balken({
  titel,
  werte,
  einheit,
}: {
  titel: string;
  werte: { name: string; wert: number; zusatz?: string }[];
  einheit: string;
}) {
  const max = Math.max(1, ...werte.map((w) => w.wert));
  const breite = 100 / werte.length;
  const beschriftet = werte.length <= 31;
  return (
    <figure>
      <figcaption className="mb-3 flex items-baseline justify-between">
        <span className="font-semibold text-foreground">{titel}</span>
        <span className="text-xs text-foreground/50">höchster Wert: {zahl(max)}</span>
      </figcaption>
      <div className="relative h-48 border-b border-foreground/20">
        <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-foreground/10" />
        <div className="absolute inset-0 flex items-end">
          {werte.map((w, i) => (
            <div
              key={i}
              className="group relative flex h-full items-end justify-center px-px"
              style={{ width: `${breite}%` }}
            >
              <div
                className="w-full max-w-10 rounded-t bg-brand-primary transition-colors group-hover:bg-brand-primary-hover"
                style={{ height: `${(w.wert / max) * 100}%`, minHeight: w.wert ? 2 : 0 }}
              />
              <div className="pointer-events-none absolute bottom-full z-10 mb-1 hidden whitespace-nowrap rounded-lg bg-brand-dark px-2 py-1 text-xs text-white shadow group-hover:block">
                {w.name}: {zahl(w.wert)} {einheit}
                {w.zusatz && <span className="block text-white/70">{w.zusatz}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-1 flex text-[10px] text-foreground/50">
        {werte.map((w, i) => (
          <div key={i} className="overflow-hidden text-center" style={{ width: `${breite}%` }}>
            {beschriftet && (werte.length <= 12 || i % Math.ceil(werte.length / 10) === 0) ? w.name : ""}
          </div>
        ))}
      </div>
      <details className="mt-3 text-sm text-foreground/70">
        <summary className="cursor-pointer">Als Tabelle</summary>
        <table className="mt-2 w-full max-w-md text-left">
          <tbody>
            {werte.map((w, i) => (
              <tr key={i} className="border-t border-foreground/10">
                <td className="py-1">{w.name}</td>
                <td className="py-1 text-right tabular-nums">{zahl(w.wert)}</td>
                {w.zusatz && <td className="py-1 pl-4 text-right text-foreground/50">{w.zusatz}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

function Rangliste({
  titel,
  eintraege,
  anzahl = 10,
  sortiert = true,
  leer = "Noch keine Daten im Zeitraum.",
}: {
  titel: string;
  eintraege: Eintrag[];
  anzahl?: number;
  sortiert?: boolean;
  leer?: string;
}) {
  const liste = (sortiert ? eintraege : [...eintraege]).slice(0, anzahl);
  const max = Math.max(1, ...liste.map((e) => e.wert));
  const summe = eintraege.reduce((a, e) => a + e.wert, 0);
  return (
    <div className="rounded-2xl border border-foreground/10 p-5">
      <h2 className="mb-3 font-semibold text-foreground">{titel}</h2>
      {liste.length === 0 ? (
        <p className="text-sm text-foreground/50">{leer}</p>
      ) : (
        <ul className="space-y-1.5 text-sm">
          {liste.map((e) => (
            <li key={e.name} className="relative flex items-center justify-between gap-3 rounded px-2 py-1">
              <div
                className="absolute inset-y-0 left-0 rounded bg-brand-primary/15"
                style={{ width: `${(e.wert / max) * 100}%` }}
              />
              <span className="relative truncate text-foreground" title={e.name}>
                {e.name}
              </span>
              <span className="relative shrink-0 tabular-nums text-foreground/80">
                {zahl(e.wert)}
                <span className="ml-2 inline-block w-12 whitespace-nowrap text-right text-foreground/50">
                  {summe ? Math.round((e.wert / summe) * 100) : 0} %
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
      {eintraege.length > anzahl && (
        <p className="mt-2 text-xs text-foreground/50">und {eintraege.length - anzahl} weitere</p>
      )}
    </div>
  );
}

function Anmeldung({ fehler }: { fehler?: string }) {
  const ohnePasswort = !process.env.STATISTIK_PASSWORT;
  return (
    <section className="py-20 lg:py-28">
      <Container className="max-w-sm">
        <h1 className="font-display text-2xl font-semibold text-foreground">Statistik – Anmeldung</h1>
        <form action={anmelden} className="mt-6 space-y-4">
          <label className="block text-sm text-foreground/80">
            Passwort
            <input
              type="password"
              name="passwort"
              required
              autoFocus
              autoComplete="current-password"
              className="mt-1 w-full rounded-xl border border-foreground/20 bg-background px-4 py-2.5 text-foreground outline-none focus:border-brand-primary"
            />
          </label>
          {fehler && (
            <p className="text-sm text-red-600" role="alert">
              {fehler === "gesperrt" ? "Zu viele Versuche. Bitte in 15 Minuten erneut versuchen." : "Passwort falsch."}
            </p>
          )}
          {ohnePasswort && (
            <p className="text-sm text-foreground/60">Es ist noch kein Passwort hinterlegt (Variable STATISTIK_PASSWORT).</p>
          )}
          <button className="w-full rounded-full bg-brand-primary px-5 py-2.5 font-semibold text-brand-dark hover:bg-brand-primary-hover">
            Anmelden
          </button>
        </form>
      </Container>
    </section>
  );
}
