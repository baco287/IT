# Landingpages und Themenaufbau

Stand 26.12.2026. Diese Anleitung beschreibt, wie die Seiten von qontex.de thematisch
zusammenhängen, was eine Landingpage braucht und wie eine neue entsteht. Ziel sind nicht viele
Seiten, sondern Anfragen: Jede Seite beantwortet genau eine Suche und führt zu einem Gespräch.

## Der Aufbau in acht Bausteinen

| Baustein | Adresse | Wem der Suchbegriff gehört | Quelle |
|---|---|---|---|
| Leistungen und Lösungen | `/leistungen/<slug>/`, `/loesungen/<slug>/` | dem allgemeinen Begriff, z. B. „Webentwicklung“, „KI-Chatbots“ | `lib/offers.ts`, `lib/offer-details.ts` |
| Branchen | `/branchen/<slug>/` | „Software für …“, „Digitalisierung …“ einer Branche | `lib/branchen.ts` |
| Shopify | `/shopify-agentur/` und Unterseiten | „Shopify Agentur“ gehört der Hauptseite, jede Unterseite einer Aufgabe | `lib/shopify.ts`, [SHOPIFY-SEITE.md](SHOPIFY-SEITE.md) |
| Anwendungsfälle (Landingpages) | `/<slug>/` | einer bestimmten Aufgabe, z. B. „Online-Terminbuchung Kfz-Werkstatt“ | `inhalte/seiten/<slug>.json` |
| Ratgeber | `/ratgeber/<slug>/` | einer Frage („Was kostet …“, „Was ist …“) | `inhalte/seiten/<slug>.json` |
| Referenzen | `/referenzen/` und Projektseiten | dem Namen des Projekts | `lib/referenzen.ts`, `inhalte/fakten.json` |
| Werkzeuge | `/tools/automatisierungsrechner/`, `/tools/digitalisierungscheck/` | „Rechner“, „Check“ | `app/tools/`, `components/tools/` |
| SEO-Agent | kein eigener Bereich | schlägt Themen vor und schreibt Entwürfe | `seo-intelligence/`, [seo-agent-setup.md](seo-agent-setup.md) |

Das Produkt **QonteX Business AI** (`/business-ai/`) liegt quer dazu: Es wird von den Seiten
verlinkt, deren Leser mit Terminen und vielen Anfragen zu tun haben.

Grundregel: **eine Suchabsicht, eine Seite.** Die Leistungsseite erklärt die Leistung
allgemein. Die Landingpage zeigt denselben Bau für einen bestimmten Fall, mit Beispielablauf und
Referenz. Der Ratgeber beantwortet eine Frage, ohne etwas anzubieten.

## Die Landingpages vom 26.12.2026

| Adresse | Suche | Leistung | Branche | Referenzen |
|---|---|---|---|---|
| `/shopify-automatisierung/` | Shopify Automatisierung | Prozessautomatisierung | Online-Shops | Packplatz, KI-Chatbot, Finanz-Cockpit |
| `/website-fuer-kfz-werkstatt/` | Website für Kfz-Werkstatt | Webentwicklung | Kfz-Werkstätten | Reifencenter Bremen, KFZ-Zulassungsprofis |
| `/online-terminbuchung-kfz-werkstatt/` | Online-Terminbuchung Kfz-Werkstatt | Termin- und Buchungssysteme | Kfz-Werkstätten | Reifencenter Bremen |
| `/online-rechner-programmieren-lassen/` | Online-Rechner programmieren lassen | Webentwicklung | keine | Reifencenter Bremen, KFZ-Zulassungsprofis |
| `/packplatz-software/` | Packplatz Software | Prozessautomatisierung | Online-Shops | Packplatz |
| `/ki-chatbot-fuer-online-shops/` | KI-Chatbot für Online-Shops | KI-Chatbots | Online-Shops | KI-Chatbot |
| `/ki-produktberater/` | KI-Produktberater | KI-Entwicklung | Online-Shops | KI-Farbberatung, Hairvenly |
| `/shopify-shop-erstellen/` | Shopify Shop erstellen lassen | Webentwicklung | Online-Shops | Hairvenly, KI-Farbberatung |
| `/excel-durch-eigene-software-ersetzen/` | Excel durch Software ersetzen | Business-Tools | keine | Finanz-Cockpit |
| `/website-fuer-handwerker/` | Website für Handwerker | Webentwicklung | Handwerk | Reifencenter Bremen, GreenFix Service |

