import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import BrowserFrame from "@/components/BrowserFrame";
import Cta from "@/components/Cta";
import { DefRows, SplitSection, btnGhostLightLg, btnSolidLg, container } from "@/components/ui";
import { CTA_LABEL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import desktop from "@/public/images/referenzen/hairvenly-desktop.webp";
import handy from "@/public/images/referenzen/hairvenly-handy.webp";
import farben from "@/public/images/referenzen/hairvenly-farben.webp";
import geschenk from "@/public/images/referenzen/hairvenly-geschenk.webp";

/* Landingpage zur Referenz Hairvenly (Echthaar Extensions, Studio in Bremen-Überseestadt).
   Nur Tatsachen nennen, die auf hairvenly.de zu sehen sind (Stand der Bildschirmfotos: 29.11.2026,
   Black-Friday-Aktion). Ziel auch für einen Link „Website von QonteX“ im Footer von hairvenly.de. */

const URL = "https://hairvenly.de/";

export const metadata: Metadata = pageMeta({
  title: "Referenz Hairvenly: Website mit Online-Shop",
  description:
    "QonteX hat die Website von Hairvenly gebaut: Online-Shop für Echthaar Extensions mit Farbauswahl, Methoden-Finder, Aktionen mit Countdown und Beratung per WhatsApp.",
  path: "/referenzen/hairvenly/",
});

const FUNKTIONEN = [
  {
    title: "Online-Shop",
    text: "Tapes, Mini-Tapes, Bondings, Tressen, Clip-ins und Ponytails, jeweils glatt oder wellig, dazu die eigene Pflegelinie und Zubehör.",
  },
  {
    title: "Farbauswahl mit echten Fotos",
    text: "Jeder Farbton als Foto, sortiert nach Haarart und Farbfamilie. Wer unsicher ist, lädt ein Foto bei Tageslicht hoch und bekommt eine Empfehlung für die passende Nuance.",
  },
  {
    title: "Methoden-Finder",
    text: "Drei kurze Fragen, danach empfiehlt die Seite die passende Methode.",
  },
  {
    title: "Aktionen, die verkaufen",
    text: "Black Friday und Herowoche mit Rabattcode zum Kopieren, Countdown und einer Geschenkbox zum Öffnen, über die sich Kundinnen für den Newsletter anmelden.",
  },
  {
    title: "Beratung und Termin",
    text: "WhatsApp-Chat direkt auf der Seite und Termine für das Studio in Bremen-Überseestadt.",
  },
  {
    title: "Bereich für Salons",
    text: "Eigene Seiten für Gewerbekunden und Schulungen.",
  },
];

export default function HairvenlyPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ href: "/referenzen", label: "Referenzen" }, { label: "Hairvenly" }]}
          title="Die Website von Hairvenly hat QonteX gebaut."
          intro="Hairvenly aus Bremen verkauft Echthaar Extensions online und setzt sie im eigenen Studio in der Überseestadt ein. Für Hairvenly haben wir die Website mit Online-Shop umgesetzt: vom Shop über die Farbauswahl bis zur Beratung per WhatsApp."
          aside={<BrowserFrame src={desktop} address="hairvenly.de" href={URL} priority />}
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={URL} target="_blank" rel="noopener" className={btnSolidLg}>
              hairvenly.de ansehen
              <span className="sr-only"> (öffnet in neuem Tab)</span>
            </a>
            <Link href="/kontakt" className={btnGhostLightLg}>
              {CTA_LABEL}
            </Link>
          </div>
        </PageHeader>

        <SplitSection
          id="funktionen"
          headingId="funktionen-heading"
          title="Was die Seite kann"
          text="Ein Shop, der wie das Studio wirkt: ruhig, hochwertig und so gebaut, dass Kundinnen ihre Extensions auch ohne Beratung vor Ort sicher auswählen."
        >
          <DefRows items={FUNKTIONEN} />
        </SplitSection>

        {/* Einblicke: Handy-Ansicht hoch, rechts daneben Farbauswahl und Geschenkbox */}
        <section aria-labelledby="einblicke-heading" className="bg-fog">
          <div className={`${container} py-20 lg:py-28`}>
            <h2 id="einblicke-heading" className="text-[clamp(1.7rem,5.6vw,2rem)] leading-[1.12] sm:text-[2.15rem]">
              Einblicke
            </h2>
            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-8">
              <figure className="mx-auto w-full max-w-[22rem] lg:max-w-none">
                <div className="overflow-hidden rounded-[2rem] border-[6px] border-night bg-night shadow-[0_30px_60px_-32px_rgba(10,18,32,0.5)]">
                  <Image src={handy} alt="Startseite von hairvenly.de auf dem Smartphone" sizes="(min-width: 1024px) 360px, 22rem" className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-[15px] text-muted">Auf dem Handy: Aktion, Shop und Termin mit dem Daumen erreichbar.</figcaption>
              </figure>
              <div className="grid content-start gap-6 lg:gap-8">
                <figure>
                  <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
                    <Image src={farben} alt="Farbauswahl auf hairvenly.de mit Fotos aller Farbtöne und Filtern nach Farbfamilie" sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full" />
                  </div>
                  <figcaption className="mt-3 text-[15px] text-muted">Farbauswahl: echte Fotos aller Töne, gefiltert nach Haarart und Farbfamilie.</figcaption>
                </figure>
                <figure>
                  <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
                    <Image src={geschenk} alt="Geschenkbox zur Black-Friday-Aktion auf hairvenly.de mit Gutscheinen und Newsletter-Anmeldung" sizes="(min-width: 1024px) 760px, 100vw" className="h-auto w-full" />
                  </div>
                  <figcaption className="mt-3 text-[15px] text-muted">Black Friday: Geschenkbox zum Öffnen, die Anmeldung zum Newsletter inklusive.</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <Cta
          title="Sie möchten auch so eine Website?"
          text="Online-Shop, Terminbuchung oder Unternehmensseite: Im ersten Gespräch klären wir, was Sie brauchen und wie ein Projekt aussehen kann. Kostenlos und unverbindlich."
        />
      </main>
      <Footer />
    </>
  );
}
