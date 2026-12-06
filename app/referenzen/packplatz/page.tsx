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
import falsch from "@/public/images/projekte/packplatz/falsche-variante.webp";
import komplett from "@/public/images/projekte/packplatz/komplett.webp";
import fehler from "@/public/images/projekte/packplatz/abgefangen.webp";
import handy from "@/public/images/projekte/packplatz/packen-handy.webp";

/* Projektseite: Packplatz mit Scanner, gebaut für Hairvenly.
   Gezeigt wird ein Nachbau mit der Beispielfirma „Nordlicht Naturkosmetik“
   (lib/live-demo/packplatz.ts) – keine echten Bestellungen, Namen oder Zahlen von Hairvenly.
   Bilder und Videos: npm run build && node scripts/aufnahmen/packplatz.mjs */

const LIVE = "/live-demo/packplatz/";

export const metadata: Metadata = pageMeta({
  title: "Projekt: Packplatz mit Scanner",
  description:
    "Für Hairvenly hat QonteX einen Packplatz gebaut: Jeder Artikel wird vor dem Versand gegen die Shopify-Bestellung gescannt, falsche Ware fällt sofort auf, jedes Paket bekommt ein Beweisfoto. Mit Live-Demo.",
  path: "/referenzen/packplatz/",
});

const AUSGANGSLAGE = [
  {
    title: "Viele ähnliche Artikel",
    text: "Gleiche Produkte in vielen Farben, Größen und Varianten. Beim Packen sehen sie fast gleich aus, eine Verwechslung passiert schnell.",
  },
  {
    title: "Shopify weiß nicht, was im Karton liegt",
    text: "Shopify kennt die Bestellung und druckt Lieferschein und Versandetikett. Ob die richtige Ware im Paket ist, prüft es nicht. Dafür gibt es nur Zusatz-Apps mit Monatsgebühr, die nicht zu den eigenen Abläufen passen.",
  },
  {
    title: "„Da fehlte etwas“",
    text: "Bei Reklamationen stand Aussage gegen Aussage. Ohne Nachweis blieb meist nur, kostenlos nachzuschicken.",
  },
];

const FUNKTIONEN = [
  {
    title: "Lieferschein scannen, Bestellung ist offen",
    text: "Jeder Lieferschein trägt einen QR-Code. Ein Scan öffnet die Bestellung mit allen Positionen, ganz ohne Suchen.",
  },
  {
    title: "Jeder Artikel wird gescannt",
    text: "Mit Handscanner oder Handy-Kamera. Grün und Piepton heißt richtig. Rot und Warnton heißt: falscher Artikel, falsche Variante oder schon genug davon im Karton.",
  },
  {
    title: "Beweisfoto an der iPhone-Station",
    text: "Ein iPhone liegt fest am Packtisch. Ein Tipp, und das Foto von Ware und Rechnung landet bei genau dieser Bestellung.",
  },
  {
    title: "Erst prüfen, dann versenden",
    text: "Versandschein und Rückmeldung an Shopify gibt es erst, wenn alles gescannt ist. Fehlende Hausnummern oder nachträglich geänderte Bestellungen fallen vorher auf.",
  },
  {
    title: "Anzeige am Packtisch",
    text: "Ein großer Bildschirm zeigt, was als Nächstes gescannt werden muss. Nach jedem Paket gibt es kurz Konfetti und ein „Gut gemacht“.",
  },
  {
    title: "Statistik und Archiv",
    text: "Pakete pro Tag und Person, Pack-Zeit, abgefangene Fehler. Jede Bestellung bleibt mit Bearbeiterin, Scan-Verlauf und Foto nachvollziehbar.",
  },
  {
    title: "Rund um den Versand",
    text: "Lieferscheine gesammelt drucken, Zahlungseingänge bei Vorkasse zuordnen, Gewerbekunden im Blick, Ware als „nicht vorhanden“ markieren.",
  },
];

const TECHNIK = [
  { title: "Shopify", text: "Bestellungen, Barcodes und Adressen kommen direkt aus Shopify. Nach dem Packen wird die Bestellung dort als versendet markiert, die Kundin bekommt die Sendungsnummer." },
  { title: "Scanner", text: "Handelsübliche Handscanner und die Kamera eines Smartphones, optimiert für Strichcodes auf kleinen Etiketten." },
  { title: "Echtzeit", text: "Packtisch, Anzeige-Bildschirm und iPhone-Station bleiben automatisch gleich, egal an welchem Gerät gescannt wird." },
  { title: "Plattform", text: "Teil des internen Dashboards (Next.js, Supabase) mit Rollen: Wer packt, sieht den Packplatz, nicht die Finanzen." },
];

