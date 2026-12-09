# SEO Center für qontex.de

Übersicht und Steuerung für den SEO-Piloten (Anleitung: `../docs/SEO-PILOT.md`).
Läuft nur auf dem Mac und ist von außen nicht erreichbar.

## Starten

Doppelklick auf `SEO-Center-starten.command`. Der Browser öffnet http://127.0.0.1:3710.
Zum Beenden das Terminal-Fenster schließen.

## Was es zeigt

| Reiter | Inhalt |
|---|---|
| Übersicht | Anzahl Seiten, Themen in der Warteschlange, Prüfbericht der Live-Seite, nächster Lauf |
| Seiten | Alle Ratgeber und Landingpages mit Datum, Wortzahl und wer sie geschrieben hat |
| Themen | Warteschlange des Piloten: neue Themen eintragen, umsortieren, streichen |
| Läufe | Die letzten 25 Läufe bei GitHub mit Ergebnis, neuer Seite und Kosten bei Claude |
| Google | Schritte, um die Google Search Console anzubinden (noch nicht verbunden) |

Knöpfe oben: **Jetzt prüfen** (prüft die Live-Seite vom Mac aus, etwa eine halbe Minute) und
**Neue Seite schreiben** (startet den Piloten bei GitHub, die Seite ist etwa zehn Minuten
später online).

## Wie es arbeitet

- Keine Datenbank, keine eigenen Schlüssel. Seiten und Themen liest es vom Stand auf GitHub
  (`origin/main`), Läufe und Berichte holt es mit dem Befehl `gh` (angemeldet als baco287).
- Änderungen an der Themenliste speichert es direkt auf `main` (nur `inhalte/themen.json`).
- Zwischenablage für Berichte: `daten/` (nicht in Git).
- Einen anderen Stand ansehen, z. B. einen Zweig vor dem Zusammenführen:
  `SEO_STAND=seo-pilot node server.mjs`
