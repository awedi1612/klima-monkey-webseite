import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Impressum",
  robots: { index: false, follow: true },
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  const { legal } = siteConfig;

  return (
    <section className="py-20 lg:py-28">
      <Container className="max-w-3xl">
        <h1 className="hyphens-auto break-words font-display text-3xl font-semibold tracking-tight sm:text-5xl">Impressum</h1>

        <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-foreground-muted">
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Angaben gemäß § 5 DDG
            </h2>
            <p>
              {legal.fullName}
              <br />
              {legal.street}
              <br />
              {legal.zipCity}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Registereintrag</h2>
            <p>{legal.commercialRegister}</p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Vertreten durch</h2>
            <p>{legal.owner}</p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Kontakt</h2>
            <p>
              Telefon: {legal.phone}
              <br />
              Mobil: {legal.mobile}
              <br />
              E-Mail: {legal.email}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Umsatzsteuer-ID
            </h2>
            <p>
              Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:
              <br />
              {legal.vatId}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p>
              {legal.owner}
              <br />
              {legal.street}
              <br />
              {legal.zipCity}
            </p>
          </div>

          <div id="haftung" className="scroll-mt-24">
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Haftung für Inhalte
            </h2>
            <p>
              Wir erstellen die Inhalte dieser Webseite mit größtmöglicher Sorgfalt. Für die
              Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr
              übernehmen. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den
              allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte
              oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen,
              die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder
              Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon
              unberührt. Eine diesbezügliche Haftung ist erst ab dem Zeitpunkt der Kenntnis einer
              konkreten Rechtsverletzung möglich. Sobald uns entsprechende Rechtsverletzungen bekannt
              werden, entfernen wir diese Inhalte umgehend.
            </p>
            <p className="mt-3">
              Angaben zu Förderprogrammen, gesetzlichen Regelungen und Produkten anderer Hersteller
              geben den Stand zum Zeitpunkt der Veröffentlichung wieder. Sie dienen der allgemeinen
              Information und ersetzen keine Rechts- oder Steuerberatung. Verbindlich sind die
              Bedingungen der jeweiligen Förderstelle, die geltenden Gesetze und die aktuellen
              Herstellerangaben.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Haftung für Links
            </h2>
            <p>
              Unsere Webseite enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
              Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der
              Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren zu
              diesem Zeitpunkt nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten
              Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung jedoch nicht zumutbar.
              Sobald uns Rechtsverletzungen bekannt werden, entfernen wir derartige Links umgehend.
            </p>
          </div>

          <div id="urheberrecht" className="scroll-mt-24">
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Urheberrecht und Bildnachweis
            </h2>
            <p>
              Die Inhalte dieser Webseite unterliegen dem deutschen Urheberrecht. Die Fotos unserer
              Referenzen haben wir selbst bei unseren Projekten aufgenommen; die Rechte liegen bei der{" "}
              {legal.fullName}. Vervielfältigung, Bearbeitung, Verbreitung und jede Verwendung
              außerhalb der Grenzen des Urheberrechts, auch auf anderen Webseiten, in Angeboten oder
              in sozialen Netzwerken, sind nur mit unserer vorherigen schriftlichen Zustimmung erlaubt.
              Anfragen richten Sie bitte an {legal.email}.
            </p>
            <p className="mt-3">
              Weitere Fotos auf dieser Webseite stammen von Pixabay und werden nach der
              Pixabay-Inhaltslizenz genutzt. Herstellerlogos und Markennamen sind Eigentum der
              jeweiligen Inhaber. Wir verwenden sie nur, um die Hersteller zu nennen, deren Produkte
              wir einbauen.
            </p>
          </div>

          <div id="ki-hinweis" className="scroll-mt-24">
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              Einsatz von Künstlicher Intelligenz
            </h2>
            <p>
              Einen Teil der Texte auf dieser Webseite haben wir mit Unterstützung von KI-Werkzeugen
              erstellt. Jeder Text wird vor der Veröffentlichung von uns geprüft und bearbeitet; die
              redaktionelle Verantwortung trägt die {legal.fullName} (vgl. Art. 50 Abs. 4 der
              Verordnung (EU) 2024/1689, KI-Verordnung).
            </p>
            <p className="mt-3">
              Die Fotos unserer Referenzen sind echte Aufnahmen unserer Projekte und nicht mit KI
              erzeugt. Sollten wir Bilder, Videos oder Tonaufnahmen einsetzen, die mit KI erzeugt
              oder wesentlich verändert wurden, kennzeichnen wir das direkt am jeweiligen Inhalt.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur
              Online-Streitbeilegung (OS) bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-link underline"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Wir sind nicht verpflichtet und nicht bereit, an
              Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
              teilzunehmen.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
