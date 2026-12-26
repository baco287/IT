# Shopify-Seite `/shopify-agentur/`

Stand: 18.12.2026. Landingpage für Shopify-Shops, KI und Automatisierung im Onlinehandel.
In der Navigation unter „Leistungen“ → „Shopify & E-Commerce“, außerdem in der Fußzeile, auf
`/leistungen/` und in der Sitemap.

## Wo was liegt

| Datei | Inhalt |
|---|---|
| `lib/shopify.ts` | **Alle Texte und Listen** der Seite: Leistungen, Ablauf der Automatisierung, Anbindungen, Antworten des Konfigurators, Projektablauf, Betreuung, Zielgruppen, FAQ, Titel und Beschreibung für Google |
| `app/shopify-agentur/page.tsx` | Seite, Metadaten, strukturierte Daten (BreadcrumbList, WebPage, Service, FAQPage) |
| `app/shopify-agentur/shopify.css` | Gestaltung, alles unter `.sf` |
| `components/shopify/` | Ein Baustein je Abschnitt (Kopf, Technologie, Leistungen, Automatisierung, Marketing, Integrationen, Konfigurator, Projekte, Projektablauf, Betreuung, Zielgruppen, Fragen, Schluss) |
| `public/images/shopify/` | Aufnahmen des Beispiel-Shops „Nordlicht“ (Quelle: `entwuerfe/beispiel-shop/`, nicht im Git) |

Farbregel der Seite: **Grün (`#95bf47`) steht für den Shop** (Bestellungen, Umsatz, Shopify),
**Cyan für das, was QonteX dazubaut** (KI, Automatisierung). Sonst gelten Schrift, Flächen und
Bausteine der Startseite (`app/start.css`).

## Regeln für Inhalte

1. **Kein „Shopify Partner“, kein Shopify-Logo, kein Plus-Hinweis.** QonteX ist (Stand 18.12.2026)
   nicht im Shopify-Partnerprogramm; Badge und Logo dürfen laut Shopify nur Mitglieder führen. Die
   Kopfzeile heißt deshalb „Shopify-Agentur · E-Commerce · KI & Automatisierung“. Sobald QonteX im
   Partnerprogramm ist: Wortlaut in `components/shopify/Kopf.tsx` ändern, Logo nur nach den
   Markenrichtlinien von Shopify.
2. **Keine Preise, keine Fristen, keine Servicezeiten, keine Garantien.** Die Budget-Stufen im
   Konfigurator sind eine Frage an den Interessenten, kein Angebot von QonteX.
3. **Nur echte Referenzen.** Der Abschnitt „Projekte“ zeigt Hairvenly (Shop auf Shopify) und die
   vier Programme dazu; Angaben aus `lib/referenzen.ts` und `inhalte/fakten.json`. Alles andere
   (Shop im Kopf, Bestellungen, Kennzahlen, Kampagnen) ist der erfundene Beispiel-Shop und steht
   so beschriftet auf der Seite.
4. **Anbindungen sind Möglichkeiten, keine Partnerschaften.** Marken nur als Text, ohne Logos.
   Die Aussagen zu Tarifen und Anbietern (Shopify Flow, Shopify Payments/Stripe, WhatsApp,
   DATEV, JTL, Xentral, Billbee, Umzugs-App) sind am 18.12.2026 anhand der Seiten der Anbieter
   geprüft. Vor größeren Textänderungen neu prüfen, das Datum steht unter dem Abschnitt.
5. Sie-Ansprache, immer „Ansprechpartner“ in der Mehrzahl, Einsatzgebiet Deutschland und Österreich.

Abweichung von den Hausregeln, auf Wunsch aus dem Auftrag: Kennzeile über der Hauptüberschrift
und zwei grün gesetzte Wörter in der Überschrift. Gilt nur für diese Seite.

## Konfigurator: wie die Anfrage ankommt

- Sechs Schritte, Versand über `lib/form.ts` an **FormSubmit**, genau wie das Kontaktformular.
  Betreff der E-Mail: „Shopify-Anfrage: <Bedarf>“, darin alle Antworten und die Kontaktdaten.
