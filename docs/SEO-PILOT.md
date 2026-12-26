# SEO für qontex.de: Prüfung, Inhalte, Regeln

Seit 18.12.2026 besteht das System aus drei Teilen:

| Teil | Aufgabe | Veröffentlicht etwas? |
|---|---|---|
| **SEO-Prüfung** bei GitHub (`.github/workflows/seo-pilot.yml`) | prüft montags und donnerstags die Live-Seite, meldet kritische Fehler per Mail von GitHub | nein |
| **QonteX SEO Intelligence** (`seo-intelligence/`) | Google-Zahlen, Suchbegriffe, Wettbewerb, Briefings, Entwürfe, Berichte | nur nach Freigabe |
| **SEO Center** (`seo-center/`) | Dashboard: ansehen, bearbeiten, freigeben | nur nach Freigabe |

Einrichtung, Schlüssel, Kosten und Zeitplan: [seo-agent-setup.md](seo-agent-setup.md).
Der frühere Ablauf, bei dem Claude montags und donnerstags ohne Freigabe eine Seite geschrieben und veröffentlicht hätte, ist entfernt. Er lief nie mit einem Schlüssel.

## Wo die Inhalte liegen

| Datei | Inhalt |
|---|---|
| `inhalte/seiten/<slug>.json` | ein Ratgeber-Beitrag oder eine Landingpage |
| `inhalte/themen.json` | Startvorrat an Themen, liest der Agent beim Wochenlauf ein |
| `inhalte/fakten.json` | was über QonteX behauptet werden darf und was nicht |
| `inhalte/feste-seiten.json` | Suchbegriffe der fest gebauten Seiten, damit keine doppelte entsteht |
| `lib/seiten-regeln.ts` | Aufbau und Prüfregeln, gelten im Agenten und im Build |
| `lib/branchen.ts` | Branchenseiten |

Ratgeber erscheinen unter `/ratgeber/<slug>/`, Landingpages unter `/<slug>/`. Ein Bereich des Ratgebers bekommt eine eigene Seite, sobald er mindestens drei Beiträge hat.

Seit 26.12.2026 können Landingpages einen Beispielablauf, echte Referenzen, einen Verweis auf QonteX Business AI und einen eigenen Schluss tragen. Felder, Verlinkung und der Themenaufbau der ganzen Website stehen in [LANDINGPAGES.md](LANDINGPAGES.md).

In `inhalte/themen.json` stehen nur Themen, zu denen es noch keine Seite gibt. Shopify-Themen stehen dort bewusst nicht, sie entstehen von Hand ([SHOPIFY-SEITE.md](SHOPIFY-SEITE.md)).

## Von Hand prüfen

```bash
npm run seiten:pruefen
```

```bash
npm run seo:pruefen
```

Der erste Befehl prüft die Texte, der zweite die Live-Seite. Mit `-- --lokal` prüft er den letzten Build.

## Regeln für Texte

- Keine Preise, Prozente, Studien, Garantien oder Aussagen zu Platzierungen.
- Keine Kunden, Bewertungen oder Zahlen, die nicht in `inhalte/fakten.json` stehen.
- Fremde Fakten nur mit Quelle, Vorschriften nur mit amtlicher Quelle.
- Beispiele sind als Beispiele erkennbar.
- Eine Referenz auf einer Landingpage braucht eine `id` aus `lib/referenzen.ts`. Dieselbe `id` steht in `inhalte/fakten.json`, dort mit dem Feld `leistungen` (auf welchen Leistungsseiten das Projekt schon gezeigt wird).
- Das Aktualisierungsdatum ändert sich nur, wenn sich der Inhalt ändert.

## Keine Seiten für einzelne Städte

Google wertet fast gleiche Ortsseiten als Spam. Es gibt zwei Regionalseiten mit eigenem Inhalt: `/bremen/` für Bremen und 150 km Umkreis und `/oesterreich/`. Firmensitz ist Berlin, ein Büro anderswo wird nicht behauptet.

## Anhalten und zurück

- Prüfung anhalten: bei GitHub unter Actions → SEO-Prüfung → „Disable workflow“.
- Agent anhalten: auf dem Server die Timer `seo-intelligence-*` abschalten. Am Mac läuft er nur, wenn man ihn startet.
- Eine veröffentlichte Seite zurücknehmen: Datei in `inhalte/seiten/` entfernen und vorher entscheiden, wohin die Adresse weiterleitet.
