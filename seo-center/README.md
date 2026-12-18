# SEO Center für qontex.de

Dashboard für QonteX SEO Intelligence. Einrichtung, Schlüssel und Zeitplan stehen in
`../docs/seo-agent-setup.md`, die Regeln für Inhalte in `../docs/SEO-PILOT.md`.

## Starten am Mac

Doppelklick auf `SEO-Center-starten.command`. Der Browser öffnet http://127.0.0.1:3710.
Zum Beenden das Terminal-Fenster schließen. Am Mac ist man ohne Anmeldung mit allen Rechten
dabei, weil die Seite nur auf diesem Rechner erreichbar ist.

## Was es zeigt

| Reiter | Inhalt |
|---|---|
| Übersicht | was auf eine Entscheidung wartet, Google-Zahlen getrennt nach Deutschland und Österreich, Empfehlungen, Verbindungen, Anfragen eintragen |
| Inhalte | jeder Beitrag mit Status, Briefing, Fassungen, Prüfbericht und Freigabe |
| Suchbegriffe | Bewertung mit Punkten und Begründung. Fehlende Werte heißen „unbekannt“ |
| Berichte | Wochen- und Monatsberichte |
| Technik | Befunde der technischen Prüfung und Ladezeiten |
| Website | Seiten auf `main`, Läufe bei GitHub |
| Agent | Läufe, Protokoll, Kosten, Zeitplan, Start von Hand |

## Wer was darf

| Rolle | Rechte |
|---|---|
| Ansicht | alles lesen |
| Redaktion | Ideen anlegen, Briefings und Texte anstoßen, bearbeiten |
| Freigabe | zusätzlich freigeben, planen und veröffentlichen |

Online kommt der Name aus der Anmeldung von nginx, die Rolle aus `SEO_ROLLEN`. Wer dort nicht
steht, darf nur lesen.

## Online

**https://qontex.de/seo-center/**, geschützt mit Benutzername und Passwort. Die Zugangsdaten
stehen nur auf dem Mac in `seo-center/.zugang` (nicht in Git).

Läuft auf dem QonteX-Server `qx` als Dienst `seo-center` (Benutzer `seo-center`, Klon unter
`/opt/seo-center/repo`, Port 3710 nur lokal). Ohne weitere Einrichtung ist es eine reine Ansicht
(`SEO_NUR_LESEN=1`). Freigaben und Zeitplan online schaltet erst
`seo-intelligence/server/einrichten.sh` mit `AKTIVIEREN=1` ein. Bis die Datenbank auf dem Server
angelegt und der erste Lauf fertig ist, zeigt die Online-Fassung noch keine Google-Zahlen.

Neuen Code holt der Dienst bei jedem Start; Neustart jede Nacht um 4:30 Uhr UTC
(`seo-center-neustart.timer`). Grundeinrichtung: `seo-center/server/einrichten.sh`.
Neues Passwort: auf dem Mac mit `openssl passwd -apr1` einen Hash bilden und das Skript mit
`SEO_HTPASSWD='qontex:<hash>'` erneut aufrufen, danach `seo-center/.zugang` anpassen.

## Wie es arbeitet

- Inhalte, Suchbegriffe, Läufe und Berichte liegen in der Datenbank des Agenten
  (`seo-intelligence/daten/seo.db`, nicht in Git). Server und Mac haben getrennte Daten.
- „Website“ liest den Stand auf GitHub (`origin/main`). Einen anderen Stand ansehen:
  `SEO_STAND=<zweig> node server.mjs`
- Jede schreibende Anfrage braucht die passende Rolle und muss von der eigenen Seite kommen.