- Als gesendet gilt eine Anfrage nur, wenn FormSubmit sie bestätigt. Sonst erscheint der Hinweis
  mit Telefonnummer, die Eingaben bleiben stehen. Es wird nichts vorgetäuscht.
- Prüfung der Eingaben im Browser (Pflichtfelder, E-Mail, Webadresse, Einwilligung).
  Spamschutz: verstecktes Feld und Mindestzeit.
- Datenschutz: Die Felder stehen in der Datenschutzerklärung, Abschnitt 4.

**Was fehlt und warum:** Die Website ist ein statischer Export ohne eigenen Server. Eine Prüfung
auf dem Server und ein Eintrag im Control Center sind deshalb nicht möglich, ohne etwas Neues zu
bauen. Das Control Center hat (Stand 18.12.2026) keinen öffentlichen Eingang für Anfragen.

**Vorschlag für später:** Eingang `POST https://control.qontex.de/api/anfragen` (prüft auf dem
Server, begrenzt Anfragen je Absender, legt einen Interessenten an, schickt die Mitteilung).
Dann in `lib/form.ts` nur die Adresse tauschen; beide Formulare der Website profitieren.

Getestet am 18.12.2026 im Browser mit abgefangenem Versand (22 Prüfpunkte: Vorauswahl, Tastatur,
Fehlermeldungen, Ladezustand, Fehlerfall, Erfolg, gesendete Daten). Eine echte Testanfrage wurde
nicht verschickt.

## Themen-Cluster: weitere Seiten

Zuerst geht nur die Hauptseite online. Jede weitere Seite braucht eigenen Inhalt, den die
Hauptseite nicht schon hat. Die Hauptseite bleibt die Übersicht und verlinkt auf fertige
Unterseiten aus der passenden Kachel im Abschnitt „Leistungen“.

Regel gegen doppelte Besetzung: **eine Suchabsicht, eine Seite.** Die Hauptseite gehört dem
Begriff „Shopify Agentur“. Keine Unterseite verwendet ihn im Titel oder in der H1.

### Leistungsseiten

| Adresse | Suchabsicht | Hauptbegriff | Nebenbegriffe | Eigener Inhalt, der die Seite trägt |
|---|---|---|---|---|
| `/shopify-agentur/` (live) | Anbieter für alles rund um Shopify finden | Shopify Agentur | Shopify Experten, Shopify Dienstleister | Übersicht, Konfigurator |
| `/shopify-shop-erstellen/` (fertig seit 26.12.2026) | neuen Shop bauen lassen | Shopify Shop erstellen lassen | Shopify Shop einrichten, Onlineshop mit Shopify | Ablauf vom Sortiment bis zum Start, was der Kunde liefern muss, Theme oder eigene Gestaltung |
| `/shopify-entwicklung/` | Entwickler für Theme und Funktionen | Shopify Entwicklung | Shopify Entwickler, Liquid, Theme-Anpassung | Beispiele eigener Bausteine, Grenzen des Standards, Arbeitsweise mit Vorschau-Theme |
| `/shopify-app-entwicklung/` | eigene App | Shopify App entwickeln lassen | Custom App, Shopify Functions | Wann eine App nötig ist und wann Flow reicht, Tarifgrenzen, Betrieb und Wartung |
| `/shopify-seo/` | besser gefunden werden | Shopify SEO | SEO für Shopify, Shopify SEO Agentur | Besonderheiten von Shopify (Adressen, Kollektionen, doppelte Inhalte), Vorgehen |
| `/shopify-automatisierung/` (fertig seit 26.12.2026) | Abläufe im Shop automatisieren | Shopify Automatisierung | Shopify Flow, Bestellungen automatisieren | Konkrete Abläufe mit Schritten, Anbindung von Warenwirtschaft und Buchhaltung |
| `/shopify-migration/` | Umzug von einem anderen System | Shopify Migration | zu Shopify wechseln, WooCommerce zu Shopify | Was umzieht und was nicht (Passwörter), Weiterleitungen, Reihenfolge |
| `/shopify-redesign/` | bestehenden Shop neu gestalten | Shopify Redesign | Shopify Relaunch, Shop optimieren | Vorgehen bei laufendem Shop, was gemessen wird, Vorher/Nachher von Hairvenly nur mit Freigabe |
| `/shopify-betreuung/` | laufende Pflege | Shopify Betreuung | Shopify Wartung, Shopify Support | Was Betreuung umfasst, wie Aufgaben gemeldet werden; keine Zeiten ohne Sezers Vorgabe |
| `/shopify-b2b/` | Großhandel über Shopify | Shopify B2B | Shopify Großhandel, Händlerbereich | Preislisten, Firmenkonten, Tarifunterschiede, Anbindung an Warenwirtschaft |
| `/shopify-agentur-oesterreich/` | Anbieter für Österreich | Shopify Agentur Österreich | Shopify Experten Österreich | **Zurückgestellt**, siehe unten |

