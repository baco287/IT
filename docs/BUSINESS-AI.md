# Produktseite `/business-ai/` (QonteX Business AI)

Stand: 21.12.2026. Eigenes Produkt von QonteX: Webseite, Sichtbarkeit bei Google, Kalender,
KI-WhatsApp-Agent, KI-Telefonassistent, Buchungen, Kundenberatung und Dashboard als ein System,
in drei Modellen (Essential, Professional, Enterprise).

Zu finden: im Menü ganz vorn („Business AI“ mit Lichtpunkt), auf der Startseite als eigener
Abschnitt nach dem Motto, in der Fußzeile unter „Lösungen“, auf `/leistungen/` und `/loesungen/`,
in „Passt dazu“ auf zehn Angebotsseiten und in der Sitemap.

## Wo was liegt

| Datei | Inhalt |
|---|---|
| `lib/business-ai.ts` | **Alle Texte und Daten**: Kopf, Abläufe der Systemkarte, Probleme, acht Module, Gespräche der Simulation, Rechner-Texte, drei Modelle mit Vergleichstabelle, FAQ, Formular, Titel und Beschreibung für Google |
| `lib/business-ai-rechner.ts` | Rechenweg des Rechners (ohne Abhängigkeiten, wird getestet) |
| `app/business-ai/page.tsx` | Seite, Metadaten, strukturierte Daten (BreadcrumbList, WebPage, Service mit Angebotskatalog ohne Preise, FAQPage) |
| `app/business-ai/business-ai.css` | Gestaltung der Seite |
| `app/business-ai/gemeinsam.css` | Was auch die Startseite zeigt: Farben, Glasfläche, Hauptknopf, Systemkarte |
| `components/business-ai/` | Ein Baustein je Abschnitt: `Kopf` mit `Systemkarte`, `Probleme`, `Module` mit `ModulBild`, `Leitsatz`, `LiveDemo`, `Rechner`, `Modelle`, `Fragen`, `Anfrage` |
| `components/home/Produkt.tsx` | Abschnitt auf der Startseite (Sie-Form) |
| `seo-intelligence/tests/business-ai.test.mjs` | Tests: Rechenweg, Stimmigkeit der Simulation, Vergleichstabelle, Textregeln |

Reihenfolge der Seite: Kopf → Was heute liegen bleibt → Module → Leitsatz → Simulation →
Rechner → Modelle → Fragen → Abschluss mit Demo-Anfrage.

## Wo die Seite verlinkt ist

Seit 26.12.2026 führt nicht nur das Menü zum Produkt:

| Von | Wie | Gesteuert durch |
|---|---|---|
| Branchenseiten Handwerk und Kfz-Werkstätten | Kasten „Alles zusammen: QonteX Business AI“ | `paket` in `lib/branchen.ts` |
| Übersicht `/branchen/` | Satz unter „Ihre Branche ist nicht dabei?“ | `app/branchen/page.tsx` |
| Landingpages mit Terminen und Anfragen | Band „Als fertiges System: QonteX Business AI“ | Feld `produkt: "business-ai"` in `inhalte/seiten/<slug>.json` |
| Beide Werkzeuge unter `/tools/` | Zeile unter „Passt dazu“ | `components/tools/ToolRahmen.tsx` |
| Zehn Angebotsseiten | „Passt dazu“ | `BA_VERWANDT` in `lib/business-ai.ts` |

In die andere Richtung nennt die Produktseite unter den Fragen drei Seiten mit Beispielen aus
einer Branche (`BA_BRANCHEN` in `lib/business-ai.ts`). Dort stehen nur Seiten, die es gibt.
Seiten für Online-Shops verweisen nicht auf das Produkt, sondern auf die Shopify-Seite.

## Regeln für Inhalte

1. **Du-Form nur auf dieser Seite** (Vorgabe aus dem Auftrag, Überschriften wörtlich übernommen).
   Die übrige Website siezt, auch der Abschnitt auf der Startseite und alle Verweise.
2. **Keine Preise.** Jedes Modell heißt „Individuelles Angebot“ und führt zur Demo-Anfrage.
   Sobald Preise feststehen: in `BA_MODELLE` eintragen und die Antwort „Was kostet Business AI?“
   in `BA_FAQS` anpassen.
3. **Keine Kunden, keine Bewertungen, keine Erfolgszahlen, keine Umsatzgarantie.** Alles, was
   wie ein Betrieb aussieht, ist der erfundene „Beispielbetrieb“ und so beschriftet.
