import { Fragment, type CSSProperties } from "react";
import { container } from "../ui";
import { ZIELGRUPPEN } from "@/lib/shopify";

/**
 * Für wen: zwei große Sätze statt einer Kartenreihe, die Wörter werden beim Scrollen hell
 * (Lauf.tsx, wie „Für wen“ auf der Startseite). Bewusst ohne Bremen: Die Seite gilt für ganz
 * Deutschland und Österreich.
 */
const liste = (w: string[]) => `${w.slice(0, -1).join(", ")} und ${w[w.length - 1]}`;

const SAETZE = [
  `Für ${liste(ZIELGRUPPEN.map((z, i) => (i === 0 ? z : z.replace(/^(Mittelständische|Bestehende) /, (m) => m.toLowerCase()))))}.`,
  "Branchenübergreifend, in ganz Deutschland und Österreich.",
];

export default function Zielgruppen() {
  return (
    <section data-dunkel aria-labelledby="sf-ziel-titel" className="on-dark relative">
      <div className={`${container} py-24 lg:py-40`}>
        <h2 id="sf-ziel-titel" className="sr-only">
          Für wen wir Shopify-Shops bauen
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