`/shopify-agentur-oesterreich/`: QonteX hat keinen Sitz in Österreich, und die Hausregel lautet
„keine weiteren Ortsseiten“. Eine Seite, die nur das Land im Titel tauscht, wäre eine
Standortseite ohne Mehrwert. Sinnvoll wird sie erst mit echtem österreichischem Inhalt
(Umsatzsteuer und Versand nach und aus Österreich, Zahlarten, ein Kunde dort). Bis dahin deckt
die Hauptseite Österreich mit ab (Text, FAQ, `areaServed` in den strukturierten Daten).

### Ratgeber (unter `/ratgeber/<slug>/`)

| Artikel | Suchabsicht | Hauptbegriff | Gehört zu | Abgrenzung |
|---|---|---|---|---|
| Was kostet ein Shopify-Shop? | Kosten einschätzen | Shopify Shop Kosten | shop-erstellen | Wovon der Aufwand abhängt; keine Beträge von QonteX; Tarife nur mit Verweis auf Shopify |
| Shopify vs. WooCommerce | Systeme vergleichen | Shopify vs WooCommerce | migration | Vergleich, nicht der Umzug selbst |
| Shopify vs. Shopware | Systeme vergleichen | Shopify vs Shopware | migration | wie oben; sachlich, ohne Abwertung |
| Shopify für mittelständische Unternehmen | Eignung prüfen | Shopify Mittelstand | agentur | Wann Shopify passt und wann nicht |
| Shopify-Shop automatisieren | Anleitung | Shopify automatisieren | automatisierung | Ratgeber erklärt „wie“, Leistungsseite „wir machen das“ |
| KI im E-Commerce einsetzen | Überblick | KI E-Commerce | automatisierung | Allgemein, nicht nur Shopify |
| Shopify SEO: Der vollständige Leitfaden | lernen | Shopify SEO Leitfaden | seo | Leistungsseite zielt auf „Shopify SEO“ mit Auftragsabsicht; der Leitfaden auf „Anleitung/Tipps“ |
| Zu Shopify wechseln: Was beachten? | Checkliste | zu Shopify wechseln Checkliste | migration | Checkliste, Leistungsseite ist das Angebot |
| Shopify für B2B-Unternehmen | Eignung prüfen | Shopify B2B Funktionen | b2b | Funktionen und Grenzen |
| Die wichtigsten Shopify-Integrationen | Überblick | Shopify Integrationen | automatisierung | Anbieter nur als Möglichkeiten |
| Conversion-Optimierung für Shopify | Anleitung | Shopify Conversion Optimierung | redesign | Keine Prozentversprechen |
| So reduzieren Unternehmen manuelle E-Commerce-Prozesse | Problem lösen | E-Commerce Prozesse automatisieren | automatisierung | Beispiele aus dem Alltag, systemneutral |

Verlinkung: Jeder Ratgeber verweist auf seine Leistungsseite (bis diese steht: auf die
Hauptseite) und auf ein bis zwei verwandte Ratgeber. Leistungsseiten verweisen zurück auf die
Hauptseite und auf ihre Ratgeber.

### Stand 26.12.2026: zwei Unterseiten stehen

`/shopify-shop-erstellen/` und `/shopify-automatisierung/` sind von Hand geschrieben und liegen
als Landingpages in `inhalte/seiten/`. Das weicht vom Rat weiter unten ab („besser von Hand nach
dem Muster dieser Seite bauen“), und zwar aus diesem Grund: Die Vorlage der Landingpages kann
seit 26.12.2026 Beispielablauf, Referenzen und ein „Dach“ ([LANDINGPAGES.md](LANDINGPAGES.md)).
Damit tragen die Seiten eigenen Inhalt, ohne dass für jede Unterseite neue Bausteine entstehen.
Die Hauptseite behält ihre eigene dunkle Gestaltung, die Unterseiten sind helle Textseiten.

