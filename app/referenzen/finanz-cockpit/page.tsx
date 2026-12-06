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
import ust from "@/public/images/projekte/finanz-cockpit/finanzen-umsatzsteuer.webp";
import gesundheit from "@/public/images/projekte/finanz-cockpit/finanzen-gesundheit.webp";
import wasWaereWenn from "@/public/images/projekte/finanz-cockpit/liquiditaet-was-waere-wenn.webp";
import handy from "@/public/images/projekte/finanz-cockpit/liquiditaet-handy.webp";

/* Projektseite: Finanzbereich im internen Dashboard von Hairvenly (Liquiditätsplan, USt,
   ESt/GewSt, Gesundheits-Check). Gezeigt wird ein Nachbau mit der erfundenen Demofirma
   „Nordlicht Naturkosmetik“ (lib/live-demo/nordlicht.ts) – keine echten Zahlen von Hairvenly.
   Bilder und Videos: npm run build && npm run aufnahmen */

const LIVE = "/live-demo/liquiditaet/";

export const metadata: Metadata = pageMeta({
  title: "Projekt: Finanz-Cockpit mit Liquiditätsvorschau",
  description:
    "Für Hairvenly hat QonteX ein Finanz-Cockpit gebaut: Kontostand der nächsten Monate mit allen Zahlungen und Steuerterminen, Umsatzsteuer Monat für Monat, Steuer-Hochrechnung und Gesundheits-Check. Mit Live-Demo.",
  path: "/referenzen/finanz-cockpit/",
});

const AUSGANGSLAGE = [
  {
    title: "Viele Zahlungen, die nicht zusammenpassen",
    text: "Ware aus dem Ausland wird in Raten bezahlt, bei Ankunft kommen Einfuhrumsatzsteuer und Zoll dazu. Daneben laufen Umsatzsteuer, Lohnsteuer und Vorauszahlungen, jeweils mit eigenem Termin.",
  },
  {
    title: "Der Kontostand von heute sagt wenig",
    text: "Nach einer starken Aktionswoche ist das Konto voll. Ob das Geld auch noch reicht, wenn sechs Wochen später Restzahlung, Einfuhrabgaben und Steuer in dieselbe Woche fallen, sieht man daran nicht.",
  },
  {
    title: "Die Zahlen lagen an vielen Orten",
    text: "Bankkonto, Shop, Kasse, Bestellungen bei Lieferanten und Steuerbescheide: Wer wissen wollte, wo das Unternehmen steht, musste alles von Hand zusammentragen.",
  },
];

const FUNKTIONEN = [
  {
    title: "Kontostand für die nächsten Monate, Tag für Tag",
    text: "Bis heute der echte Kontostand, danach die Vorschau: erwartete Einnahmen nach Wochentag und Saison, abzüglich aller bekannten Zahlungen. Der tiefste Punkt und die Reserve sind sofort zu sehen.",
  },
  {
    title: "Jeder Termin an seinem Tag",
    text: "Lieferantenraten, Einfuhrabgaben, Gehälter, Umsatz-, Lohn-, Einkommen- und Gewerbesteuer erscheinen als Marken und Balken im Diagramm. Ein Klick auf einen Tag zeigt, was dort abgeht.",
  },
  {
    title: "Was wäre wenn",
    text: "Bestellung verschieben, Aktion besser als geplant, Ausgabe streichen: Die Kurve rechnet sofort neu, die alte bleibt zum Vergleich gestrichelt stehen.",
  },
  {
    title: "Umsatzsteuer Monat für Monat",
    text: "Was bezahlt, erstattet oder gemeldet ist und was noch kommt, mit Fälligkeit nach Dauerfristverlängerung. Der laufende Monat wird aus den Umsätzen bis heute hochgerechnet.",
  },
  {
    title: "Einkommen- und Gewerbesteuer hochgerechnet",
    text: "Aus dem Gewinn bis heute ergibt sich die Steuer fürs ganze Jahr. Abzüglich der Vorauszahlungen bleibt die zu erwartende Nachzahlung, lange bevor der Bescheid kommt.",
  },
  {
    title: "Wirtschaftet das Unternehmen gesund?",
    text: "Rohertrag, Überschuss pro Monat, Wachstum, Reserve und Steuerrücklage mit Ampel: gut, beobachten oder kritisch.",
  },
];

const TECHNIK = [
  { title: "Datenquellen", text: "Kontoumsätze direkt von der Bank, Bestellungen und Umsätze aus Shopify, Termine und Lieferungen aus der eigenen Bestellverwaltung." },
  { title: "Rechnung", text: "Eigene Prognose in TypeScript: Einnahmen nach Saison und Wochentag, Ratenpläne der Lieferanten, Steuertermine nach den gesetzlichen Fristen." },
  { title: "Oberfläche", text: "Next.js und React, Diagramme mit Recharts, am Desktop und auf dem Handy nutzbar." },
  { title: "Datenbank und Zugang", text: "Supabase mit Anmeldung und Rollen: Finanzen sieht nur, wer sie sehen soll." },
];

