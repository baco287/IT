import { Fragment, type CSSProperties } from "react";
import { container } from "../ui";

/**
 * Für wen, womit verbunden, womit gebaut: drei große Sätze statt Listen. Die Wörter werden beim
 * Scrollen nacheinander hell (Lauf.tsx, data-lauf).
 */
const SAETZE = [
  "Für Handwerksbetriebe, Praxen, Agenturen, Händler, Gastronomie, Kfz-Betriebe, Immobilienunternehmen, Industrie und Start-ups.",
  "Verbunden mit WhatsApp, Telefon, E-Mail, Kalender, CRM, ERP, Buchhaltung und Ihrem Shop.",
  "Gebaut mit Next.js, n8n, Node.js, Python und PostgreSQL, in deutschen Rechenzentren.",
];

export default function FuerWen() {
  return (
    <section data-dunkel aria-labelledby="fuer-wen-heading" className="on-dark relative">
      <div className={`${container} py-24 lg:py-40`}>
        <h2 id="fuer-wen-heading" className="sr-only">
          Für wen wir arbeiten und womit
        </h2>
        <div data-licht className="licht grid gap-12 [--strahl:40%] lg:gap-20">
          {SAETZE.map((s) => {
            const woerter = s.split(" ");
            return (
              <p key={s} data-lauf className="satz" style={{ "--n": woerter.length } as CSSProperties}>
                {woerter.map((w, i) => (
                  <Fragment key={i}>
                    <span style={{ "--i": i } as CSSProperties}>{w}</span>{" "}
                  </Fragment>
                ))}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
