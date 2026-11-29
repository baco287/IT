import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import Packplatz from "@/components/live-demo/Packplatz";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: Packplatz mit Scanner",
  description: "Packplatz zum Ausprobieren: Lieferschein scannen, jeden Artikel scannen, falsche Ware wird sofort erkannt, Beweisfoto, Versand an Shopify melden. Mit Beispieldaten.",
  path: "/live-demo/packplatz/",
  noindex: true,
});

export default function PackplatzDemoPage() {
  return (
    <Shell bereich="packplatz" titel="Packplatz" untertitel="Jeder Artikel wird gescannt, bevor das Paket zugeht" breit>
      <Packplatz />
    </Shell>
  );
}
