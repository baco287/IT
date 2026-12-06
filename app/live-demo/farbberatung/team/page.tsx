import type { Metadata } from "next";
import Shell from "@/components/live-demo/Shell";
import FarbTeam from "@/components/live-demo/FarbTeam";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Live-Demo: KI-Farbberatung – Farbtafel und Lernen",
  description: "Team-Ansicht der KI-Farbberatung: Nutzung, Käufe, Korrekturen als Lernbeispiele, Farbtafel und Abgleich mit dem Shop. Mit Beispieldaten.",
  path: "/live-demo/farbberatung/team/",
  noindex: true,
});

export default function FarbTeamDemoPage() {
  return (
    <Shell bereich="farbberatung" titel="Farbtafel und Lernen" untertitel="Was die Farbberatung bringt, was sie kostet und wie das Team sie besser macht">
      <FarbTeam />
    </Shell>
  );
}
