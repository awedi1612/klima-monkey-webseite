import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Datenschutz",
  robots: { index: false, follow: true },
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  const { legal } = siteConfig;

  return (
    <section className="py-20 lg:py-28">
      <Container className="max-w-3xl">
        <h1 className="hyphens-auto break-words font-display text-3xl font-semibold tracking-tight sm:text-5xl">
          Datenschutzerklärung
        </h1>

        <div className="mt-10 flex flex-col gap-10 text-sm leading-relaxed text-foreground-muted">
          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              1. Verantwortlicher
            </h2>
            <p>
              {legal.fullName}
              <br />
              {legal.street}
              <br />
              {legal.zipCity}
              <br />
              E-Mail: {legal.email}
              <br />
              Telefon: {legal.phone}
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              2. Erhebung und Speicherung personenbezogener Daten
            </h2>
            <p>
              Beim Besuch dieser Website erhebt unser Webserver automatisiert
              Informationen (Server-Logfiles), die Ihr Browser übermittelt,
              u. a. Browsertyp, verwendetes Betriebssystem, Referrer-URL,
              Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage und
              IP-Adresse. Diese Daten sind nicht bestimmten Personen zuordenbar
              und werden ausschließlich zur Gewährleistung eines
              störungsfreien Betriebs sowie zur Verbesserung unseres Angebots
              ausgewertet.
            </p>
          </div>

          <div id="statistik" className="scroll-mt-24">
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              2a. Besucherstatistik
            </h2>
            <p>
              Um zu sehen, welche Seiten gelesen werden und wie Besucher auf unsere
              Webseite finden, führen wir eine eigene, einfache Statistik. Dafür
              meldet Ihr Browser beim Aufruf einer Seite deren Adresse, die Seite,
              von der Sie kamen (Referrer), und gegebenenfalls eine Kampagnenkennung
              im Link (utm_source). Unser Server ergänzt Gerätetyp, Browser und
              Betriebssystem aus der Browserkennung sowie Land und Stadt, die unser
              Hoster Vercel grob aus der IP-Adresse ableitet.
            </p>
            <p className="mt-3">
              Es werden keine Cookies gesetzt und nichts auf Ihrem Gerät gespeichert.
              Ihre IP-Adresse speichern wir nicht. Um Besucher nicht doppelt zu
              zählen, wird aus IP-Adresse, Browserkennung und Datum ein Prüfwert
              gebildet, der sich täglich ändert und nicht auf Sie zurückgeführt
              werden kann. Gespeichert werden ausschließlich zusammengefasste Zähler
              je Tag (z. B. „Seite X wurde 12-mal aufgerufen“), kein Verlauf einzelner
              Besucher. Die Zähler liegen in einer Datenbank des Anbieters Upstash,
              Inc. mit Serverstandort Frankfurt am Main.
            </p>
            <p className="mt-3">
              Rechtsgrundlage ist unser berechtigtes Interesse an der Verbesserung
              unserer Webseite nach Art. 6 Abs. 1 lit. f DSGVO. Personenbezogene
              Daten werden dabei nur für den Moment der Zählung verarbeitet.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              3. Anfrage-Formular und Rückruf
            </h2>
            <p>
              Wenn Sie uns über das Anfrage-Formular („Ihre Anfrage“) oder den
              Rückrufwunsch kontaktieren, verarbeiten wir die Angaben, die Sie dort
              machen: Anrede, Name bzw. Firma, E-Mail-Adresse, Telefonnummer,
              Anschrift, Ihre Auswahl im Formular (z. B. Raumgröße, Hersteller und
              Anzahl der Geräte) sowie Ihre Nachricht.
            </p>
            <p className="mt-3">
              Zweck ist die Bearbeitung Ihrer Anfrage, die Erstellung eines Angebots
              und die Kontaktaufnahme mit Ihnen. Rechtsgrundlage ist Art. 6 Abs. 1
              lit. b DSGVO (Durchführung vorvertraglicher Maßnahmen auf Ihre
              Anfrage) sowie Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO, die
              Sie jederzeit mit Wirkung für die Zukunft widerrufen können.
            </p>
            <p className="mt-3">
              Ihre Angaben werden von unserem Webserver an ein von uns selbst
              betriebenes Automatisierungssystem (n8n) und von dort in unsere
              Warenwirtschaft (Kunden- und Angebotsverwaltung) übertragen. Die
              Eingangsbestätigung an Sie versenden wir über unser E-Mail-Postfach bei
              Microsoft 365. Eine Weitergabe an sonstige Dritte findet nicht statt.
            </p>
            <p className="mt-3">
              Wir speichern Ihre Angaben, bis Ihre Anfrage abgeschlossen ist. Kommt
              ein Auftrag zustande, bewahren wir die Daten nach den gesetzlichen
              Aufbewahrungsfristen auf (in der Regel 6 bis 10 Jahre, § 147 AO,
              § 257 HGB).
            </p>
          </div>

          <div id="bewerbung" className="scroll-mt-24">
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              3a. Bewerbungen
            </h2>
            <p>
              Wenn Sie sich über das Bewerbungsformular auf unserer Karriereseite
              bewerben, verarbeiten wir die Angaben, die Sie dort machen: gewünschte
              Stelle, Name, E-Mail-Adresse, Telefonnummer, Wohnort, frühester
              Eintrittstermin, Ihre Nachricht und, falls Sie ihn hochladen, Ihren
              Lebenslauf.
            </p>
            <p className="mt-3">
              Zweck ist ausschließlich die Durchführung des Bewerbungsverfahrens.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Anbahnung eines
              Beschäftigungsverhältnisses). Ihre Angaben werden von unserem Webserver
              an unser selbst betriebenes Automatisierungssystem (n8n) übertragen und
              von dort per E-Mail an unser Postfach bei Microsoft 365 weitergeleitet.
              Zugriff haben nur die Personen bei uns, die über die Einstellung
              entscheiden. Eine Weitergabe an sonstige Dritte findet nicht statt.
            </p>
            <p className="mt-3">
              Kommt ein Arbeitsverhältnis zustande, übernehmen wir die Unterlagen in
              die Personalakte. Andernfalls löschen wir Ihre Bewerbung spätestens
              sechs Monate nach Abschluss des Verfahrens. So lange bewahren wir sie
              auf, um uns gegen mögliche Ansprüche, etwa nach dem Allgemeinen
              Gleichbehandlungsgesetz, verteidigen zu können (Art. 6 Abs. 1 lit. f
              DSGVO). Möchten wir Ihre Unterlagen länger für spätere Stellen
              aufheben, fragen wir Sie vorher.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              4. Cookies &amp; Cookie-Einstellungen
            </h2>
            <p>
              Rechtsgrundlage für das Speichern von Informationen in Ihrem
              Endgerät bzw. den Zugriff darauf ist § 25 Abs. 2 Nr. 2 TTDSG
              (technisch notwendige Cookies) bzw. § 25 Abs. 1 TTDSG i. V. m.
              Art. 6 Abs. 1 lit. a DSGVO (Cookies, die eine Einwilligung
              erfordern).
            </p>
            <p className="mt-3">
              Diese Website verwendet zum einen technisch notwendige Cookies,
              die für den Betrieb der Seite erforderlich sind (z. B.
              Theme-Einstellung hell/dunkel, Speicherung Ihrer
              Cookie-Auswahl). Diese werden ohne gesonderte Einwilligung
              gesetzt.
            </p>
            <p className="mt-3">
              Zum anderen binden wir optionale Inhalte von Google ein
              (Standortkarte, siehe Abschnitt 5), die
              erst nach Ihrer aktiven Zustimmung geladen werden und dabei
              eigene Cookies setzen können. Ihre Auswahl können Sie jederzeit
              über den Link „Cookie-Einstellungen&quot; im Footer der Website
              ändern; wir fragen Sie zudem automatisch erneut, sobald sich
              die verwendeten Cookie-Kategorien ändern oder Ihre Einwilligung
              älter als 12 Monate ist.
            </p>

            <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-background-soft">
                    <th className="px-4 py-3 font-semibold text-foreground">Name</th>
                    <th className="px-4 py-3 font-semibold text-foreground">Anbieter</th>
                    <th className="px-4 py-3 font-semibold text-foreground">Zweck</th>
                    <th className="px-4 py-3 font-semibold text-foreground">Speicherdauer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="px-4 py-3">km-cookie-consent</td>
                    <td className="px-4 py-3">Klima-Monkey (eigen)</td>
                    <td className="px-4 py-3">Speichert Ihre Cookie-Auswahl</td>
                    <td className="px-4 py-3">12 Monate (localStorage)</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-3">theme</td>
                    <td className="px-4 py-3">Klima-Monkey (eigen)</td>
                    <td className="px-4 py-3">Speichert Ihre Hell-/Dunkel-Einstellung</td>
                    <td className="px-4 py-3">dauerhaft (localStorage)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">diverse (z. B. NID, 1P_JAR)</td>
                    <td className="px-4 py-3">Google Ireland Ltd.</td>
                    <td className="px-4 py-3">
                      Funktion &amp; Reichweitenmessung der eingebundenen
                      Karte, nur nach Zustimmung aktiv
                    </td>
                    <td className="px-4 py-3">gemäß Google, bis zu 24 Monate</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              5. Google Maps
            </h2>
            <p>
              Auf unserer Kontaktseite binden wir eine Standortkarte ein, die von Google
              Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland
              bereitgestellt wird. Die Karte wird erst geladen, wenn
              Sie der Nutzung von Google-Diensten in unserem
              Cookie-Consent-Banner zustimmen. Mit dem Laden kann Google Ihre
              IP-Adresse verarbeiten und Cookies auf Ihrem Endgerät setzen.
              Eine Übermittlung von Daten in die USA ist dabei nicht
              auszuschließen. Weitere Informationen entnehmen Sie der
              Datenschutzerklärung von Google:{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-link underline"
              >
                policies.google.com/privacy
              </a>
              . Sie können Ihre Zustimmung jederzeit über die
              Cookie-Einstellungen im Footer widerrufen.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              6. Betriebssoftware und Kundenlinks auf monkey-software.de
            </h2>
            <p>
              Unter monkey-software.de betreiben wir unsere Betriebssoftware
              „Monkey-Soft“ (Warenwirtschaft für das Büro und Baustellen-App). Der
              Server steht in einem Rechenzentrum der Alfahosting GmbH in Deutschland.
              Alle Verbindungen sind per HTTPS verschlüsselt.
            </p>
            <p className="mt-3">
              <strong>Mitarbeiterbereich:</strong> Die Anmeldung richtet sich
              ausschließlich an unsere Beschäftigten und an Subunternehmer, die für
              uns tätig sind.
            </p>
            <p className="mt-3">
              <strong>Kundenlinks:</strong> Unseren Kundinnen und Kunden schicken wir
              persönliche Links, z. B. als QR-Code in einem Angebot oder in einer
              E-Mail. Darüber können Sie ein Angebot ansehen und online beauftragen,
              in Ihrem Kundenportal Ihre Angebote, Aufträge, Rechnungen, Anlagen und
              Wartungsprotokolle abrufen und einen Wunschtermin für eine Wartung
              wählen. Die Links sind gegen Veränderung gesichert und funktionieren ohne
              Anmeldung; wer den Link kennt, sieht die zugehörigen Unterlagen. Geben
              Sie ihn deshalb bitte nicht weiter. Auf Wunsch sperren wir einen Link
              sofort und schicken Ihnen einen neuen.
            </p>
            <p className="mt-3">
              Dabei speichern wir, wann und wie oft ein Angebot aufgerufen wurde, bei
              einer Beauftragung den angegebenen Namen, den Zeitpunkt und eine
              eventuelle Nachricht sowie bei einem Terminwunsch den gewählten Tag
              (Vor- oder Nachmittag), die betroffenen Anlagen, eine angegebene
              Telefonnummer und Nachricht. Zweck ist die Anbahnung und Durchführung
              des Auftrags; Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Die Daten
              werden zusammen mit dem Angebot bzw. Auftrag gespeichert; eine
              Beauftragung bewahren wir als Teil der Vertragsunterlagen nach den
              handels- und steuerrechtlichen Fristen (bis zu zehn Jahre) auf.
            </p>
            <p className="mt-3">
              Beim Aufruf speichert der Webserver automatisch Server-Logfiles
              (IP-Adresse, Datum und Uhrzeit, aufgerufene Adresse, übertragene
              Datenmenge, Browserkennung). Zweck ist der sichere und störungsfreie
              Betrieb, insbesondere das Erkennen und Abwehren von Angriffen.
              Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes
              Interesse liegt in der Sicherheit unserer Systeme. Die Logfiles werden
              nach 14 Tagen automatisch gelöscht.
            </p>
            <p className="mt-3">
              Die Startseite und die Kundenlinks setzen keine Cookies. Erst nach der Anmeldung
              im Mitarbeiterbereich
              werden technisch notwendige Sitzungs-Cookies gespeichert, die Sie als
              angemeldet ausweisen (§ 25 Abs. 2 Nr. 2 TDDDG). Sie werden mit dem
              Abmelden ungültig, im Büro-Bereich spätestens nach 8 Stunden ohne
              Aktivität, in der Baustellen-App spätestens nach 30 Tagen.
            </p>
            <p className="mt-3">
              Über die Verarbeitung von Beschäftigtendaten in der Software selbst
              (z. B. Zeiterfassung, Arbeitsberichte) informieren wir unsere
              Mitarbeiterinnen und Mitarbeiter sowie Subunternehmer gesondert.
            </p>
          </div>

          <div id="bildschutz" className="scroll-mt-24">
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              6a. Hinweis beim Speichern unserer Referenzfotos
            </h2>
            <p>
              Die Fotos unserer Referenzen sind urheberrechtlich geschützt. Wenn Sie ein solches Foto
              mit der rechten Maustaste anklicken, es mit der Maus ziehen oder auf dem Handy lange
              darauf drücken, zeigen wir einen Urheberrechtshinweis an. Gleichzeitig meldet Ihr
              Browser unserem Webserver, welches Foto betroffen ist und welche dieser Aktionen es
              war. Wir zählen das nur als Summe je Tag (z. B. „Foto X: 2-mal Rechtsklick“) in unserer
              Besucherstatistik (siehe Abschnitt 2a) und erhalten einmal im Monat eine
              zusammengefasste Übersicht.
            </p>
            <p className="mt-3">
              Ihre IP-Adresse wird dabei nicht gespeichert; unser Webserver nutzt sie nur kurz im
              Arbeitsspeicher, um mehrfache Meldungen zu begrenzen. Zweck ist der Schutz unserer
              Bildrechte. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse
              liegt darin, zu erkennen, ob unsere Fotos häufig gespeichert werden und ohne Zustimmung
              verwendet werden könnten.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              7. Ihre Rechte
            </h2>
            <p>
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über
              Ihre gespeicherten personenbezogenen Daten, deren Herkunft und
              Empfänger sowie den Zweck der Datenverarbeitung sowie ein Recht
              auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu
              sowie zu weiteren Fragen zum Thema personenbezogene Daten können
              Sie sich jederzeit über die im Impressum aufgeführten
              Kontaktmöglichkeiten an uns wenden.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-display text-lg font-semibold text-foreground">
              8. Beschwerderecht bei der Aufsichtsbehörde
            </h2>
            <p>
              Ihnen steht zudem ein Beschwerderecht bei der zuständigen
              Aufsichtsbehörde zu, z. B. dem Landesbeauftragten für den
              Datenschutz Baden-Württemberg.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
