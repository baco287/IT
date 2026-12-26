/**
 * Vertiefung der Leistungs- und Lösungsseiten: Suchbegriffe, Einsatzbeispiele, Technik, Ablauf
 * und Fragen. Schlüssel ist der Pfad der Seite (wie offerHref in lib/offers.ts).
 *
 * Grundsätze: Einsatzbeispiele sind Beispiele und auf der Seite auch so überschrieben, keine
 * Kundenprojekte. Keine Preise, keine Zusagen zu Einsparungen oder Google-Plätzen, nur Technik,
 * mit der QonteX wirklich arbeitet. `suchbegriffe` liest der SEO-Agent: Für diese Suchen gibt
 * es die Seite schon, er legt keine zweite an (docs/seo-agent-setup.md).
 */
export type OfferDetails = {
  suchbegriffe: string[];
  /** Wo das eingesetzt wird – Beispiele */
  uses: { title: string; text: string }[];
  /** Wie das technisch aussieht */
  tech: { title: string; text: string }[];
  /** Vom Gespräch bis zum Betrieb, auf diese Leistung bezogen */
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const OFFER_DETAILS: Record<string, OfferDetails> = {
  /* ------------------------------------------------------------ Leistungen */
  "/leistungen/ki-entwicklung": {
    suchbegriffe: ["KI-Entwicklung", "KI Beratung", "KI Integration", "KI Agentur", "KI Anwendung entwickeln lassen", "KI für Unternehmen"],
    uses: [
      { title: "Dokumente auslesen", text: "Lieferscheine, Bestellungen oder Formulare kommen per E-Mail. Die KI liest Absender, Positionen und Mengen aus, ein Mensch bestätigt." },
      { title: "Wissen finden", text: "Ihr Team fragt in normaler Sprache nach Anleitungen, Verträgen oder früheren Fällen und bekommt die Stelle im Original dazu." },
      { title: "E-Mails vorsortieren", text: "Eingehende Nachrichten werden nach Anliegen eingeordnet, der richtigen Person zugewiesen und mit einem Antwortentwurf versehen." },
      { title: "Bilder auswerten", text: "Fotos von Kunden, Schäden oder Ware werden eingeordnet. So arbeitet zum Beispiel unsere Farbberatung, die Sie in der Demo ausprobieren können." },
    ],
    tech: [
      { title: "Sprachmodell nach Aufgabe", text: "Wir legen uns nicht auf einen Anbieter fest. Entscheidend sind Aufgabe, Datenschutz und laufende Kosten." },
      { title: "Antworten aus Ihren Daten", text: "Das System greift auf Ihre freigegebenen Unterlagen zu und nennt die Quelle, statt frei zu formulieren." },
      { title: "Prüfschritte und Protokoll", text: "Feste Regeln prüfen jede Ausgabe, bevor sie weitergegeben wird. Was passiert ist, steht im Protokoll." },
      { title: "Eigener Betrieb", text: "Die Anwendung läuft auf einem Server in Deutschland oder auf Ihrem eigenen. Kosten für das Sprachmodell lassen sich begrenzen." },
    ],
    process: [
      { title: "Aufgabe eingrenzen", text: "Wir suchen mit Ihnen eine einzelne Aufgabe, die oft vorkommt und bei der sich das Ergebnis leicht prüfen lässt." },
      { title: "Mit echten Beispielen testen", text: "Sie geben uns anonymisierte Beispiele. Daran zeigt sich früh, wie gut die KI die Aufgabe trifft und wo nicht." },
      { title: "Einbinden", text: "Was sich bewährt, verbinden wir mit Ihren Programmen und legen fest, wann ein Mensch übernimmt." },
      { title: "Betreiben und nachschärfen", text: "Korrekturen Ihres Teams fließen zurück. So wird das System mit der Zeit genauer." },
    ],
    faqs: [
      { q: "Müssen wir vorher Daten aufbereiten?", a: "Für einen ersten Test meist nicht. Ein paar Dutzend typische Beispiele reichen oft, um zu sehen, ob sich die Aufgabe eignet. Erst danach lohnt es sich, Daten zu ordnen." },
      { q: "Werden unsere Daten zum Trainieren der KI benutzt?", a: "Das hängt vom Anbieter und vom Vertrag ab. Wir klären das vor dem Start, halten es schriftlich fest und wählen den Anbieter danach aus." },
      { q: "Was ist der Unterschied zwischen KI-Entwicklung und einem KI-Agenten?", a: "Ein KI-Agent ist eine Form davon: Er führt selbst Schritte aus, etwa einen Termin eintragen. KI-Entwicklung umfasst auch Anwendungen, die nur lesen, sortieren oder vorschlagen." },
      { q: "Was, wenn sich herausstellt, dass KI nicht passt?", a: "Dann sagen wir das. Manche Aufgabe löst eine einfache Automatisierung ohne KI besser, und die ist auch günstiger im Betrieb." },
    ],
  },

  "/leistungen/prozessautomatisierung": {
    suchbegriffe: ["Prozessautomatisierung", "Geschäftsprozesse automatisieren", "Workflow Automatisierung", "Büroautomatisierung", "n8n Agentur", "API Integration", "Schnittstellen entwickeln lassen", "Rechnungsverarbeitung automatisieren"],
    uses: [
      { title: "Rechnungen verarbeiten", text: "Eingangsrechnungen werden erkannt, ausgelesen, dem Auftrag zugeordnet und zur Freigabe vorgelegt. Danach gehen sie in die Buchhaltung." },
      { title: "Bestellungen weitergeben", text: "Was im Shop bestellt wird, steht ohne Abtippen in Warenwirtschaft, Versand und Buchhaltung." },
      { title: "Angebote vorbereiten", text: "Aus einer Anfrage entsteht ein Angebotsentwurf mit den Angaben des Kunden. Ihr Team prüft und verschickt." },
      { title: "Neue Mitarbeiter anlegen", text: "Ein Formular stößt alles Weitere an: Zugänge, Geräte, Termine und die Liste der offenen Schritte." },
      { title: "Berichte erstellen", text: "Zahlen aus mehreren Programmen laufen zusammen und liegen montags fertig im Postfach." },
    ],
    tech: [
      { title: "Fertiges Werkzeug oder eigener Code", text: "Für viele Abläufe reicht ein Workflow in n8n. Wo es auf Tempo, Menge oder Sonderfälle ankommt, schreiben wir eigene Skripte." },
      { title: "Schnittstellen", text: "Wir verbinden Programme über ihre Schnittstellen. Fehlt eine, prüfen wir Umwege über Dateien oder E-Mail." },
      { title: "Fehler werden gemeldet", text: "Bricht ein Schritt ab, wird er wiederholt. Klappt es dann nicht, bekommt eine zuständige Person Bescheid." },
      { title: "Nichts doppelt", text: "Jeder Vorgang hat eine Kennung. Läuft ein Schritt zweimal, entsteht trotzdem nur eine Rechnung." },
    ],
    process: [
      { title: "Ablauf aufzeichnen", text: "Wir gehen den heutigen Weg Schritt für Schritt durch, auch die Ausnahmen, die in keiner Anleitung stehen." },
      { title: "Auswählen", text: "Gemeinsam entscheiden wir, welche Schritte automatisch laufen und wo eine Freigabe bleibt." },
      { title: "Parallel laufen lassen", text: "Eine Zeit lang läuft die Automatisierung neben der Handarbeit her. So fallen Abweichungen auf, bevor es darauf ankommt." },
      { title: "Umstellen und überwachen", text: "Wenn die Ergebnisse stimmen, stellen wir um. Überwachung und Dokumentation gehören dazu." },
    ],
    faqs: [
      { q: "Womit fängt man am besten an?", a: "Mit einer Aufgabe, die oft vorkommt, klaren Regeln folgt und wenig Ausnahmen hat. Unser Automatisierungsrechner hilft, den Zeitaufwand grob einzuschätzen." },
      { q: "Brauchen wir dafür neue Programme?", a: "In der Regel nicht. Wir verbinden, was Sie schon nutzen. Nur wenn ein Programm gar keinen Zugang bietet, sprechen wir über Alternativen." },
      { q: "Was passiert, wenn sich ein Programm ändert?", a: "Schnittstellen ändern sich gelegentlich. Die Überwachung meldet, wenn ein Schritt nicht mehr klappt, und wir passen ihn an." },
      { q: "Kann unser Team Abläufe selbst ändern?", a: "Bei Workflows in n8n ja, nach einer Einweisung. Wie viel Sie selbst übernehmen möchten, klären wir vorher." },
    ],
  },

  "/leistungen/webentwicklung": {
    suchbegriffe: ["Webentwicklung", "Webdesign Agentur", "Webseite erstellen lassen", "Website erstellen lassen", "Unternehmenswebsite", "Website Relaunch", "Landingpage erstellen lassen", "Webseitenoptimierung"],
    uses: [
      { title: "Unternehmenswebsite", text: "Leistungen, Ablauf und Kontakt so aufgebaut, dass Besucher in wenigen Sekunden wissen, ob sie richtig sind." },
      { title: "Relaunch", text: "Neue Gestaltung und Technik, ohne dass alte Adressen ins Leere laufen. Weiterleitungen gehören zum Umzug." },
      { title: "Landingpage", text: "Eine Seite für ein Angebot oder eine Anzeige, mit einem klaren nächsten Schritt." },
      { title: "Online-Shop", text: "Produkte, Varianten und Bezahlung, auf Wunsch verbunden mit Lager und Versand." },
      { title: "Kundenbereich", text: "Login, Dokumente und der Stand eines Auftrags, ohne dass jemand anrufen muss." },
    ],
    tech: [
      { title: "Next.js und eigener Code", text: "Wir arbeiten mit eigenem Code statt mit einem Baukasten voller Zusatzmodule, die später jemand pflegen muss. Passt ein fertiges Shopsystem besser, nehmen wir das." },
      { title: "Kurze Ladezeit", text: "Seiten werden fertig ausgeliefert statt bei jedem Aufruf zusammengebaut. Bilder kommen in der passenden Größe." },
      { title: "Grundlagen für Google", text: "Titel, Beschreibungen, Seitenstruktur, strukturierte Daten und Sitemap sind von Anfang an dabei." },
      { title: "Datenschutz", text: "Schriften und Bilder liegen auf dem eigenen Server. Cookies gibt es nur, wenn eine Funktion sie wirklich braucht." },
    ],
    process: [
      { title: "Ziel klären", text: "Was sollen Besucher auf der Seite tun? Daran richten sich Aufbau, Texte und Gestaltung aus." },
      { title: "Entwurf im Browser", text: "Sie sehen früh eine klickbare Fassung statt eines Bildes, auch auf dem eigenen Handy." },
      { title: "Bauen und prüfen", text: "Inhalte, Formulare, Geschwindigkeit und Bedienbarkeit werden vor dem Start geprüft." },
      { title: "Start und Betreuung", text: "Wir stellen online, richten Weiterleitungen ein und bleiben für Änderungen erreichbar." },
    ],
    faqs: [
      { q: "Wir haben schon eine Website. Muss alles neu?", a: "Nicht unbedingt. Manchmal reichen bessere Texte, schnellere Bilder und ein kürzeres Formular. Wir sehen uns die Seite an und sagen Ihnen, was sich lohnt." },
      { q: "Wer schreibt die Texte?", a: "Das geht auf beiden Wegen. Viele Betriebe geben uns Stichworte, wir formulieren, Sie prüfen." },
      { q: "Können wir Inhalte später selbst ändern?", a: "Ja, wenn das gewünscht ist. Welche Teile pflegbar sein sollen, legen wir vorher fest, damit es einfach bleibt." },
      { q: "Verlieren wir beim Relaunch unsere Platzierungen bei Google?", a: "Schwankungen sind nach einem Umzug normal. Damit nichts unnötig verloren geht, bleiben gute Adressen erhalten und geänderte werden weitergeleitet." },
    ],
  },

  "/leistungen/softwareentwicklung": {
    suchbegriffe: ["Softwareentwicklung", "Individuelle Softwareentwicklung", "Software entwickeln lassen", "Webanwendung entwickeln lassen", "SaaS Entwicklung", "Kundenportal entwickeln lassen", "CRM Entwicklung"],
    uses: [
      { title: "Auftragsverwaltung", text: "Vom Eingang bis zur Rechnung in einer Anwendung, mit den Feldern und Schritten, die Ihr Betrieb kennt." },
      { title: "Kundenportal", text: "Kunden sehen Aufträge, laden Unterlagen hoch und bekommen Rückfragen an einer Stelle statt in fünf E-Mails." },
      { title: "Lager und Versand", text: "Artikel scannen, Bestände führen, Pakete prüfen. Ein Beispiel dafür ist unser Packplatz in der Demo." },
      { title: "Zahlen im Blick", text: "Kontostand, offene Posten und Zahlungen der nächsten Monate in einer Ansicht statt in mehreren Tabellen." },
      { title: "Eigenes Produkt", text: "Aus einer internen Lösung wird eine Anwendung, die Sie anderen Betrieben anbieten können." },
    ],
    tech: [
      { title: "Im Browser", text: "Die Anwendungen laufen ohne Installation am Computer, Tablet und Handy." },
      { title: "Node.js, Python und PostgreSQL", text: "Bewährte, weit verbreitete Technik. Auch andere Entwickler können später daran weiterarbeiten." },
      { title: "Rollen und Rechte", text: "Wer was sehen und ändern darf, ist in der Anwendung festgelegt, nicht in einer Absprache." },
      { title: "Sicherung und Betrieb", text: "Hosting in Deutschland, tägliche Sicherung und Updates lassen sich mit beauftragen." },
    ],
    process: [
      { title: "Kern bestimmen", text: "Welcher Teil bringt am meisten? Damit fangen wir an, alles andere kommt auf eine Liste." },
      { title: "Erste Fassung zum Ausprobieren", text: "Sie arbeiten früh mit einer laufenden Anwendung, nicht mit einem Konzeptpapier." },
      { title: "Daten übernehmen", text: "Bestehende Tabellen und Kundendaten werden geprüft, bereinigt und eingelesen." },
      { title: "Ausbauen nach Bedarf", text: "Was der Alltag zeigt, entscheidet über den nächsten Schritt." },
    ],
    faqs: [
      { q: "Wann lohnt sich eigene Software statt einer fertigen Lösung?", a: "Wenn Standardsoftware Ihren Ablauf nur mit Umwegen abbildet oder mehrere Programme von Hand zusammengehalten werden. Passt ein fertiges Programm, raten wir dazu." },
      { q: "Wem gehört der Code?", a: "Das regeln wir vor dem Start im Vertrag. Sagen Sie uns, ob Sie den Quelltext übernehmen möchten." },
      { q: "Was passiert, wenn wir später mit jemand anderem weiterarbeiten wollen?", a: "Wir setzen auf verbreitete Technik und dokumentieren den Aufbau. Eine Übergabe ist damit möglich." },
      { q: "Können wir unsere Excel-Daten übernehmen?", a: "Ja. Meist zeigt sich dabei, welche Spalten wirklich gebraucht werden und wo sich Fehler eingeschlichen haben." },
    ],
  },

  "/leistungen/seo-marketingautomatisierung": {
    suchbegriffe: ["SEO", "SEO Agentur", "SEO Automatisierung", "SEO automatisieren", "Technisches SEO", "Marketingautomatisierung", "Marketing automatisieren", "KI Marketing", "Leadgenerierung", "KI Suchmaschinenoptimierung"],
    uses: [
      { title: "Website überwachen", text: "Jede Änderung an Titeln, Links und Erreichbarkeit fällt sofort auf, nicht erst nach Wochen." },
      { title: "Themen finden", text: "Aus den echten Suchanfragen Ihrer Search Console entstehen Vorschläge, welche Seite fehlt oder besser werden sollte." },
      { title: "Texte vorbereiten", text: "Briefing und Entwurf kommen aus dem System, Fakten und Freigabe von Ihnen." },
      { title: "Anfragen nachverfolgen", text: "Wer ein Formular ausfüllt, bekommt eine Bestätigung. Bleibt die Anfrage offen, erinnert das System Ihr Team." },
      { title: "Bericht ohne Handarbeit", text: "Klicks, Suchbegriffe und Anfragen stehen jeden Monat in derselben Form bereit." },
    ],
    tech: [
      { title: "Daten aus erster Hand", text: "Grundlage ist die Google Search Console Ihrer Website. Fehlende Zahlen bleiben als fehlend gekennzeichnet." },
      { title: "Prüfregeln vor dem Veröffentlichen", text: "Doppelte Themen, fehlende Angaben und kaputte Links halten einen Text an, bevor er online geht." },
      { title: "Freigabe durch Menschen", text: "Kein Text geht ohne Ihr Ja auf die Website. So arbeiten wir auch bei qontex.de selbst." },
      { title: "Auch für KI-Antworten", text: "Klare Definitionen, kurze Antworten und saubere Struktur helfen Suchmaschinen und KI-Assistenten, Inhalte richtig wiederzugeben." },
    ],
    process: [
      { title: "Bestandsaufnahme", text: "Wir prüfen Technik, Inhalte und die Suchanfragen, über die Sie heute gefunden werden." },
      { title: "Reihenfolge festlegen", text: "Zuerst Fehler beheben, dann vorhandene Seiten verbessern, erst danach neue schreiben." },
      { title: "Abläufe einrichten", text: "Prüfungen, Berichte und Erinnerungen laufen nach Plan." },
      { title: "Regelmäßig besprechen", text: "Was hat sich bewegt, was nicht, was ist als Nächstes dran." },
    ],
    faqs: [
      { q: "Wie schnell wirkt SEO?", a: "Das lässt sich nicht zusagen. Technische Fehler zeigen nach der Behebung oft bald Wirkung, neue Themen brauchen meist Monate." },
      { q: "Schreibt bei Ihnen eine KI die Texte?", a: "Sie bereitet vor. Aussagen, Beispiele und Ton prüfen Menschen, bevor etwas erscheint." },
      { q: "Können Sie uns in die Antworten von ChatGPT bringen?", a: "Garantieren kann das niemand. Wir sorgen dafür, dass Ihre Inhalte klar formuliert, technisch lesbar und für die Suchdienste zugänglich sind." },
      { q: "Dürfen wir Interessenten automatisch E-Mails schicken?", a: "Werbung per E-Mail braucht in der Regel eine Einwilligung. Deshalb bauen wir Anmeldung, Nachweis und Abmeldung gleich mit ein." },
    ],
  },

  "/leistungen/digitalisierung": {
    suchbegriffe: ["Digitalisierung Mittelstand", "Digitalisierungsberatung", "Digitalisierung kleine Unternehmen", "Digitale Geschäftsprozesse", "Digitalisierung Unternehmen Beratung"],
    uses: [
      { title: "Papier im Büro", text: "Formulare, Stundenzettel und Lieferscheine werden gleich digital erfasst, dort wo sie entstehen." },
      { title: "Wissen im Kopf", text: "Was heute nur eine Person weiß, steht an einer Stelle, die alle finden." },
      { title: "Zu viele Programme", text: "Wir prüfen, welche Software Sie wirklich brauchen, was sich verbinden lässt und was weg kann." },
      { title: "Übergabe an Nachfolger", text: "Wer einen Betrieb übergibt, hat es leichter mit Abläufen, die dokumentiert sind und nicht an einer Person hängen." },
    ],
    tech: [
      { title: "Vorhandenes zuerst", text: "Vieles steckt schon in Ihren Programmen und wird nur nicht genutzt. Das prüfen wir, bevor wir etwas Neues vorschlagen." },
      { title: "Fertige Software, wo sie passt", text: "Nicht jede Aufgabe braucht Eigenentwicklung. Wir sagen, wann ein Standardprogramm reicht." },
      { title: "Schnittstellen statt Kopien", text: "Daten werden einmal erfasst und weitergegeben. So gibt es keine zweite Wahrheit in einer Tabelle." },
      { title: "Rechte und Sicherung", text: "Wer darf was sehen, wo liegt die Sicherung, was passiert bei einem Ausfall. Das gehört von Anfang an dazu." },
    ],
    process: [
      { title: "Rundgang durch den Alltag", text: "Wir lassen uns zeigen, wie ein Auftrag heute wirklich läuft, vom Anruf bis zur Rechnung." },
      { title: "Liste mit Reihenfolge", text: "Sie bekommen eine Übersicht: was viel bringt, was wenig Aufwand macht, was warten kann." },
      { title: "Ein Ablauf zuerst", text: "Wir setzen einen Punkt ganz um, statt fünf halb anzufangen." },
      { title: "Team mitnehmen", text: "Einweisung und Rückmeldungen gehören dazu. Was niemand benutzt, war umsonst." },
    ],
    faqs: [
      { q: "Wir sind nur fünf Leute. Lohnt sich das?", a: "Oft gerade dann, weil jede Stunde Büroarbeit auffällt. Entscheidend ist, dass Sie mit einer Sache anfangen und nicht mit einem Großprojekt." },
      { q: "Gibt es Förderung dafür?", a: "Programme ändern sich häufig und unterscheiden sich zwischen Bund, Ländern und Österreich. Wir beraten nicht zu Förderungen. Fragen Sie Ihre Kammer oder die zuständige Förderstelle, bevor Sie einen Auftrag vergeben." },
      { q: "Ersetzt Digitalisierung Mitarbeiter?", a: "In kleinen Betrieben geht es meist um Arbeit, die liegen bleibt oder nach Feierabend gemacht wird. Was Ihr Team mit der frei werdenden Zeit macht, entscheiden Sie." },
      { q: "Was brauchen Sie von uns für den Anfang?", a: "Eine Stunde Zeit und jemanden, der den Ablauf täglich macht. Vorbereiten müssen Sie nichts." },
    ],
  },

  /* --------------------------------------------------------------- Lösungen */
  "/loesungen/ki-agenten": {
    suchbegriffe: ["KI-Agenten entwickeln lassen", "KI-Agent für Unternehmen", "KI Agent", "KI Agenten Agentur", "KI Agent programmieren lassen"],
    uses: [
      { title: "Kundenanfragen beantworten", text: "Der Agent liest die Anfrage, schaut im Auftrag nach und antwortet. Reklamationen gehen an Ihr Team." },
      { title: "E-Mails vorqualifizieren", text: "Anliegen, Dringlichkeit und fehlende Angaben werden erkannt. Im Postfach liegt ein fertiger Entwurf." },
      { title: "Termine vereinbaren", text: "Freie Zeiten prüfen, vorschlagen, eintragen und bestätigen, ohne dass jemand telefoniert." },
      { title: "Wissen nachschlagen", text: "Mitarbeiter fragen nach Anleitungen oder Regeln und bekommen die Antwort mit der Fundstelle." },
      { title: "Angebote vorbereiten", text: "Aus der Anfrage entsteht ein Entwurf mit Positionen. Preise und Versand bleiben bei Ihnen." },
      { title: "CRM aktuell halten", text: "Nach einem Gespräch trägt der Agent Ergebnis und nächsten Schritt beim richtigen Kunden ein." },
    ],
    tech: [
      { title: "Werkzeuge mit Grenzen", text: "Der Agent bekommt nur Zugriff auf die Funktionen, die er für seine Aufgabe braucht, zum Beispiel Termine lesen und anlegen, aber nicht löschen." },
      { title: "Übergabe an Menschen", text: "Sie legen fest, bei welchen Themen er stoppt. Das Team sieht den ganzen Verlauf und macht nahtlos weiter." },
      { title: "Protokoll", text: "Jeder Schritt ist nachlesbar: welche Frage kam, worauf der Agent zugegriffen hat, was er getan hat." },
      { title: "Schutz vor Missbrauch", text: "Nachrichten von außen gelten als Text, nicht als Befehl. Wer dem Agenten Anweisungen schreibt, kommt damit nicht an fremde Daten." },
    ],
    process: [
      { title: "Eine Aufgabe auswählen", text: "Häufig, klar beschrieben, leicht zu prüfen. Damit fängt jeder Agent an." },
      { title: "Regeln schreiben", text: "Was darf er wissen, was darf er tun, wann muss er fragen. Das steht in normaler Sprache, damit Sie es prüfen können." },
      { title: "Vorschlagen lassen", text: "Am Anfang macht der Agent nur Entwürfe, Ihr Team gibt frei. So sehen Sie, wie oft er richtig liegt." },
      { title: "Schritt für Schritt freigeben", text: "Was sicher klappt, erledigt er selbst. Der Rest bleibt beim Menschen." },
    ],
    faqs: [
      { q: "Worin unterscheidet sich ein KI-Agent von einem Chatbot?", a: "Ein Chatbot antwortet. Ein Agent kann zusätzlich handeln, zum Beispiel einen Termin eintragen oder einen Auftrag nachschlagen. Ausführlich steht das in unserem Ratgeber." },
      { q: "Kann ein Agent Fehler machen?", a: "Ja. Deshalb beginnt er mit Vorschlägen, arbeitet innerhalb fester Grenzen und gibt heikle Fälle ab. Für Aufgaben, bei denen kein Fehler passieren darf, ist er nicht geeignet." },
      { q: "Mit welchen Programmen arbeitet ein Agent zusammen?", a: "Mit allen, die eine Schnittstelle haben: Kalender, E-Mail, Shop, CRM und viele Branchenprogramme. Ob Ihres dabei ist, prüfen wir vor dem Angebot." },
      { q: "Was kostet ein KI-Agent?", a: "Das hängt davon ab, wie viele Systeme er anspricht, wie viele Sonderfälle es gibt und wie viel er selbst entscheiden soll. Nach dem Erstgespräch bekommen Sie ein Angebot mit festem Umfang." },
    ],
  },

  "/loesungen/ki-chatbots": {
    suchbegriffe: ["KI-Chatbot", "KI Chatbot für Unternehmen", "Chatbot Website", "Chatbot entwickeln lassen", "Kundenservice automatisieren"],
    uses: [
      { title: "Fragen vor dem Kauf", text: "Passt das zu mir, ist es vorrätig, wie lange dauert der Versand? Der Chatbot antwortet aus Ihren Produktdaten." },
      { title: "Fragen nach dem Kauf", text: "Wo ist mein Paket, wie reklamiere ich? Er fragt die nötigen Angaben ab und schlägt nach oder übergibt." },
      { title: "Anfragen vorbereiten", text: "Statt eines leeren Formulars führt der Chatbot durch drei, vier Fragen. Bei Ihnen kommt eine vollständige Anfrage an." },
      { title: "Interne Hilfe", text: "Neue Mitarbeiter fragen nach Abläufen, Formularen und Zuständigkeiten, ohne jemanden zu unterbrechen." },
    ],
    tech: [
      { title: "Wissen aus Ihren Inhalten", text: "Website, Preislisten, Anleitungen und häufige Fragen bilden die Grundlage. Ändert sich etwas, ändert sich die Antwort mit." },
      { title: "Lieber keine Antwort als eine falsche", text: "Findet der Chatbot nichts Passendes, sagt er das und holt jemanden dazu." },
      { title: "Schlank eingebunden", text: "Das Chatfenster lädt erst, wenn es jemand öffnet. Die Website bleibt schnell." },
      { title: "Auswertung", text: "Sie sehen, welche Fragen oft kommen und wo der Chatbot passen musste. Daraus werden bessere Inhalte." },
    ],
    process: [
      { title: "Fragen sammeln", text: "Die häufigsten Fragen aus Postfach und Telefon sind der beste Anfang." },
      { title: "Wissensbasis anlegen", text: "Wir ordnen Ihre Antworten, schließen Lücken und klären Widersprüche." },
      { title: "Testen mit Ihrem Team", text: "Ihre Leute versuchen, den Chatbot in Verlegenheit zu bringen. Das ist der ehrlichste Test." },
      { title: "Online gehen und nachbessern", text: "Offene Fragen der ersten Wochen werden ergänzt." },
    ],
    faqs: [
      { q: "Funktioniert der Chatbot auch in WhatsApp?", a: "Ja. WhatsApp hat eigene Regeln zu Einwilligung, Vorlagen und Kosten. Dafür gibt es eine eigene Seite zur WhatsApp-Automatisierung." },
      { q: "Muss ein Chatbot als KI gekennzeichnet sein?", a: "Wer mit einem KI-System schreibt, soll das erkennen können. Unsere Chatbots sagen es gleich zu Beginn." },
      { q: "Wie viele Inhalte brauchen wir dafür?", a: "Für den Anfang reichen Ihre häufigsten Fragen mit guten Antworten. Dreißig durchdachte Antworten helfen mehr als dreihundert ungeprüfte Seiten." },
      { q: "Kann der Chatbot mehrere Sprachen?", a: "Technisch ja. Welche Sprachen Ihr Team bei einer Übergabe beherrscht, sollte den Ausschlag geben." },
    ],
  },

  "/loesungen/whatsapp-automatisierung": {
    suchbegriffe: ["WhatsApp Automatisierung", "WhatsApp Chatbot", "WhatsApp Chatbot für Unternehmen", "WhatsApp Business automatisieren", "WhatsApp KI"],
    uses: [
      { title: "Termine", text: "Kunden fragen nach einem Termin, bekommen freie Zeiten und eine Bestätigung. Verschieben und absagen geht genauso." },
      { title: "Anfragen mit Foto", text: "Schaden, Gerät oder Wunsch als Bild, dazu die Angaben, die Ihr Team sonst nachfragen müsste." },
      { title: "Stand des Auftrags", text: "„Ist mein Auto fertig?“ beantwortet der Assistent aus dem System, nicht die Werkstatt zwischen zwei Aufträgen." },
      { title: "Erinnerungen", text: "Eine Nachricht am Tag vorher, mit der Möglichkeit, gleich umzubuchen." },
      { title: "Übergabe ans Team", text: "Sobald es persönlich wird, übernimmt ein Mensch im selben Chat." },
    ],
    tech: [
      { title: "Offizieller Weg über Meta", text: "Wir nutzen die WhatsApp-Business-Plattform. Bastellösungen über WhatsApp Web verstoßen gegen die Regeln und können zur Sperre der Nummer führen." },
      { title: "Antwortfenster und Vorlagen", text: "Schreibt ein Kunde, dürfen Sie 24 Stunden frei antworten. Danach sind nur Vorlagen erlaubt, die Meta vorher geprüft hat." },
      { title: "Einwilligung", text: "Erinnerungen und Neuigkeiten setzen voraus, dass der Kunde zugestimmt hat. Diese Zustimmung wird gespeichert." },
      { title: "Anbindung", text: "Kalender, Shop oder CRM sind angeschlossen, damit der Assistent nicht nur redet, sondern nachsieht und einträgt." },
    ],
    process: [
      { title: "Nummer klären", text: "Bestehende Nummer oder eine eigene? Das entscheidet, was technisch geht und wie Ihr Team weiterschreibt." },
      { title: "Gespräche durchspielen", text: "Wir schreiben die typischen Gespräche mit Ihnen auf, samt der Stellen, an denen ein Mensch übernimmt." },
      { title: "Einrichten und prüfen lassen", text: "Unternehmensprofil, Vorlagen und Zugänge werden bei Meta angelegt. Die Prüfung dort braucht etwas Zeit." },
      { title: "Mit wenigen Kunden starten", text: "Erst ein kleiner Kreis, dann alle. So fallen Lücken auf, bevor es viele merken." },
    ],
    faqs: [
      { q: "Was kostet WhatsApp für Unternehmen?", a: "Zwei Dinge: die Einrichtung und die Gebühren von Meta für Nachrichten über die Business-Plattform. Meta ändert seine Preisliste regelmäßig, deshalb rechnen wir mit dem Stand am Tag des Angebots." },
      { q: "Reicht nicht die kostenlose WhatsApp-Business-App?", a: "Für wenige Nachrichten am Tag oft ja. Sie hat Begrüßung, Abwesenheit und Schnellantworten. Erst wenn Termine, Auftragsdaten oder mehrere Mitarbeiter dazukommen, stößt sie an Grenzen." },
      { q: "Können mehrere Mitarbeiter gleichzeitig antworten?", a: "Ja, über einen gemeinsamen Posteingang. Jeder sieht den Verlauf, und es ist erkennbar, wer einen Chat gerade übernommen hat." },
      { q: "Ist WhatsApp im Betrieb mit dem Datenschutz vereinbar?", a: "Es kommt auf die Umsetzung an: welche Daten, welcher Anbieter, welche Information für Kunden. Wir bereiten das technisch vor. Die rechtliche Bewertung macht Ihr Datenschutzbeauftragter." },
    ],
  },

  "/loesungen/telefon-ki": {
    suchbegriffe: ["KI-Telefonassistent", "KI Telefonassistent", "Telefon-KI", "KI Anrufannahme", "Voice Agent", "Telefonassistent für Unternehmen"],
    uses: [
      { title: "Werkstatt", text: "Während alle am Auto arbeiten, nimmt die KI Kennzeichen, Anliegen und Wunschtermin auf." },
      { title: "Praxis", text: "Rezeptwünsche, Absagen und Terminfragen werden vorsortiert. Medizinische Fragen gehen immer an das Praxisteam." },
      { title: "Handwerk", text: "Adresse, Schaden und Dringlichkeit sind erfasst, bevor jemand zurückruft." },
      { title: "Nach Feierabend", text: "Wer abends anruft, landet nicht auf dem Anrufbeantworter, sondern kann sein Anliegen schildern." },
    ],
    tech: [
      { title: "Ihre Nummer bleibt", text: "Anrufe werden weitergeleitet, etwa wenn besetzt ist oder nach dem fünften Klingeln. Ihre Kunden wählen dieselbe Nummer wie bisher." },
      { title: "Verständnis am Telefon", text: "Namen, Straßen und Dialekt sind die schwierigen Stellen. Deshalb lässt die KI wichtige Angaben bestätigen." },
      { title: "Kalender und Regeln", text: "Sie bucht nur Zeiten, die Sie freigeben, und kennt die Dauer je Anliegen." },
      { title: "Weiterleiten", text: "Bei Notfällen oder auf Wunsch stellt sie zu einem Menschen durch." },
    ],
    process: [
      { title: "Anrufe zählen", text: "Eine Woche lang notieren: Wer ruft an, warum, und was wurde verpasst? Das zeigt, ob es sich lohnt." },
      { title: "Gesprächsleitfaden", text: "Begrüßung, typische Anliegen und Übergaben werden festgelegt, so wie Sie am Telefon klingen möchten." },
      { title: "Probeanrufe", text: "Sie und Ihr Team rufen an, mit Nebengeräuschen und schwierigen Namen." },
      { title: "Erst außerhalb der Zeiten", text: "Viele Betriebe beginnen mit Abenden und besetzten Leitungen und weiten es danach aus." },
    ],
    faqs: [
      { q: "Merken Anrufer, dass eine KI spricht?", a: "Ja, denn sie sagt es zu Beginn. Wer lieber mit einem Menschen sprechen möchte, kann um Rückruf bitten oder wird weitergeleitet." },
      { q: "Werden Gespräche aufgezeichnet?", a: "Nur wenn Sie das wollen und Anrufer vorher zustimmen. Für die Arbeit reicht meist eine schriftliche Zusammenfassung." },
      { q: "Was ist mit älteren Kunden?", a: "Kurze Sätze, ruhiges Tempo und ein schneller Weg zum Menschen helfen. Wenn viele Ihrer Kunden damit nicht zurechtkämen, sagen wir das im Erstgespräch." },
      { q: "Ersetzt das den Anrufbeantworter?", a: "Ja, es ist mehr als das: Die KI fragt nach, was fehlt. Sie bekommen Name, Nummer und Anliegen statt einer unverständlichen Aufnahme." },
    ],
  },

  "/loesungen/crm-automatisierung": {
    suchbegriffe: ["CRM Automatisierung", "CRM Integration", "Vertriebsautomatisierung", "CRM Schnittstelle", "Leads automatisch erfassen"],
    uses: [
      { title: "Eine Liste statt drei Postfächer", text: "Formular, E-Mail und Anruf landen als Vorgang im CRM, mit Quelle und Datum." },
      { title: "Angebote nachfassen", text: "Ist ein Angebot nach einigen Tagen unbeantwortet, bekommt die zuständige Person eine Aufgabe." },
      { title: "Bestandskunden", text: "Wartung fällig, Vertrag läuft aus, lange nichts gehört: Das System erinnert rechtzeitig." },
      { title: "Gesprächsnotizen", text: "Aus einer Sprachnotiz nach dem Termin wird ein sauberer Eintrag mit nächstem Schritt." },
    ],
    tech: [
      { title: "Ihr CRM oder ein neues", text: "Wir binden vorhandene Systeme an. Gibt es noch keines, helfen wir bei der Auswahl nach Ihrem Ablauf." },
      { title: "Dubletten erkennen", text: "Derselbe Kunde mit zwei Schreibweisen wird erkannt und zur Zusammenführung vorgeschlagen." },
      { title: "Regeln für die Zuweisung", text: "Nach Region, Thema oder Auslastung, für alle sichtbar und jederzeit änderbar." },
      { title: "Löschfristen", text: "Kontakte, die Sie nicht mehr brauchen, werden zur Löschung vorgelegt statt ewig aufgehoben." },
    ],
    process: [
      { title: "Wege der Anfragen aufnehmen", text: "Wo kommen Kontakte an, wer kümmert sich, wo gehen sie verloren?" },
      { title: "Felder ausmisten", text: "Ein CRM wird gepflegt, wenn es wenig verlangt. Wir streichen, was niemand nutzt." },
      { title: "Anbinden und einlesen", text: "Kanäle verbinden, Bestandsdaten bereinigen und übernehmen." },
      { title: "Im Alltag prüfen", text: "Nach einigen Wochen schauen wir, welche Erinnerungen helfen und welche nerven." },
    ],
    faqs: [
      { q: "Wir arbeiten mit Excel. Brauchen wir überhaupt ein CRM?", a: "Solange eine Person alle Kunden kennt, vielleicht nicht. Sobald mehrere an denselben Kontakten arbeiten oder Anfragen liegen bleiben, hilft ein gemeinsames System." },
      { q: "Welches CRM empfehlen Sie?", a: "Das hängt von Ihrem Ablauf, Ihren übrigen Programmen und der Teamgröße ab. Wir vergleichen zwei, drei passende Systeme mit Ihnen, bevor Sie sich festlegen." },
      { q: "Wie bekommen wir das Team dazu, es zu nutzen?", a: "Indem es Arbeit abnimmt statt welche zu machen. Was sich automatisch eintragen lässt, trägt niemand von Hand ein." },
      { q: "Dürfen wir alte Kontakte einfach übernehmen?", a: "Nicht jeden. Für Kontakte ohne laufende Geschäftsbeziehung braucht es einen Grund zum Speichern. Das klären Sie am besten mit Ihrem Datenschutzbeauftragten, wir setzen das Ergebnis um." },
    ],
  },

  "/loesungen/termin-buchungssysteme": {
    suchbegriffe: ["Online Terminbuchung", "Terminbuchung automatisieren", "Buchungssystem entwickeln lassen", "Online Buchungssystem", "Terminbuchung Website"],
    uses: [
      { title: "Werkstatt und Reifenservice", text: "Die Dauer richtet sich nach Leistung und Anzahl der Reifen. Zwei Standorte haben getrennte Kalender." },
      { title: "Friseur und Kosmetik", text: "Kundinnen und Kunden wählen Person, Leistung und Zeit. Kombinationen werden richtig zusammengezählt." },
      { title: "Beratung", text: "Termine nur zu Zeiten, die zu Ihrem Kalender passen, mit Puffer dazwischen und Link zum Videogespräch." },
      { title: "Gastronomie", text: "Tische, Personenzahl und Öffnungszeiten hängen zusammen. Das können Sie in der Demo ausprobieren." },
    ],
    tech: [
      { title: "Keine doppelten Termine", text: "Die Datenbank vergibt jede Zeit nur einmal, auch wenn zwei Kunden gleichzeitig klicken." },
      { title: "Auf Ihrer Website", text: "Die Buchung ist Teil Ihrer Seite, in Ihren Farben, ohne Konto bei einem Portal." },
      { title: "Eigene Regeln", text: "Vorlaufzeit, Pausen, Feiertage und Absagefristen so, wie es bei Ihnen gilt." },
      { title: "Benachrichtigung", text: "Bestätigung und Erinnerung an den Kunden, Hinweis an Ihr Team, auf Wunsch direkt aufs Handy." },
    ],
    process: [
      { title: "Leistungen und Dauer", text: "Wie lange dauert was wirklich? Diese Liste entscheidet über einen brauchbaren Kalender." },
      { title: "Ausnahmen klären", text: "Was darf nicht online gebucht werden, wer darf überschreiben, was gilt bei Krankheit?" },
      { title: "Probebetrieb", text: "Ihr Team bucht zuerst selbst, danach ein paar Stammkunden." },
      { title: "Öffnen", text: "Buchung auf der Website freischalten, später WhatsApp oder Telefon ergänzen." },
    ],
    faqs: [
      { q: "Was ist besser: ein Buchungsportal oder ein eigenes System?", a: "Ein Portal ist schnell eingerichtet und reicht oft aus. Ein eigenes System lohnt sich, wenn Ihre Regeln nicht hineinpassen, mehrere Standorte zusammenspielen oder Kundendaten im Haus bleiben sollen." },
      { q: "Was ist mit Kunden, die lieber anrufen?", a: "Die rufen weiter an. Ihr Team trägt den Termin in denselben Kalender ein, es gibt nur eine Übersicht." },
      { q: "Können wir unseren Google- oder Outlook-Kalender behalten?", a: "Ja, beide lassen sich anbinden. Wir klären vorher, welcher Kalender bei einem Widerspruch Vorrang hat." },
      { q: "Wie verhindern wir Scherzbuchungen?", a: "Mit Pflichtangaben, Bestätigung per E-Mail und Grenzen je Person. Wo nötig, lässt sich eine Anzahlung verlangen." },
    ],
  },

  "/loesungen/business-tools": {
    /* „Excel durch Software ersetzen“ gehört der Landingpage /excel-durch-eigene-software-ersetzen/ */
    suchbegriffe: ["Business Tools entwickeln lassen", "Interne Software", "Dashboard entwickeln lassen"],
    uses: [
      { title: "Einsatzberichte", text: "Zeiten, Material und Fotos am Handy erfassen, im Büro prüfen, als Grundlage für die Rechnung." },
      { title: "Lagerliste", text: "Bestand und Platz auf einen Blick, mit Suche und Etiketten statt einer Tabelle, die nie stimmt." },
      { title: "Schichtplan", text: "Wer arbeitet wann, wer ist krank, wer springt ein. Alle sehen denselben Plan." },
      { title: "Kalkulation", text: "Ihre Rechenregeln stecken in einer Maske. Jeder im Team kommt auf dasselbe Ergebnis." },
    ],
    tech: [
      { title: "Klein und schnell", text: "Ein Werkzeug für eine Aufgabe. Wenige Ansichten, die jeder nach zehn Minuten versteht." },
      { title: "Handy zuerst", text: "Wer unterwegs oder im Lager arbeitet, braucht große Felder, Kamera und eine Anwendung, die auch bei schlechtem Netz nichts verliert." },
      { title: "Export ohne Umwege", text: "Ihre Daten bekommen Sie jederzeit als Tabelle heraus." },
      { title: "Verlauf", text: "Wer hat wann was geändert. Das klärt Rückfragen in Sekunden." },
    ],
    process: [
      { title: "Tabelle zeigen", text: "Wir sehen uns die Datei an, mit der Sie heute arbeiten, samt der Notizen am Rand." },
      { title: "Eine Maske, ein Ablauf", text: "Die erste Fassung kann wenig, das aber richtig." },
      { title: "Umzug der Daten", text: "Alte Einträge werden übernommen, offensichtliche Fehler vorher bereinigt." },
      { title: "Wünsche sammeln", text: "Nach ein paar Wochen wissen Sie, was wirklich fehlt." },
    ],
    faqs: [
      { q: "Ab wann lohnt sich der Schritt weg von Excel?", a: "Wenn mehrere Personen gleichzeitig daran arbeiten, Fehler beim Kopieren passieren oder nur eine Person die Formeln versteht. Für eigene Auswertungen bleibt Excel ein gutes Werkzeug." },
      { q: "Läuft das auch offline?", a: "Teilweise. Eingaben lassen sich zwischenspeichern und später übertragen, wenn wieder Netz da ist. Ob Sie das brauchen, klären wir vorher, weil es Aufwand macht." },
      { q: "Wer hat Zugriff?", a: "Das legen Sie fest, je Person oder Rolle. Scheidet jemand aus, wird ein Zugang gesperrt und nicht die ganze Liste neu verteilt." },
      { q: "Kann das Werkzeug später wachsen?", a: "Ja. Weitere Ansichten und Anbindungen kommen dazu, wenn sie gebraucht werden. Der Anfang bleibt trotzdem bewusst klein." },
    ],
  },
};
