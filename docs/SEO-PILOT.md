# SEO-Pilot für qontex.de

Seit 09.12.2026. Nach dem Vorbild des SEO-Autopiloten von Volt-Gas, in der Bauart, die schon
beim Reifencenter Bremen läuft (Next.js, GitHub, Claude). Der Pilot prüft die Live-Seite und
schreibt zweimal pro Woche eine neue Seite, die ohne weiteres Zutun online geht.

## Ablauf

Bei GitHub (`.github/workflows/seo-pilot.yml`), montags und donnerstags um 05:20 UTC
(06:20 Uhr im Winter, 07:20 Uhr im Sommer):

1. **Prüfen:** `npm run seo:pruefen` geht alle Seiten aus der Sitemap von https://qontex.de durch
   (Titel, Beschreibung, Canonical, genau eine h1, kein noindex, JSON-LD, defekte interne Links,
   doppelte Titel). Bei kritischen Fehlern schlägt der Lauf fehl und GitHub schickt eine Mail.
   Am fertigen Build auf dem Mac: `npm run seo:pruefen -- --lokal`.
2. **Schreiben:** `npm run seo:schreiben` nimmt das oberste Thema aus `inhalte/themen.json`
   und lässt Claude (`claude-opus-5-5`) die Seite schreiben. Ist die Liste leer, schlägt Claude
   acht neue Themen vor. Probelauf ohne Speichern: `npm run seo:schreiben -- --probe`.
3. **Prüfregeln:** `lib/seiten-regeln.ts`. Gilt für jede Seite, auch beim Build: Eine Seite mit
   Fehlern geht nie online. Besteht ein Entwurf nicht, bekommt Claude die Fehler einmal zurück.
   Danach rückt das Thema ans Ende der Liste und wird nach zwei Fehlversuchen gestrichen.
4. **Veröffentlichen:** Die Website wird zur Probe gebaut, die Seite auf `main` gespeichert
   („SEO-Pilot: …“). Der Server von qontex.de holt `main` alle fünf Minuten selbst ab
   (`/opt/qontex-deploy.sh`), die Testfassung auf GitHub Pages wird mit angestoßen.

Braucht das GitHub-Secret `ANTHROPIC_API_KEY`. Ohne Secret läuft nur die Prüfung.
Kosten pro Seite bei Claude: geschätzt 0,10 bis 0,50 US-Dollar (bei neun Seiten im Monat also wenige
Dollar). Die tatsächlichen Kosten je Lauf zeigt das SEO Center unter „Läufe“.

## Was der Pilot über QonteX weiß

Nur das, was auf der Website steht, und das Faktenblatt:

| Quelle | Inhalt |
|---|---|
| `lib/company.ts` | Name, Rechtsträger, Kurzbeschreibung |
| `lib/offers.ts`, `lib/it-services.ts` | Leistungen und Lösungen mit Umfang |
| `lib/faqs.ts` | Wie QonteX häufige Fragen beantwortet |
| `inhalte/fakten.json` | Arbeitsweise, Referenzen, Liste „nicht behaupten“ |

**Neue Referenz auf der Website? Auch in `inhalte/fakten.json` eintragen**, sonst kennt der
Pilot sie nicht.

## Die Regeln in Kurzform

- Keine Preise und Beträge, keine Prozentangaben, keine Studien oder Umfragen.
- Keine Werbeaussagen („die beste“, „garantiert“, „kostenlos“, „zertifiziert“, „DSGVO-konform“ …)
  und keine typischen KI-Floskeln („nahtlos“, „maßgeschneidert“ …). Liste in `lib/seiten-regeln.ts`.
- Keine Gedankenstriche, keine Telefonnummern, Links oder E-Mail-Adressen im Text.
- Anrede „Sie“. Nur auf dem Notizzettel im Seitenkopf darf es salopp sein.
- Längen: Seitentitel 25 bis 50 Zeichen, Beschreibung 110 bis 158, Überschrift bis 70,
  3 bis 7 Abschnitte, 3 bis 6 Fragen, 380 bis 1600 Wörter.
- Kein Suchbegriff doppelt, auch nicht neben einer Leistungs- oder Lösungsseite.
- Kein Satz wörtlich auf zwei Seiten.

## Wo die Seiten liegen

Als JSON in `inhalte/seiten/`. Art `ratgeber` → `/ratgeber/<slug>/`, Art `landingpage` → `/<slug>/`.
Übersicht `/ratgeber/` (im Fuß der Website verlinkt), Vorlage `components/Landingpage.tsx`.

- `zettel`: der Notizzettel im Seitenkopf, der zur erledigten Zeile wird (Konzept „Von Zettel zu System“).
- `angebot`: Pfad der passenden Leistung oder Lösung. Die Seite verlinkt dorthin, und die
  Leistungsseite zeigt die Seite unter „Passt dazu“.
- `quelle`: `redaktion` (von Hand) oder `autopilot`.

Eine Seite ändern oder löschen: Datei bearbeiten bzw. löschen und pushen. Von jeder Art muss
mindestens eine Seite bleiben (der statische Build braucht das). Alle Seiten prüfen, ohne die
Website zu bauen: `npm run seiten:pruefen`.

Eigene Themenwünsche: im SEO Center unter „Themen“ oder oben in `inhalte/themen.json`.

## SEO Center auf dem Mac

Doppelklick auf `seo-center/SEO-Center-starten.command` → http://127.0.0.1:3710.
Zeigt Prüfbericht, alle Seiten, die Themenliste (bearbeiten, umsortieren) und die Läufe bei
GitHub mit Ergebnis und Kosten. Knöpfe „Jetzt prüfen“ und „Neue Seite schreiben“.
Details in `seo-center/README.md`.

## Abschalten

- Pause: bei GitHub unter Actions → SEO-Pilot → „Disable workflow“.
- Nur prüfen, nicht schreiben: Secret `ANTHROPIC_API_KEY` löschen.
- Ganz zurück: Datei `.github/workflows/seo-pilot.yml` löschen. Die Seiten bleiben, bis man
  `inhalte/seiten/` leert (dann auch `app/[slug]/`, `app/ratgeber/` und die Einträge in
  `app/sitemap.ts`, `components/Footer.tsx` und `components/OfferPage.tsx` entfernen).

## Noch nicht dabei

- **Google Search Console** (Klicks, Platzierungen, echte Suchbegriffe wie bei Volt-Gas):
  Schritte stehen im SEO Center unter „Google“. Die Anmeldung bei Google macht Sezer selbst.
- **Seiten für einzelne Städte** (z. B. „Website erstellen lassen Hamburg“): bewusst gesperrt, weil
  Google fast gleiche Ortsseiten als Spam wertet. Seit 15.12.2026 gibt es genau eine Regionalseite,
  `/bremen/` (`app/bremen/page.tsx`), für den Schwerpunkt Bremen mit 150 km Umkreis. Der Pilot darf
  das Einsatzgebiet in seinen Texten nennen (`inhalte/fakten.json`), aber kein Büro in Bremen
  behaupten: Firmensitz ist Berlin.
