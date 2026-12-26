import Link from "next/link";
import { SplitSection, rowLink } from "./ui";
import { firstSentence } from "@/lib/offers";
import { seitenPfad, type Seite } from "@/lib/seiten";

/**
 * Abschnitt „Anwendungsfälle“: die Landingpages (inhalte/seiten/, Art „landingpage“), die eine
 * Leistung an einem bestimmten Fall zeigen, jeweils mit Beispielablauf und Referenz. Steht auf den
 * Leistungsseiten, in der Übersicht der Lösungen und in den Bereichen des Ratgebers, damit jede
 * Landingpage von mehreren Stellen aus erreichbar ist. Ohne Einträge erscheint nichts.
 * Aufbau und Regeln: docs/LANDINGPAGES.md
 */
export default function Anwendungsfaelle({
  seiten,
  text,
  tone = "white",
}: {
  seiten: Seite[];
  text: string;
  tone?: "white" | "fog";
}) {
  if (!seiten.length) return null;
  return (
    <SplitSection id="anwendungsfaelle" headingId="anwendungsfaelle-heading" tone={tone} title="Anwendungsfälle" text={text}>
      <ul className="border-t border-ink/80">
        {seiten.map((s) => (
          <li key={s.slug} className="relative border-b border-rule py-6">
            <h3 className="text-[1.35rem] leading-snug">
              <Link href={seitenPfad(s).replace(/\/$/, "")} className={`group/link ${rowLink}`}>
                <span className="inline-block decoration-signal-ink decoration-2 underline-offset-4 transition-transform duration-300 group-hover/link:translate-x-1.5 group-hover/link:underline motion-reduce:transition-none">
                  {s.kurz}
                </span>
              </Link>
            </h3>
            <p className="mt-1.5 max-w-[38rem] text-[16.5px] leading-relaxed text-muted">{firstSentence(s.einleitung)}</p>
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