4. **Simulation ist als Simulation gekennzeichnet.** Über der Simulation und unter der
   Systemkarte steht, dass die Antworten vorbereitet sind. Es ist keine KI angeschlossen, nichts
   wird verschickt oder gespeichert.
5. **Der Rechner verspricht nichts.** Er rechnet Arbeitszeit, keinen Umsatz. Die Kosten der
   Lösung zieht er nicht ab, verpasste Anrufe bekommen keinen Eurobetrag. Die Annahmen stehen
   neben dem Ergebnis.
6. „Ansprechpartner“ immer in der Mehrzahl, keine Gedankenstriche im sichtbaren Text,
   Einsatzgebiet Deutschland und Österreich. Die Tests prüfen das mit.

## Was Sezer bestätigen muss

Diese Punkte sind **Vorschläge**, weil der Auftrag sie nicht festlegt:

- **Inhalt der drei Modelle** (`BA_MODELLE.zeilen`): Essential = Webseite, SEO-Grundlagen,
  Kalender mit Online-Buchung, WhatsApp-Agent, Dashboard-Überblick. Professional = dazu
  Telefonassistent, Beratung auf der Webseite, Erinnern/Verschieben/Absagen, laufendes SEO,
  Auswertung, eine Anbindung, feste Ansprechpartner. Enterprise = dazu mehrere Standorte, eigene
  Abläufe, Anbindungen nach Bedarf, vereinbarte Reaktionszeiten.
- **Zusagen in den Antworten** (`BA_FAQS`): „Wer anruft oder schreibt,
  erfährt, dass ein digitaler Assistent antwortet“, feste Ansprechpartner, Betreuung nach dem
  Start, Weiterverwendung von bestehender Webseite, Kalender und Rufnummer.
- **Datenschutz**: Die Demo-Anfrage steht in der Datenschutzerklärung, Abschnitt 4, nach dem
  Muster der Absätze zu Kontaktformular und Shopify-Konfigurator.

## Demo-Anfrage: wie sie ankommt

- Versand über `lib/form.ts` an **FormSubmit**, genau wie Kontaktformular und
  Shopify-Konfigurator. Betreff: „Business AI: Demo-Anfrage (<Modell>)“.
- Inhalt: Name, Unternehmen, E-Mail, Telefon, Branche, Modell, gewünschte Bereiche, Nachricht
  und, falls übernommen, die Zahlen aus dem Rechner.
- Pflichtfelder: Name, Unternehmen, E-Mail, Einwilligung. Fehler stehen am Feld, der Cursor
  springt ins erste fehlerhafte Feld. Spamschutz: verstecktes Feld und Mindestzeit.
- Als gesendet gilt die Anfrage nur, wenn FormSubmit sie bestätigt. Sonst bleibt alles stehen und
  es erscheint der Hinweis mit Telefonnummer.
- Die Knöpfe „Angebot anfragen“ (Modelle) und „Mit diesen Zahlen Demo anfragen“ (Rechner)
  füllen das Formular über das Ereignis `qx-ba-anfrage` vor.

Geprüft am 21.12.2026 mit abgefangenem Versand (Erfolg und Fehler). **Eine echte Testanfrage ist
noch nicht verschickt.**

## Neues Modul ergänzen

1. In `lib/business-ai.ts` einen Eintrag in `BA_MODULE.liste` (Titel, Text, Nutzen, Verweis).
2. In `components/business-ai/ModulBild.tsx` eine Vorschau für die neue Kennung bauen.
3. Zeile in `BA_MODELLE.zeilen` (welches Modell es enthält) und, falls sinnvoll, ein Gespräch
   in `BA_DEMO.szenarien`.
4. `npm run seo:test` laufen lassen: Die Tests melden doppelt belegte Zeiten in der Simulation
   und fehlende Angaben in der Vergleichstabelle.

## Prüfen

```
npx tsc --noEmit && npx eslint . && npm run seo:test && npm run seiten:pruefen
npm run build && npm run seo:pruefen -- --lokal
```

Ansehen wie live: `node ~/.claude/skills/awwwards/scripts/serve.mjs out --port 4415`.

## Offen

- Echte Testanfrage über das Formular verschicken und Eingang im Postfach prüfen.
- Auf einem echten iPhone (Safari) ansehen; geprüft ist nur Chrome, am Computer und in
  Handygröße.
- Eigenes Vorschaubild für geteilte Links (bisher das allgemeine QonteX-Bild).
- Sobald es echte Kunden des Produkts gibt: Stimmen und Zahlen ergänzen, dann auch
  Bewertungen in den strukturierten Daten.
