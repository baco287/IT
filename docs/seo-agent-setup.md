# QonteX SEO Intelligence: Einrichtung und Betrieb

Der Agent sammelt Daten, bewertet Suchbegriffe, bereitet Texte vor und prüft sie. Veröffentlicht wird nur, was ein Mensch im SEO Center freigegeben hat (`AUTO_PUBLISH=false`).

## Aufbau

| Teil | Ort |
|---|---|
| Ablaufsteuerung und Befehle | `seo-intelligence/orchester.mjs`, `seo-intelligence/lauf.mjs` |
| Fachmodule: Strategie, Suchbegriffe, Wettbewerb, Briefing, Text, Technik, Qualität, Auswertung, KI-Suche | `seo-intelligence/module/` |
| Datenbank, Kostenlimit, Statuswege, Abruf fremder Seiten, Zeitplan | `seo-intelligence/kern/` |
| Search Console, PageSpeed, DataForSEO, Veröffentlichung | `seo-intelligence/anbindungen/` |
| Einstellungen ohne Schlüssel | `seo-intelligence/einstellungen.json` |
| Daten (SQLite, nicht im Git) | `seo-intelligence/daten/` oder `SEO_DATEN` |
| Dashboard | `seo-center/` |

## Der Weg eines Inhalts

Idee → Recherche → Briefing → In Bearbeitung → Qualitätsprüfung → Bereit zur Freigabe → **Freigegeben (nur Mensch)** → Geplant → Veröffentlicht → Aktualisierung erforderlich. Dazu Abgelehnt.

Eine Freigabe gilt für genau eine Textfassung. Wird der Text danach geändert, ist sie hinfällig. Die Regeln aus `lib/seiten-regeln.ts` gelten im Agenten und noch einmal im Build der Website.

## Wie Suchbegriffe bewertet werden

Sieben Teile, Gewichte in `seo-intelligence/einstellungen.json` (zusammen 100): Kaufabsicht 25, Passt zu QonteX 20, Nachfrage 20, Lücke auf der Website 12, **Referenz vorhanden 10**, Wettbewerb 8, Aufwand 5. Fehlt ein Messwert, steht „unbekannt“ und der Teil zählt nicht mit.

„Referenz vorhanden“ gibt es seit 26.12.2026: Ein Thema zählt mehr, wenn es zu seiner Leistung ein veröffentlichtes Projekt gibt. Die Zuordnung steht in `inhalte/fakten.json` im Feld `leistungen` jeder Referenz. Eine Referenz ergibt 70 von 100, zwei oder mehr die volle Punktzahl, keine ergibt 0. Kommt eine Referenz auf die Website, wird sie dort eingetragen, sonst rechnet der Agent weiter ohne sie.

## Landingpages mit Beispiel und Referenz

Seit der Anweisung `2026-12-26.1` (`seo-intelligence/prompts/qontex.mjs`) schreibt der Agent bei Landingpages auch einen Beispielablauf in vier Schritten, ein bis drei Referenzen und einen eigenen Schluss. Übernommen wird nur, was vollständig und belegt ist: Ein Ablauf mit weniger als vier Schritten fällt ganz weg, eine Referenz ohne `id` aus dem Faktenblatt ebenfalls. Ratgeber bekommen diese Teile nie. Aufbau und Grenzen: [LANDINGPAGES.md](LANDINGPAGES.md).

## Befehle

```bash
npm run seo:center
```

```bash
npm run seo:agent -- stand
```

```bash
npm run seo:agent -- taeglich
```

Weitere Läufe: `woechentlich`, `monatlich`. Mit `--erzwingen` ein zweites Mal am selben Tag. Tests: `npm run seo:test`. Am Mac genügt der Doppelklick auf `seo-center/SEO-Center-starten.command`.

## Zeitplan

In `einstellungen.json` unter `zeitplan`, Zeitzone Europe/Berlin:

| Lauf | Wann | Was |
|---|---|---|
| täglich | 06:15 | Google-Zahlen, technische Prüfung, KI-Suche, fällige geplante Seiten, Empfehlungen |
| wöchentlich | Montag 06:40 | Suchbegriffe, Wettbewerb, Bewertung, Ideen, Briefings, Entwürfe, Bericht |
| monatlich | am 2. um 07:10 | Ladezeiten, Aktualität, Themenfelder, Bericht |

Auf dem Server laufen sie als systemd-Timer, unabhängig vom Mac und von Claude Code. Ein zweiter Lauf zur selben Zeit wird abgewiesen, ein erledigter nicht wiederholt.

## Umgebungsvariablen

Nie ins Repo schreiben. Am Mac in `seo-intelligence/.env` (vom Git ausgeschlossen, beim Start von selbst gelesen), auf dem Server in `/etc/seo-intelligence/env`.

