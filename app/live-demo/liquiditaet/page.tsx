import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import Liquiditaet from "@/components/live-demo/Liquiditaet";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: Liquiditätsvorschau",
  description: "Liquiditätsvorschau zum Ausprobieren: Kontostand der nächsten Monate mit allen Zahlungen, Steuerterminen und Was-wäre-wenn. Mit Beispieldaten.",
  path: "/live-demo/liquiditaet/",
  noindex: true,
});

export default function LiquiditaetDemoPage() {
  return (
    <Shell bereich="finanzen" titel="Liquidität" untertitel="Wie viel Geld ist wann auf dem Konto — mit allen Zahlungen, Steuern und Lieferungen">
      <Liquiditaet />
    </Shell>
  );
}
