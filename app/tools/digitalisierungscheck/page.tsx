import type { Metadata } from "next";
import Check from "@/components/tools/Check";
import ToolRahmen from "@/components/tools/ToolRahmen";
import { pageMeta } from "@/lib/seo";

const PFAD = "/tools/digitalisierungscheck/";
const BESCHREIBUNG =
  "Zwölf Aussagen zu Sicherheit, Anfragen, Abläufen und Website. Danach wissen Sie, womit Ihr Betrieb anfangen sollte. Ohne Anmeldung und ohne E-Mail-Adresse.";

export const metadata: Metadata = pageMeta({
  title: "Digitalisierungscheck für kleine Betriebe",
  description: BESCHREIBUNG,
  path: PFAD,
});

export default function Page() {
  return (
    <ToolRahmen
      pfad={PFAD}
      name="Digitalisierungscheck"
      titel="Womit sollte Ihr Betrieb anfangen?"
      intro="Zwölf Aussagen, jede mit Ja, Teilweise oder Nein. Am Ende steht kein Zeugnis, sondern die eine Baustelle, die zuerst dran ist."
      beschreibung={BESCHREIBUNG}
      erklaerTitel="So entsteht das Ergebnis"
      erklaerText="Kein Vergleich mit anderen Betrieben, nur Ihre eigenen Antworten."
      erklaerung={[
        { title: "Zwei Punkte, ein Punkt, kein Punkt", text: "Ja zählt zwei Punkte, Teilweise einen. Je Bereich sind sechs möglich. Der Bereich mit den wenigsten Punkten wird vorgeschlagen." },
        { title: "Bei Gleichstand gewinnt die Sicherheit", text: "Haben mehrere Bereiche gleich wenig Punkte, kommt zuerst die Technik, dann die Anfragen, dann die Abläufe und zuletzt die Website." },
        { title: "Was der Check nicht kann", text: "Er kennt Ihre Branche, Ihre Programme und Ihre Pläne nicht. Er zeigt eine Richtung und ersetzt kein Gespräch." },
      ]}
      fragen={[
        { q: "Muss ich meine E-Mail-Adresse angeben?", a: "Nein. Das Ergebnis steht sofort auf der Seite. Ihre Antworten bleiben in Ihrem Browser und sind nach dem Neuladen weg." },
        { q: "Für welche Betriebe ist der Check gedacht?", a: "Für kleine und mittlere Betriebe, in denen dieselben Menschen Kunden, Büro und Technik im Blick behalten müssen. Für Konzerne ist er zu grob." },
        { q: "Wir haben fast überall Nein. Ist das schlimm?", a: "Nein, das ist häufig der Grund, einen solchen Check zu machen. Wichtig ist nur, nicht alles gleichzeitig anzufangen. Nehmen Sie den vorgeschlagenen Bereich und darin eine einzige Sache." },
      ]}
      weiter={["excel-durch-eigene-software-ersetzen", "online-rechner-programmieren-lassen", "standardsoftware-oder-eigene-software"]}
    >
      <Check />
    </ToolRahmen>
  );
}