function Bild({ src, alt, text }: { src: typeof falsch; alt: string; text: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
        <Image src={src} alt={alt} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-[15px] text-muted">{text}</figcaption>
    </figure>
  );
}

export default function PackplatzPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ href: "/referenzen", label: "Referenzen" }, { label: "Packplatz" }]}
          title="Packplatz: Jedes Paket geprüft, bevor es zugeht."
          intro="Für Hairvenly haben wir einen Packplatz gebaut, an dem jeder Artikel gegen die Shopify-Bestellung gescannt wird. Falsche Ware fällt am Tisch auf, nicht bei der Kundin, und jedes Paket bekommt ein Beweisfoto. Hier zeigen wir ihn mit einer Beispielfirma und Beispielbestellungen."
          aside={<ProjektVideo name="packen" ordner="packplatz" address="Packplatz · Demo" label="Bildschirmvideo des Packplatzes: Ein Lieferschein wird gescannt, die Artikel werden einzeln gescannt. Eine falsche Variante wird rot gemeldet. Danach Beweisfoto, Versandschein drucken und ein Glückwunsch mit Konfetti." onDark />}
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
          text="Hairvenly verschickt jeden Tag viele Pakete mit Ware, die sich sehr ähnlich sieht. Eine Verwechslung kostet Rücksendung, Nachversand und Vertrauen."
        >
          <DefRows items={AUSGANGSLAGE} />
        </SplitSection>

        <SplitSection
          id="funktionen"
          headingId="funktionen-heading"
          title="Was der Packplatz kann"
          text="Shopify markiert, was versendet wurde. Der Packplatz stellt sicher, dass das Richtige im Paket ist."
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
              Die Statistik: wie viel gepackt wird, wie schnell, und welche Fehler der Scanner abgefangen hat.
            </p>
            <ProjektVideo
              name="statistik"
              ordner="packplatz"
              address="Pack-Statistik · Demo"
              label="Bildschirmvideo der Pack-Statistik: Pakete pro Tag nach Person, Team-Übersicht, abgefangene Fehler und das Archiv mit Beweisfotos."
              className="mt-10"
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <Bild src={falsch} alt="Rote Warnung: falsche Variante gescannt, bestellt ist eine andere Größe" text="Falsche Variante: Der Scanner meldet sich, bevor die Ware im Karton liegt." />
              <Bild src={komplett} alt="Bestellung komplett gescannt, mit Beweisfoto und Knopf zum Versandschein" text="Alles gescannt, Foto gemacht: erst dann gibt es den Versandschein." />
              <Bild src={fehler} alt="Liste der abgefangenen Fehler mit Art, Bestellung und Person" text="Jeder abgefangene Fehler wäre ein falsches Paket gewesen." />
              <figure className="mx-auto w-full max-w-[20rem]">
                <div className="overflow-hidden rounded-[2rem] border-[6px] border-night bg-night">
                  <Image src={handy} alt="Packplatz auf dem Smartphone mit der nächsten zu scannenden Position" sizes="320px" className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-[15px] text-muted">Auf dem Handy: Die Kamera wird zum Scanner.</figcaption>
              </figure>
            </div>
            <Note title="Alle Bestellungen sind Beispiele">
              Videos, Bilder und Live-Demo zeigen die Beispielfirma „Nordlicht Naturkosmetik“ mit Beispielbestellungen, -namen und -zahlen. Produkte und Fotos
              sind gezeichnet. Aufbau und Abläufe entsprechen dem Packplatz, an dem Hairvenly jeden Tag packt.
            </Note>
            <div className="mt-8">
              <Link href={LIVE} className={btnSolid}>
                Live-Demo ausprobieren
              </Link>
            </div>
          </div>
        </section>

        <SplitSection id="technik" headingId="technik-heading" title="Technik" text="Direkt an Shopify angebunden, ohne Monatsgebühr für eine Zusatz-App." tone="fog">
          <DefRows items={TECHNIK} />
        </SplitSection>

        <Cta
          title="Bei Ihnen landet manchmal das Falsche im Paket?"
          text="Ob Shopify, WooCommerce oder eigenes Warenwirtschaftssystem: Im ersten Gespräch schauen wir uns Ihren Versand an und was ein Scan-Packplatz bei Ihnen bringen würde. Kostenlos und unverbindlich."
        />
      </main>
      <Footer />
    </>
  );
}
