import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import PackStatistik from "@/components/live-demo/PackStatistik";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: Pack-Statistik",
  description: "Pakete pro Tag und Person, Pack-Zeit, abgefangene Fehler und Archiv mit Beweisfotos. Mit Beispieldaten.",
  path: "/live-demo/packplatz/statistik/",
  noindex: true,
});

export default function PackStatistikDemoPage() {
  return (
    <Shell bereich="packplatz" titel="Pack-Statistik" untertitel="Wie viel gepackt wird, wie schnell und welche Fehler der Scanner abfängt">
      <PackStatistik />
    </Shell>
  );
}