Schon vorher gab es `/whatsapp-ki-fuer-handwerker/` und `/terminbuchung-whatsapp-friseur/`.

Die Seite für Handwerker sagt offen, dass es noch keine Referenz aus einem Bau- oder
Ausbaugewerk gibt. So bleibt es, bis eine solche Website veröffentlicht ist.

## Felder einer Landingpage

Vorlage ist `components/Landingpage.tsx`, die Regeln stehen in `lib/seiten-regeln.ts`. Der Build
bricht ab, wenn eine Regel verletzt ist. Zu den Feldern jeder Pilot-Seite (Titel, Einleitung,
Zettel, Abschnitte, Fragen, `verwandt`) kommen bei Landingpages diese dazu, alle freiwillig:

| Feld | Inhalt | Grenzen |
|---|---|---|
| `dach` | feste Seite, zu der die Seite gehört; steht in der Pfadnavigation und unter „Passt dazu“ | nur Schlüssel aus `DAECHER`, bisher `"/shopify-agentur"` |
| `beispiel` | durchgespielter Ablauf mit `titel`, `text` und `schritte` (je `system` und `text`) | genau 4 Schritte; Titel 12 bis 70, Text 40 bis 260, System 3 bis 24, Schritt 20 bis 120 Zeichen |
| `referenzen` | echte Projekte mit `id` und eigenem `text` | 1 bis 3; `id` nur aus `lib/referenzen.ts`; Text 40 bis 280 Zeichen |
| `produkt` | Band „Als fertiges System: QonteX Business AI“ | nur `"business-ai"` |
| `abschluss` | eigene Aufforderung am Seitenende mit `titel` und `text` | Titel 15 bis 60, Text 60 bis 280 Zeichen |
| `werkzeuge` | Werkzeuge unter „Passt dazu“ (auch bei Ratgebern erlaubt) | `automatisierungsrechner`, `digitalisierungscheck` |

Regeln, die über die allgemeinen Textregeln ([SEO-PILOT.md](SEO-PILOT.md)) hinausgehen:

- Der Beispielablauf ist ein Beispiel. Die Seite schreibt das darunter. Namen von Kunden stehen
  nur unter `referenzen`.
- Zu einer Referenz steht nur, was auf der Referenzseite oder in `inhalte/fakten.json`
  veröffentlicht ist. Keine Ergebnisse, keine Zahlen, keine Zitate.
- Gibt es zu einem Thema keine Referenz, entsteht keine Landingpage. Dann passt ein Ratgeber.
- `produkt` nur dort setzen, wo der Leser Termine und Anfragen hat (Werkstatt, Handwerk,
  Friseur). Shop-Seiten verweisen stattdessen über `dach` auf die Shopify-Seite.
- Kein Satz mit mehr als 60 Zeichen steht wörtlich auf zwei Seiten. Das prüft der Build.

## Verlinkung: was von selbst passiert

Wer eine Landingpage anlegt, muss fast nichts von Hand verlinken. Die Bausteine lesen die
Felder der Seite:

| Wo | Was erscheint | Gesteuert durch |
|---|---|---|
| Leistungsseite | Abschnitt „Anwendungsfälle“ mit allen Landingpages der Leistung | Feld `angebot` (`components/OfferPage.tsx`, `components/Anwendungsfaelle.tsx`) |
| `/loesungen/` | Abschnitt „Anwendungsfälle“ mit allen Landingpages | automatisch |
| Bereich des Ratgebers | „Anwendungsfälle“ der Leistungen, die zum Bereich gehören | `ANGEBOTE` in `components/RatgeberBereich.tsx` |
| Branchenseite | „Passt dazu“ mit allen Pilot-Seiten der Branche | Feld `branche` |
| Landingpage unten | Dach, Branche, verwandte Seiten, Werkzeuge | `dach`, `branche`, `verwandt`, `werkzeuge` |
| Sitemap | die neue Adresse | automatisch |
| Fußzeile | „Anwendungsfälle“ führt zur Liste auf `/loesungen/` | fest |

Von Hand gesetzt sind nur diese Stellen:

- `lib/branchen.ts`: Die Zeilen unter „Was wir dafür bauen“ führen zur passenden Landingpage
  (`loesungen[].href`). Der Kasten darunter (`paket`) führt bei Handwerk und Kfz zu Business AI,
  bei Online-Shops zur Shopify-Seite.
