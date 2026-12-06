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
import entwurf from "@/public/images/projekte/ki-chatbot/entwurf.webp";
import themen from "@/public/images/projekte/ki-chatbot/statistik-themen.webp";
import lernen from "@/public/images/projekte/ki-chatbot/statistik-lernen.webp";
import handy from "@/public/images/projekte/ki-chatbot/posteingang-handy.webp";

/* Projektseite: KI-Chatbot für Instagram und WhatsApp, gebaut für Hairvenly.
   Gezeigt wird ein Nachbau mit der erfundenen Demofirma „Nordlicht Naturkosmetik“
   (lib/live-demo/chatbot.ts) – keine echten Chats, Namen oder Zahlen von Hairvenly.
   Bilder und Videos: npm run build && node scripts/aufnahmen/ki-chatbot.mjs */

const LIVE = "/live-demo/chatbot/";

export const metadata: Metadata = pageMeta({
  title: "Projekt: KI-Chatbot für Instagram und WhatsApp",
  description:
    "Für Hairvenly hat QonteX einen KI-Chatbot gebaut, der Kundenfragen auf Instagram und WhatsApp beantwortet: mit Wissen aus Shop und Lager, Entwürfen zur Freigabe, Wächter für heikle Fälle und einem Posteingang fürs Team. Mit Live-Demo.",
  path: "/referenzen/ki-chatbot/",
});

const AUSGANGSLAGE = [
  {
    title: "Viele Fragen, immer wieder dieselben",
    text: "Welcher Farbton passt? Wo bleibt meine Bestellung? Ist das wieder da? Ein großer Teil der Nachrichten auf Instagram und WhatsApp wiederholt sich, und jede einzelne kostet Zeit.",
  },
  {
    title: "Antworten kamen zu spät",
    text: "Abends und am Wochenende blieben Nachrichten liegen. Wer erst am nächsten Tag Antwort bekommt, kauft oft woanders.",
  },
  {
    title: "Ein Chatbot darf nichts erfinden",
    text: "Falsche Preise, erfundene Lieferzeiten oder eine falsche Adresse schaden mehr als gar keine Antwort. Der Bot musste also verlässlich sein und wissen, wann ein Mensch übernimmt.",
  },
];

const FUNKTIONEN = [
  {
    title: "Antwortet natürlich und versteht den Zusammenhang",
    text: "Der Bot liest das ganze Gespräch, nicht nur die letzte Nachricht. Er weiß, worum es vorher ging, versteht Rückfragen wie „Gibt's die zwei auch als Set?“ und antwortet wie jemand aus dem Team, nicht mit Textbausteinen.",
  },
  {
    title: "Antwortet in Sekunden, rund um die Uhr",
    text: "Auf Instagram und WhatsApp, im Ton der Marke, mit Produktempfehlungen samt Preis und aktuellem Lagerbestand.",
  },
  {
    title: "Weiß nur, was stimmt",
    text: "Der Bot greift auf Produktdaten, Lager, Bestellungen, Termine und die Regeln des Teams zu. Mehrere Prüfschritte vor dem Senden fangen erfundene Angaben ab.",
  },
  {
    title: "Drei Modi pro Gespräch",
    text: "Auto-Antwort, Assistiert (der Bot schreibt einen Entwurf, das Team gibt frei) oder Du übernimmst (der Bot schweigt). Entwürfe lassen sich mit einem Klick kürzer, förmlicher oder mit Gutschein umschreiben.",
  },
  {
    title: "Der Wächter",
    text: "Erkennt Reklamationen, Händleranfragen und lange Wartezeiten und holt das Team dazu. Harmlose Fälle wie Story-Erwähnungen lösen keinen Alarm aus.",
  },
  {
    title: "Erledigt Aufgaben, nicht nur Fragen",
    text: "Findet Bestellungen und ihren Status, setzt Kundinnen auf die Warteliste für ausverkaufte Ware und bucht Termine.",
  },
  {
    title: "Lernt vom Team",
    text: "Antworten des Teams, die oft gebraucht werden, schlägt der Bot als neues Wissen vor. Ein Klick, und er beantwortet die Frage künftig selbst.",
  },
  {
    title: "Statistik und Kosten im Blick",
    text: "Wie viel der Bot erledigt, zu welchen Themen, wie schnell, und was jedes Gespräch an KI-Kosten verursacht.",
  },
];

const TECHNIK = [
  { title: "KI", text: "Claude von Anthropic, je nach Aufgabe ein großes oder ein schnelles, günstiges Modell, mit Zwischenspeicher für wiederkehrende Anweisungen." },
  { title: "Kanäle", text: "Instagram und WhatsApp über die offizielle Schnittstelle von Meta, dazu ein Test-Chat im Dashboard." },
  { title: "Wissen", text: "Produkte, Farben, Preise, Lager und Bestellungen aus Shopify und der eigenen Datenbank (Supabase), Grundlage war die Auswertung von über 3.000 echten Kundengesprächen." },
  { title: "Sicherheit", text: "Prüfschritte vor und nach der KI, Wortfilter, Not-Aus für den Bot und Rollen im Team: Jede Mitarbeiterin sieht, was sie braucht." },
];