function Bild({ src, alt, text }: { src: typeof ust; alt: string; text: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
        <Image src={src} alt={alt} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-[15px] text-muted">{text}</figcaption>
    </figure>
  );
}

export default function FinanzCockpitPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ href: "/referenzen", label: "Referenzen" }, { label: "Finanz-Cockpit" }]}
          title="Finanz-Cockpit: wissen, was in drei Monaten auf dem Konto ist."
          intro="Für Hairvenly haben wir einen Finanzbereich im eigenen Dashboard gebaut. Er zeigt jeden Tag, wie viel Geld da ist, welche Zahlungen und Steuern kommen und ob das Unternehmen wirtschaftlich arbeitet. Hier zeigen wir ihn mit einer Beispielfirma und Beispielzahlen."
          aside={<ProjektVideo name="liquiditaet" ordner="finanz-cockpit" address="Liquidität · Demo" label="Bildschirmvideo der Liquiditätsvorschau: Mauszeiger fährt über den Kontoverlauf, Steuertermine werden angezeigt, ein Was-wäre-wenn-Schalter verschiebt eine Zahlung und hebt den Tiefpunkt an." onDark />}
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
          text="Hairvenly verkauft online und im eigenen Studio. Die Ware kommt aus dem Ausland. Die Kernfrage lautete: Reicht das Geld, wenn die nächste Lieferung bezahlt werden muss?"
        >
          <DefRows items={AUSGANGSLAGE} />
        </SplitSection>

        <SplitSection
          id="funktionen"
          headingId="funktionen-heading"
          title="Was das Cockpit kann"
          text="Ein Bereich im internen Dashboard, der Zahlen aus Bank, Shop und Bestellungen zusammenführt und jeden Tag neu rechnet."
          tone="fog"
        >
          <DefRows items={FUNKTIONEN} />
        </SplitSection>

        {/* Zweites Video und Bilder */}
        <section aria-labelledby="einblicke-heading" className="bg-white">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="einblicke-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] leading-[1.12] sm:text-[2.15rem]">
              Einblicke
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">
              Die Finanzübersicht: Konten, Umsatz, Umsatzsteuer, Steuern und der Gesundheits-Check auf einer Seite.
            </p>
            <ProjektVideo
              name="finanzen"
              ordner="finanz-cockpit"
              address="Finanzen · Demo"
              label="Bildschirmvideo der Finanzübersicht: Kennzahlen, Umsatzsteuer je Monat mit Status, Gesundheits-Check, Umsatz, Fixkosten und Steuertermine."
              className="mt-10"
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <Bild src={ust} alt="Karte Umsatzsteuer 2026 mit Balken je Monat: bezahlt, erstattet, gemeldet und hochgerechnet, rechts die offenen Zahlungen" text="Umsatzsteuer: bezahlt, erstattet, gemeldet und hochgerechnet, mit Fälligkeit." />
              <Bild src={gesundheit} alt="Gesundheits-Check mit sechs Kennzahlen und Ampel" text="Gesundheits-Check: sechs Kennzahlen, jede mit Ampel und kurzer Erklärung." />
              <Bild src={wasWaereWenn} alt="Was-wäre-wenn-Schalter mit neuem Tiefpunkt der Liquidität" text="Was wäre wenn: Zahlung verschieben und sofort sehen, was es bringt." />
              <figure className="mx-auto w-full max-w-[20rem]">
                <div className="overflow-hidden rounded-[2rem] border-[6px] border-night bg-night">
                  <Image src={handy} alt="Liquiditätsseite auf dem Smartphone" sizes="320px" className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-[15px] text-muted">Auf dem Handy: die wichtigsten Zahlen auch unterwegs.</figcaption>
              </figure>
            </div>
            <Note title="Alle Zahlen sind Beispielzahlen">
              Videos, Bilder und Live-Demo zeigen die Beispielfirma „Nordlicht Naturkosmetik“ mit Beispielzahlen. Aufbau und Funktionen entsprechen dem
              Cockpit, das Hairvenly täglich nutzt; die echten Zahlen von Hairvenly bleiben bei Hairvenly.
            </Note>
            <div className="mt-8">
              <Link href={LIVE} className={btnSolid}>
                Live-Demo ausprobieren
              </Link>
            </div>
          </div>
        </section>

        <SplitSection id="technik" headingId="technik-heading" title="Technik" text="Gebaut für den täglichen Einsatz, nicht als Präsentation." tone="fog">
          <DefRows items={TECHNIK} />
        </SplitSection>

        <Cta
          title="Sie möchten Ihre Zahlen auch so im Blick haben?"
          text="Ob Liquidität, Steuern oder Kennzahlen: Im ersten Gespräch schauen wir, wo Ihre Daten heute liegen und was sich daraus bauen lässt. Kostenlos und unverbindlich."
        />
      </main>
      <Footer />
    </>
  );
}
