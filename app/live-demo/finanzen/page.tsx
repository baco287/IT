import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import FinanzUebersicht from "@/components/live-demo/FinanzUebersicht";
import { finanzStart } from "@/lib/live-demo/nordlicht";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: Finanzübersicht",
  description: "Finanzübersicht eines Unternehmens-Cockpits zum Ausprobieren: Konten, Umsatz, Umsatzsteuer, Steuertermine und Gesundheits-Check. Mit Beispieldaten.",
  path: "/live-demo/finanzen/",
  noindex: true,
});

export default function FinanzenDemoPage() {
  return (
    <Shell bereich="finanzen" titel="Finanzen" untertitel="Die wichtigsten Zahlen auf einen Blick">
      <FinanzUebersicht d={finanzStart()} />
    </Shell>
  );
}
