import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import ProjektVideo from "@/components/ProjektVideo";
import Cta from "@/components/Cta";
import { DefRows, Note, SplitSection, btnSolid, container, btnSolidLg, btnGhostLightLg } from "@/components/ui";
import { CTA_LABEL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import empfehlungen from "@/public/images/projekte/ki-farbberatung/empfehlungen.webp";
import fotopruefung from "@/public/images/projekte/ki-farbberatung/fotopruefung.webp";
import lernen from "@/public/images/projekte/ki-farbberatung/lernen.webp";
import handy from "@/public/images/projekte/ki-farbberatung/ergebnis-handy.webp";

/* Projektseite: KI-Farbberatung per Foto, gebaut für Hairvenly.
   Gezeigt wird ein Nachbau mit der Beispielfirma „Nordlicht“ und ihrer Extensions-Linie „Nordlicht Hair“
   (lib/live-demo/farbberatung.ts) – keine echten Fotos, Farben oder Zahlen von Hairvenly.
   Bilder und Videos: npm run build && node scripts/aufnahmen/ki-farbberatung.mjs */

const LIVE = "/live-demo/farbberatung/";

export const metadata: Metadata = pageMeta({
  title: "Projekt: KI-Farbberatung per Foto",
  description:
    "Für Hairvenly hat QonteX eine Farbberatung im Online-Shop gebaut: Kundinnen laden ein Foto hoch, die KI erkennt Helligkeit, Unterton und Farbverlauf und empfiehlt die passenden Extensions. Mit Live-Demo.",
  path: "/referenzen/ki-farbberatung/",
});

const AUSGANGSLAGE = [
  {
    title: "Die Farbe ist die größte Hürde",
    text: "Extensions müssen exakt zum eigenen Haar passen. Online ist das schwer zu beurteilen: Bildschirme, Licht und Produktfotos zeigen Farben unterschiedlich.",
  },
  {
    title: "Beratung kostete viel Zeit",
    text: "Viele Kundinnen schickten Fotos per WhatsApp oder Instagram und fragten: Welche Farbe passt zu mir? Jede Antwort brauchte eine erfahrene Mitarbeiterin.",
  },
  {
    title: "Falsche Farbe heißt Rücksendung",
    text: "Wer unsicher ist, bestellt zwei Farben oder gar nicht. Wer falsch bestellt, schickt zurück. Beides kostet Umsatz und Arbeit.",
  },
];

const FUNKTIONEN = [
  {
    title: "Foto hochladen, Ergebnis in Sekunden",
    text: "Direkt auf der Shop-Seite, auf dem Handy wie am Computer. Tipps für ein gutes Foto stehen gleich daneben.",
  },
  {
    title: "Erkennt, was eine Friseurin sieht",
    text: "Helligkeit in Friseur-Notation, warmer, kühler oder neutraler Unterton und der Farbtyp: einheitlich, Strähnen, Balayage oder Ombré. Ansatz, Längen und Spitzen werden einzeln betrachtet.",
  },
  {
    title: "Top 3 mit Begründung",
    text: "Die drei passendsten Farben aus dem Sortiment, mit Übereinstimmung in Prozent, kurzer Begründung, Preis, Lagerbestand und Warenkorb-Knopf.",
  },
  {
    title: "Selbst feinjustieren",
    text: "Etwas heller, dunkler, wärmer oder kühler? Die Kundin verschiebt die Empfehlung mit einem Klick, ohne neues Foto.",
  },
  {
    title: "Prüft das Foto vorher",
    text: "Zu dunkel, Kunstlicht, Filter, unscharf oder gar kein Haar im Bild: Ein schneller Vorab-Check sagt der Kundin, was sie besser machen kann. Die eigentliche Analyse läuft erst, wenn das Foto taugt.",
  },
  {
    title: "Lernt aus Korrekturen",
    text: "Friseurinnen und Team können ein Ergebnis korrigieren. Die besten Korrekturen bekommt die KI bei jeder neuen Analyse als Beispiel mit.",
  },
  {
    title: "Farbdaten an einer Stelle",
    text: "Helligkeit, Unterton und Beschreibung jeder Farbe werden in einer Tabelle gepflegt und automatisch in den Shop übertragen. Die Produktseiten zeigen sie als „Farbe im Detail“.",
  },
];

const TECHNIK = [
  { title: "KI", text: "Claude von Anthropic mit Bilderkennung. Ein schneller Vorab-Check für die Fotoqualität, danach die genaue Farbanalyse mit dem Foto und der Farbtafel des Shops." },
  { title: "Shop", text: "Widget direkt im Shopify-Theme. Produktdaten und Farbmerkmale kommen aus Shopify, gepflegt über eine Google-Tabelle mit automatischem Abgleich." },
  { title: "Server", text: "Ein schlanker Cloudflare Worker verbindet Shop und KI und speichert Korrekturen. Laufende Kosten: rund 1,7 Cent pro Analyse." },
  { title: "Datenschutz", text: "Die Kundin willigt vor der Analyse ein. Das Foto wird nur für die Farbanalyse übermittelt und nicht gespeichert." },
];

function Bild({ src, alt, text }: { src: typeof empfehlungen; alt: string; text: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
        <Image src={src} alt={alt} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-[15px] text-muted">{text}</figcaption>
    </figure>
  );
}

export default function KiFarbberatungPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ href: "/referenzen", label: "Referenzen" }, { label: "KI-Farbberatung" }]}
          title="KI-Farbberatung: Foto hochladen, passende Farbe finden."
          intro="Für Hairvenly haben wir eine Farbberatung in den Online-Shop gebaut. Kundinnen laden ein Foto ihrer Haare hoch, die KI erkennt die Haarfarbe und empfiehlt die passenden Extensions, samt Begründung und Warenkorb-Knopf. Hier zeigen wir sie mit einer Beispielfirma und gezeichneten Beispielfotos."
          aside={<ProjektVideo name="beratung" ordner="ki-farbberatung" address="Farbberatung im Shop · Demo" label="Bildschirmvideo der Farbberatung: Ein Beispielfoto mit Balayage wird gewählt und analysiert. Die KI beschreibt die Haarfarbe und zeigt drei passende Extensions. Die Empfehlung wird heller gestellt, eine Farbe kommt in den Warenkorb." onDark />}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={LIVE} className={btnSolidLg}>
              Live-Demo ausprobieren
            </Link>
            <Link href="/kontakt" className={btnGhostLightLg}>
              {CTA_LABEL}
            </Link>
          </div>
        </PageHeader>

        <SplitSection
          id="ausgangslage"
          headingId="ausgangslage-heading"
          title="Ausgangslage"
          text="Hairvenly verkauft Extensions in vielen Farbtönen. Die wichtigste Frage vor dem Kauf: Welche Farbe passt zu meinem Haar?"
        >
          <DefRows items={AUSGANGSLAGE} />
        </SplitSection>

        <SplitSection
          id="funktionen"
          headingId="funktionen-heading"
          title="Was die Farbberatung kann"
          text="Eine Beratung wie im Salon, rund um die Uhr im Shop, und ein Bereich fürs Team, um sie immer besser zu machen."
          tone="fog"
        >
          <DefRows items={FUNKTIONEN} />
        </SplitSection>

        <section aria-labelledby="einblicke-heading" className="bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="einblicke-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] leading-[1.12] sm:text-[2.15rem]">
              Einblicke
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
              Fürs Team: Wie oft die Beratung genutzt wird, was danach gekauft wird und woraus die KI lernt.
            </p>
            <ProjektVideo
              name="team"
              ordner="ki-farbberatung"
              address="Farbtafel und Lernen · Demo"
              label="Bildschirmvideo der Team-Ansicht: Analysen und Käufe pro Tag, häufig empfohlene Farben, Korrekturen von Friseurinnen als Lernbeispiele, die Farbtafel mit Beschreibungen und der Abgleich mit dem Shop."
              className="mt-10"
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <Bild src={empfehlungen} alt="Drei empfohlene Extensions-Farben mit Übereinstimmung in Prozent, Begründung und Preis" text="Top 3 mit Begründung, feinjustierbar: heller, dunkler, wärmer, kühler." />
              <Bild src={fotopruefung} alt="Hinweis, dass ein Foto bei Kunstlicht zu dunkel ist, mit Tipp für ein besseres Foto" text="Fotoprüfung: Bei Kunstlicht oder Filter bekommt die Kundin einen Tipp statt einer falschen Empfehlung." />
              <Bild src={lernen} alt="Korrekturen von Friseurinnen, die als Lernbeispiele für die KI aktiv sind" text="Korrekturen von Friseurinnen werden zu Lernbeispielen für die KI." />
              <figure className="mx-auto w-full max-w-[20rem]">
                <div className="overflow-hidden rounded-[2rem] border-[6px] border-night bg-night">
                  <Image src={handy} alt="Ergebnis der Farbberatung auf dem Smartphone" sizes="320px" className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-[15px] text-muted">Auf dem Handy: Foto direkt mit der Kamera machen.</figcaption>
              </figure>
            </div>
            <Note title="Alle Fotos und Daten sind Beispiele">
              Videos, Bilder und Live-Demo zeigen die Beispielfirma „Nordlicht“ mit gezeichneten Beispielfotos, Beispielfarben und Beispielzahlen. In der Live-Demo
              analysiert keine echte KI: Die Beispielfotos haben eine vorbereitete Analyse, eigene Fotos misst eine einfache Farbmessung direkt im Browser.
              Aufbau und Funktionen entsprechen der Farbberatung, die Hairvenly im Shop einsetzt.
            </Note>
            <div className="mt-8">
              <Link href={LIVE} className={btnSolid}>
                Live-Demo ausprobieren
              </Link>
            </div>
          </div>
        </section>

        <SplitSection id="technik" headingId="technik-heading" title="Technik" text="Klein, günstig im Betrieb und direkt im bestehenden Shop." tone="fog">
          <DefRows items={TECHNIK} />
        </SplitSection>

        <Cta
          title="Ihre Kundschaft fragt: Was passt zu mir?"
          text="Ob Haarfarbe, Hautton, Größe oder Stil: Wo Kundinnen vor dem Kauf unsicher sind, kann eine KI-Beratung per Foto helfen. Im ersten Gespräch schauen wir, ob das bei Ihnen funktioniert. Kostenlos und unverbindlich."
        />
      </main>
      <Footer />
    </>
  );
}
