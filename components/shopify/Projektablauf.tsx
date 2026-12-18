import type { CSSProperties } from "react";
import { container } from "../ui";
import { PROJEKTABLAUF } from "@/lib/shopify";

/**
 * Sechs Schritte als Zeitstrahl: am Desktop waagerecht, am Handy senkrecht. Die Linie füllt sich
 * beim Scrollen (Lauf.tsx schreibt --lauf auf den Abschnitt), jeder Schritt wird hell, sobald
 * sie ihn erreicht. Ohne JavaScript oder mit „Bewegung reduzieren“ ist alles sofort hell.
 */
export default function Projektablauf() {
  return (
    <section data-dunkel data-lauf aria-labelledby="sf-ablauf-titel" className="sf-ablauf on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="sf-ablauf-titel" className="gross-titel max-w-[56rem]">
          Von der ersten Idee zum fertigen Onlineshop.
        </h2>
        <ol className="sf-strahl mt-14 lg:mt-20" style={{ "--n": PROJEKTABLAUF.length } as CSSProperties}>
          {PROJEKTABLAUF.map((s, i) => (
            <li key={s.titel} style={{ "--i": i } as CSSProperties}>
              <span className="wide tnum sf-strahl-nr">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.titel}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