| Name | Wofür | Ohne den Wert |
|---|---|---|
| `ANTHROPIC_API_KEY` | Briefings, Texte, Faktenprüfung | keine Texte, alles andere läuft |
| `SEO_GOOGLE_DIENSTKONTO` | Datei des Google-Dienstkontos (am Mac automatisch gefunden) | keine Klicks und Platzierungen |
| `PAGESPEED_SCHLUESSEL` | Ladezeiten echter Besucher | Anzeige „nicht verbunden“ |
| `DATAFORSEO_LOGIN`, `DATAFORSEO_PASSWORT` | Suchvolumen, kostenpflichtig. Zusätzlich `bezahlteAnbindungen.dataforseo` auf `true` | Nachfrage bleibt „unbekannt“ |
| `SEO_VEROEFFENTLICHUNG` | `aus` oder `github` | `aus`: Freigegebenes wartet |
| `SEO_GIT_SCHLUESSEL` | geheimer Teil des Deploy Keys, gilt nur für dieses Repo. `einrichten.sh` legt ihn an, der öffentliche Teil steht auf GitHub unter Settings → Deploy keys (mit Schreibrecht) | auf dem Server keine Veröffentlichung |
| `AUTO_PUBLISH` | bleibt `false` | `false` |
| `SEO_ROLLEN` | `name=ansicht`, `name=redaktion`, `name=freigabe` | niemand darf etwas ändern |
| `SEO_PROXY_SCHLUESSEL` | gemeinsames Geheimnis von nginx und Dashboard | Anmeldung wird abgewiesen |
| `SEO_KI_PROTOKOLL` | Protokoll für die KI-Suche, sonst `/var/log/seo-ki/qontex.log` | Abrufe durch KI-Dienste bleiben unbekannt |
| `SEO_DATEN`, `SEO_MODELL`, `SEO_MODUS`, `SEO_NUR_LESEN`, `SEO_ZEITPLAN` | Ordner, Modell, Betriebsart | Standardwerte |

## KI-Suche

Der Bereich zeigt, wie oft die Website in KI-Antworten vorkommt und wer sie dafür liest. Er ruft selbst keine KI auf und kostet nichts.

| Was | Woher | Grenzen |
|---|---|---|
| Klicks und Impressionen in Googles KI-Antworten | Search Console, `scope: GENERATIVE_AI` | Suchanfragen und Positionen gibt Google dafür nicht heraus |
| Abrufe durch ChatGPT, Claude, Perplexity und Besuche von dort | eigenes Protokoll von nginx nur für diese Fälle, ohne IP-Adressen | zählt nach dem Namen, mit dem sich ein Dienst meldet. Erfasst wird ab dem Einrichten |
| kurze Antwort, Fragen, Quellen je Seite | Live-Prüfung (`scripts/seo-pilot/ki-aufbau.mjs`) | prüft den Aufbau, nicht die Qualität |

Warnungen: ein Dienst ist gesperrt (robots.txt, nosnippet, der Server weist ab) oder die Zahlen sind um mindestens die Hälfte gefallen. Auf dem Server frischt das SEO Center diese und die normalen Google-Zahlen alle sechs Stunden zusammen mit der Live-Prüfung auf, auch ohne Zeitplan.

## Kosten

Grenzen in `einstellungen.json` unter `kostenlimitDollar`: je Lauf, Tag und Monat. Vor jedem Aufruf wird mit dem ungünstigsten Fall gerechnet. Ist die Grenze erreicht, hält der Agent an und schreibt es ins Protokoll. Preise je Million Tokens stehen in derselben Datei und müssen bei einem Modellwechsel angepasst werden.

## Auf dem Server einschalten

1. Stand auf `main` bringen und warten, bis der Server ihn geholt hat.
2. Vorbereiten, es läuft noch nichts von selbst:

```bash
ssh qx 'bash -s' < seo-intelligence/server/einrichten.sh
```

3. Schlüssel und Rollen in `/etc/seo-intelligence/env` eintragen. Den Schlüssel trägt der Betreiber selbst ein.
4. Einschalten: `AKTIVIEREN=freigabe` nur die Freigaben online, `AKTIVIEREN=1` dazu den Zeitplan:

```bash
ssh qx 'AKTIVIEREN=1 bash -s' < seo-intelligence/server/einrichten.sh
```

Die Datenbank wird jede Nacht gesichert, je Wochentag eine Datei.

## Schutz

- Dashboard nur hinter Anmeldung (nginx) oder lokal auf `127.0.0.1`. Schreibende Anfragen brauchen Rolle, Herkunftsprüfung und ein Geheimnis je Sitzung.
- Fremde Seiten werden nur über HTTPS gelesen, mit Grenzen für Zeit und Größe. Interne Adressen sind gesperrt. robots.txt wird beachtet.
- Text von fremden Seiten gilt als Daten und nie als Anweisung.

## Bekannte Grenzen

- Kritische Fehler stehen im Dashboard und im Protokoll. Eine E-Mail schickt nur die GitHub-Prüfung.
- Ohne bezahlte Datenquelle gibt es kein Suchvolumen. Der Agent schreibt dann „unbekannt“ und schätzt nicht.
- Die Indexing API von Google wird nicht benutzt. Sie ist für Stellenanzeigen und Live-Übertragungen gedacht.
- Der Wächter vergleicht Suchbegriffe nur nach ihren Wörtern. Ein Ratgeber wie „Was ist ein KI-Agent“ gilt ihm deshalb als dieselbe Suche wie die Leistungsseite „KI-Agenten“, obwohl der eine erklärt und die andere anbietet. Betroffen sind vier ältere Seiten (Liste in [LANDINGPAGES.md](LANDINGPAGES.md) unter „Offen“). Eine Überarbeitung dieser Seiten durch den Agenten bleibt an der Prüfung hängen und braucht eine Entscheidung von Hand.
- Der Server holt den Stand von `main` beim täglichen Neustart um 04:30 Uhr. Änderungen an `seo-intelligence/`, `inhalte/themen.json`, `inhalte/fakten.json` und `inhalte/feste-seiten.json` wirken dort also spätestens am nächsten Morgen.
