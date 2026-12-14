# SEO Center für qontex.de

Übersicht und Steuerung für den SEO-Piloten (Anleitung: `../docs/SEO-PILOT.md`).
Läuft auf dem Mac (mit allen Knöpfen) und seit 14.12.2026 zusätzlich online als **reine Ansicht**.

## Online (nur Ansicht)

**https://qontex.de/seo-center/**, geschützt mit Benutzername und Passwort. Die Zugangsdaten
stehen nur auf dem Mac in `seo-center/.zugang` (nicht in Git). Online gibt es keine Knöpfe: Themen
ändern und „Neue Seite schreiben“ gehen nur am Mac. Die Live-Seite wird online alle 6 Stunden
automatisch geprüft, Seiten und Themen kommen immer frisch von GitHub, Läufe ohne Berichtsdetails.

Läuft auf dem QonteX-Server `qx` als Dienst `seo-center` (Benutzer `seo-center`, Klon unter
`/opt/seo-center/repo`, Port 3710 nur lokal, `SEO_NUR_LESEN=1`), nginx-Schnipsel
`/etc/nginx/snippets/seo-center.conf` im Eintrag von qontex.de, Passwortdatei
`/etc/nginx/seo-center.htpasswd`. Neuen Code holt der Dienst bei jedem Start; Neustart jede Nacht
um 4:30 Uhr UTC, also 5:30 Uhr deutscher Zeit (`seo-center-neustart.timer`). Einrichten oder erneuern: `seo-center/server/einrichten.sh`.
Neues Passwort: auf dem Mac mit `openssl passwd -apr1` einen Hash bilden und das Skript mit
`SEO_HTPASSWD='qontex:<hash>'` erneut aufrufen, danach `seo-center/.zugang` anpassen.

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
