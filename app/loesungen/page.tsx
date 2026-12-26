import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import OfferRows from "@/components/OfferRows";
import Cta from "@/components/Cta";
import Anwendungsfaelle from "@/components/Anwendungsfaelle";
import { btnSolidLg, container, textLink } from "@/components/ui";
import { LOESUNGEN } from "@/lib/offers";
import { alleSeiten } from "@/lib/seiten";
import { CTA_LABEL } from "@/lib/company";
import { pageMeta } from "@/lib/seo";
import { BA_PFAD } from "@/lib/business-ai";

export const metadata: Metadata = pageMeta({
  title: "Lösungen: KI-Agenten, WhatsApp, Telefon, CRM",
  description:
    "KI-Agenten, Chatbots, WhatsApp-Automatisierung, Telefonassistent, CRM, Terminbuchung und eigene Business-Tools: Lösungen für Aufgaben, die sich wiederholen.",
  path: "/loesungen/",
});

export default function LoesungenPage() {
  /* Landingpages des SEO-Piloten: je ein bestimmter Anwendungsfall (inhalte/seiten/, Art „landingpage“) */
  const faelle = alleSeiten().filter((s) => s.art === "landingpage");
  return (
    <>
      <Navbar />
      <main id="inhalt" tabIndex={-1} className="outline-none">
        <PageHeader
          title="Lösungen für wiederkehrende Aufgaben im Unternehmen"
          intro="Kundenanfragen beantworten, Anrufe annehmen, Termine vergeben, Anfragen nachverfolgen, Daten zusammenführen: Für diese Aufgaben entwickeln wir Lösungen, die mit Ihren bestehenden Systemen zusammenarbeiten."
          crumbs={[{ label: "Lösungen" }]}
          note={{ hand: "Telefon, Mails, WhatsApp: alles durcheinander!", row: "Anfragen an einem Ort", status: "läuft" }}
        >
          <div className="mt-9">
            <Link href="/kontakt" className={`${btnSolidLg} w-full sm:w-auto`}>
              {CTA_LABEL}
            </Link>
          </div>
        </PageHeader>

        <section aria-label="Unsere Lösungen" className="bg-white">
          <div className={`${container} py-16 lg:py-24`}>
            <OfferRows offers={LOESUNGEN} linkLabel="Zur Lösung" />
            <p className="mt-10 max-w-[44rem] text-[16.5px] leading-relaxed text-muted">
              Wie Online-Buchung und ein KI-Assistent im Alltag aussehen, zeigt unsere{" "}
              <Link href="/demo" className={textLink}>
                Buchungs-Demo
              </Link>{" "}
              mit zwei erfundenen Betrieben aus Gastronomie und Kfz-Service.
            </p>
            <p className="mt-4 max-w-[44rem] text-[16.5px] leading-relaxed text-muted">
              Mehrere dieser Lösungen gibt es auch fertig verbunden als ein System:{" "}
              <Link href={BA_PFAD} className={textLink}>
                QonteX Business AI
              </Link>{" "}
              mit Website, Kalender, WhatsApp-Agent und Telefonassistent.
            </p>
          </div>
        </section>

        <Anwendungsfaelle
          seiten={faelle}
          tone="fog"
          text="Eine Aufgabe, eine Seite: jeweils mit Beispielablauf, Referenz und ehrlicher Einschätzung, wann sich die Lösung lohnt."
        />

        <Cta />
      </main>
      <Footer />
    </>
  );
}