- `lib/shopify.ts`: Kacheln mit `mehr` führen zu den Shopify-Unterseiten.
- `lib/business-ai.ts`: `BA_BRANCHEN` nennt unter den Fragen die Branchen mit Beispiel.
- `app/tools/*/page.tsx`: `weiter` nennt die Seiten unter „Passt dazu“ der Werkzeuge. Business AI
  steht dort immer dabei.
- `verwandt` in zwei, drei bestehenden Seiten ergänzen, damit die neue Seite auch aus dem
  Ratgeber erreichbar ist.

## Eine neue Landingpage anlegen

1. **Suche prüfen.** Gibt es schon eine Seite für diese Suche? Nachsehen in
   `inhalte/feste-seiten.json`, bei `suchbegriffe` in `lib/offer-details.ts` und in
   `inhalte/seiten/`. Gehört der Begriff einer Leistungsseite, entsteht keine zweite Seite.
2. **Referenz prüfen.** Steht ein passendes Projekt in `lib/referenzen.ts`? Wenn nicht: erst die
   Referenz veröffentlichen (mit Sezers Freigabe) oder einen Ratgeber schreiben.
3. **Datei schreiben:** `inhalte/seiten/<slug>.json` mit `art: "landingpage"`. Als Muster eignet
   sich `inhalte/seiten/online-terminbuchung-kfz-werkstatt.json`. Der Slug darf kein Ordner in
   `app/` sein.
4. **Rückwege setzen:** `verwandt` in zwei, drei passenden Seiten ergänzen, bei einer Branche die
   Zeile in `lib/branchen.ts`.
5. **Prüfen** (nächster Abschnitt) und erst nach Freigabe veröffentlichen.

Der SEO-Agent kann Landingpages mit diesen Feldern auch selbst entwerfen
([seo-agent-setup.md](seo-agent-setup.md)). Was er schreibt, geht wie bisher erst nach Freigabe
im SEO Center online. Shopify-Seiten entstehen von Hand ([SHOPIFY-SEITE.md](SHOPIFY-SEITE.md)).

## Prüfen

```bash
npm run seiten:pruefen
```

```bash
npm run seo:test
```

```bash
npm run build
```

```bash
npm run seo:pruefen -- --lokal
```

Dazu von Hand: die Seite am Computer und am Handy ansehen, die Knöpfe zum Kontakt und alle
Verweise unter „Passt dazu“ anklicken. Geprüft am 26.12.2026 für alle zehn Seiten: Titel und
Beschreibung in der Länge, eine H1, Canonical, strukturierte Daten (Service, FAQPage,
BreadcrumbList), keine toten Verweise, kein Querscrollen am Handy, axe ohne schwere Befunde, keine
Fehler in der Konsole. Geprüft wurde in Chrome, nicht in Safari oder Firefox.

## Was es bewusst nicht gibt

- **Seiten für einzelne Städte.** Es bleibt bei `/bremen/` und `/oesterreich/`.
- **Seiten ohne Beleg.** Kundenportal, Telefon-KI für eine Branche und ähnliche Themen warten, bis
  es eine veröffentlichte Referenz gibt.
- **Zweite Seiten zur selben Suche.** „Instagram-Chatbot“ würde dieselbe Referenz und dieselbe
  Suche bedienen wie `/ki-chatbot-fuer-online-shops/`.
- **Suchvolumen.** Es ist keine Datenquelle dafür angebunden. In den Unterlagen steht deshalb
  nirgends eine Zahl dazu.

## Offen

- Titel von `/leistungen/prozessautomatisierung/` und `/leistungen/softwareentwicklung/` sind mit
  Markenzusatz 64 Zeichen lang. Abgeschnitten würde nur „QonteX“, deshalb bleiben sie so.
- Alle Seiten teilen sich ein Vorschaubild für soziale Medien.
- Der Wächter des SEO-Agenten meldet bei vier älteren Seiten eine Überschneidung mit der eigenen
  Leistungsseite (`was-ist-ein-ki-agent`, `was-kostet-ein-ki-agent`, `website-relaunch-google`,
  `whatsapp-ki-fuer-handwerker`). Die Seiten sind in Ordnung; betroffen wäre erst eine
  Überarbeitung dieser Seiten durch den Agenten.