- Feld `dach: "/shopify-agentur"`: Die Unterseite zeigt die Hauptseite in der Pfadnavigation und
  unter „Passt dazu“. Die Hauptseite verweist zurück aus den beiden Kacheln zur Shop-Erstellung
  und zur Automatisierung (`mehr` in `lib/shopify.ts`).
- Die Regeln dieser Datei gelten auch dort: kein „Shopify Partner“, kein Logo, keine Preise,
  keine Tarifnamen. „Shopify Agentur“ steht in keinem Titel und in keiner H1 der Unterseiten.
- Shopify Flow ist auf `/shopify-automatisierung/` mit der Hilfeseite von Shopify als Quelle
  belegt (abgerufen am 26.12.2026). Beschrieben ist nur das Prinzip Auslöser, Bedingung, Aktion.
- Referenzen: Hairvenly und die KI-Farbberatung beim Shop, Packplatz, KI-Chatbot und
  Finanz-Cockpit bei der Automatisierung.

Nächste Kandidaten nach der Tabelle oben: `/shopify-migration/` und `/shopify-redesign/`. Beide
brauchen Aussagen, die bisher nirgends veröffentlicht sind (ein Umzug, ein Vorher und Nachher),
und warten deshalb auf Sezers Freigabe.

### Umsetzung mit dem SEO-Piloten

- Die Hauptseite steht als feste Seite in `inhalte/feste-seiten.json` (Begriffe „Shopify Agentur“,
  „Shopify Experten“, „Shopify Dienstleister“): Der SEO-Agent legt dafür keine zweite Seite an.
  Die Adresse `/shopify-agentur/` ist außerdem belegt, weil es den Ordner in `app/` gibt.
  Ratgeber lassen sich bisher nicht über das Feld `angebot` an die Seite hängen (das kennt nur
  Einträge aus `lib/offers.ts`); sie verlinken im Text.
- **Die Themen stehen absichtlich noch nicht in `inhalte/themen.json`.** Der Pilot veröffentlicht
  selbstständig und kennt Fakten nur aus `lib/` und `inhalte/fakten.json`. Für Shopify-Themen
  müssen dort erst die geprüften Aussagen stehen (Tarife, Anbindungen, Umzug), sonst schreibt er
  Allgemeines oder die Prüfregeln lehnen die Seite ab (Vergleiche einzelner Produkte und Preise
  sind bisher nicht erlaubt). Schritte, wenn Sezer die Reihe starten will:
  1. Shopify-Fakten aus `lib/shopify.ts` in `inhalte/fakten.json` aufnehmen.
  2. Regeln für Vergleichsartikel in `lib/seiten-regeln.ts` festlegen.
  3. Themen in der Reihenfolge oben in `inhalte/themen.json` eintragen, Leistungsseiten zuerst.
- Die Leistungsseiten (eigene Adressen mit Bildern) besser von Hand nach dem Muster dieser Seite
  bauen als über die Textvorlage des Piloten.

## Geprüft am 18.12.2026

Siehe Abschlussbericht im Auftrag; kurz: Handy 390, Tablet 768, Laptop 1280/1440, großer
Bildschirm 1920 ohne Querscrollen und ohne Fehler in der Konsole; axe ohne Befund (Desktop und
Handy mit reduzierter Bewegung); genau eine H1; Canonical, Open Graph, strukturierte Daten
vorhanden; Lint, Typen, Build und Seitenprüfung des Piloten.

## Offen

- Entscheidung Partnerprogramm (dann Kennzeile und ggf. Logo).
- Eigener Eingang für Anfragen im Control Center (siehe oben).
- Eigenes Vorschaubild für soziale Medien (bisher das allgemeine QonteX-Bild).
- Weitere Cluster-Seiten, erst nach Freigabe und mit eigenem Inhalt (zwei stehen seit 26.12.2026).