function Bild({ src, alt, text }: { src: typeof entwurf; alt: string; text: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[14px] border border-rule bg-white">
        <Image src={src} alt={alt} sizes="(min-width: 1024px) 600px, 100vw" className="h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-[15px] text-muted">{text}</figcaption>
    </figure>
  );
}

export default function KiChatbotPage() {
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          crumbs={[{ href: "/referenzen", label: "Referenzen" }, { label: "KI-Chatbot" }]}
          title="KI-Chatbot: Kundenfragen in Sekunden beantwortet, das Team behält die Kontrolle."
          intro="Für Hairvenly haben wir einen Chatbot gebaut, der Nachrichten auf Instagram und WhatsApp beantwortet, Produkte empfiehlt, Bestellungen findet und Termine bucht. Er antwortet ganz natürlich und versteht das ganze Gespräch, nicht nur die letzte Nachricht. Was heikel ist, landet beim Team. Hier zeigen wir ihn mit einer Beispielfirma und Beispielgesprächen."
          aside={<ProjektVideo name="posteingang" ordner="ki-chatbot" address="Chat-Posteingang · Demo" label="Bildschirmvideo des Chat-Posteingangs: Eine Kundin fragt nach einem Geschenkset, der Bot sucht im Produktwissen und antwortet mit Empfehlung. Danach wird ein Entwurf zu einer Reklamation umgeschrieben und freigegeben, das Team beantwortet eine Händleranfrage." onDark />}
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
          text="Hairvenly berät viel über Instagram und WhatsApp: zu Farben, Methoden, Pflege und Bestellungen. Das Team sollte entlastet werden, ohne dass die Beratung schlechter wird."
        >
          <DefRows items={AUSGANGSLAGE} />
        </SplitSection>

        <SplitSection
          id="funktionen"
          headingId="funktionen-heading"
          title="Was der Chatbot kann"
          text="Ein Bot für die Kundschaft und ein Posteingang fürs Team, beides im internen Dashboard."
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
              Die Statistik: was der Bot übernimmt, zu welchen Themen, und was er vom Team lernt.
            </p>
            <ProjektVideo
              name="statistik"
              ordner="ki-chatbot"
              address="Chatbot-Statistik · Demo"
              label="Bildschirmvideo der Chatbot-Statistik: Anteil automatisch beantworteter Gespräche, Nachrichten pro Tag, Themen, und zwei Team-Antworten werden als neues Wissen übernommen."
              className="mt-10"
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <Bild src={entwurf} alt="Bot-Entwurf zu einer Reklamation mit Schaltflächen zum Freigeben und Überarbeiten" text="Reklamation: Der Bot schreibt den Entwurf, das Team gibt frei oder lässt umschreiben." />
              <Bild src={themen} alt="Themen der Gespräche mit Anteil, der automatisch erledigt wird" text="Bestellstatus und Beratung erledigt der Bot fast allein, Reklamationen bewusst nicht." />
              <Bild src={lernen} alt="Vorschläge des Bots, Antworten des Teams als Wissen zu übernehmen" text="Bot lernt vom Team: häufige Antworten mit einem Klick ins Wissen übernehmen." />
              <figure className="mx-auto w-full max-w-[20rem]">
                <div className="overflow-hidden rounded-[2rem] border-[6px] border-night bg-night">
                  <Image src={handy} alt="Chat-Posteingang auf dem Smartphone mit einer Produktempfehlung des Bots" sizes="320px" className="h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-[15px] text-muted">Auf dem Handy: Gespräche auch unterwegs freigeben.</figcaption>
              </figure>
            </div>
            <Note title="Alle Gespräche sind Beispiele">
              Videos, Bilder und Live-Demo zeigen die Beispielfirma „Nordlicht Naturkosmetik“ mit Beispielkundinnen, -nachrichten und -zahlen. In der Live-Demo
              antwortet keine echte KI, die Abläufe sind vorbereitet. Aufbau und Funktionen entsprechen dem Chatbot, den Hairvenly täglich nutzt.
            </Note>
            <div className="mt-8">
              <Link href={LIVE} className={btnSolid}>
                Live-Demo ausprobieren
              </Link>
            </div>
          </div>
        </section>

        <SplitSection id="technik" headingId="technik-heading" title="Technik" text="Gebaut für den täglichen Einsatz mit echten Kundinnen." tone="fog">
          <DefRows items={TECHNIK} />
        </SplitSection>

        <Cta
          title="Sie möchten auch so einen Chatbot?"
          text="Ob Instagram, WhatsApp oder die eigene Website: Im ersten Gespräch schauen wir, welche Fragen Ihre Kundschaft stellt und was ein Bot davon verlässlich übernehmen kann. Kostenlos und unverbindlich."
        />
      </main>
      <Footer />
    </>
  );
}
