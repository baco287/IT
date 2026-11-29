import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import Farbberatung from "@/components/live-demo/Farbberatung";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: KI-Farbberatung per Foto",
  description: "Farbberatung zum Ausprobieren: Foto hochladen, die KI erkennt Helligkeit, Unterton und Farbtyp und empfiehlt die passenden Extensions. Mit Beispieldaten.",
  path: "/live-demo/farbberatung/",
  noindex: true,
});

export default function FarbberatungDemoPage() {
  return (
    <Shell bereich="farbberatung" titel="Farbberatung im Shop" untertitel="So sieht die Kundin die Farbberatung auf der Shop-Seite">
      <Farbberatung />
    </Shell>
  );
}
