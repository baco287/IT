import type { Metadata } from "next";
import Rechner from "@/components/tools/Rechner";
import ToolRahmen from "@/components/tools/ToolRahmen";
import { ARBEITSWOCHEN } from "@/lib/rechner";
import { pageMeta } from "@/lib/seo";

const PFAD = "/tools/automatisierungsrechner/";
const BESCHREIBUNG =
  "Lohnt sich eine Automatisierung? Personen, Stunden und Kosten eintragen und den ganzen Rechenweg sehen. Ohne Anmeldung, alles bleibt in Ihrem Browser.";

export const metadata: Metadata = pageMeta({
  title: "Automatisierungsrechner: Lohnt es sich?",
  description: BESCHREIBUNG,
  path: PFAD,
});

export default function Page() {
  return (
    <ToolRahmen
      pfad={PFAD}
      name="Automatisierungsrechner"
      titel="Lohnt sich die Automatisierung?"
      intro="Nehmen Sie eine einzige Aufgabe, die sich ständig wiederholt, und überschreiben Sie die Beispielwerte mit Ihren Zahlen. Den Rechenweg sehen Sie daneben. Nichts davon verlässt Ihren Browser."
      beschreibung={BESCHREIBUNG}
      erklaerTitel="Was der Rechner weiß und was nicht"
      erklaerText="Das Ergebnis ist eine Schätzung aus Ihren eigenen Angaben. Es ist keine Zusage von uns."
      erklaerung={[
        { title: `Gerechnet wird mit ${ARBEITSWOCHEN} Wochen im Jahr`, text: "Urlaub und Feiertage sind grob abgezogen. Der Jahreswert wird gleichmäßig auf zwölf Monate verteilt." },
        { title: "Freie Zeit ist nicht automatisch Geld", text: "Vier gewonnene Stunden nützen nur, wenn jemand sie nutzt: für Kunden, für Aufträge oder für den pünktlichen Feierabend." },
        { title: "Was in der Rechnung fehlt", text: "Weniger Tippfehler, schnellere Antworten und weniger Ärger lassen sich schlecht in Zahlen fassen. Umgekehrt kostet die Einführung auch Zeit Ihrer Leute." },
        { title: "Der heikelste Wert ist der Anteil", text: "Niemand automatisiert eine Aufgabe vollständig. Rechnen Sie zuerst mit dem halben Anteil, den Sie für möglich halten. Geht es dann noch auf, ist das ein gutes Zeichen." },
      ]}
      fragen={[
        { q: "Werden meine Eingaben gespeichert?", a: "Nein. Gerechnet wird in Ihrem Browser. Erst wenn Sie das Ergebnis in die Anfrage übernehmen und abschicken, bekommen wir es zu sehen." },
        { q: "Woher weiß ich, was die Lösung kosten würde?", a: "Das steht erst im Angebot. Bis dahin hilft die Gegenprobe: Tragen Sie verschiedene Beträge ein und sehen Sie, bis wohin es sich für Sie noch trägt." },
        { q: "Welche Aufgabe soll ich zuerst durchrechnen?", a: "Die, über die im Team am meisten gestöhnt wird und die trotzdem immer gleich abläuft. Oft ist das das Übertragen von Anfragen oder das Schreiben von Rechnungen." },
      ]}
      weiter={["online-rechner-programmieren-lassen", "welche-prozesse-automatisieren", "prozessautomatisierung-kosten"]}
    >
      <Rechner />
    </ToolRahmen>
  );
}
