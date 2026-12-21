# DESIGN.md – qontex.de nach dem /awwwards-Ablauf

Stand 06.12.2026. Planung für einen Umbau der Website mit dem Skill `/awwwards`
(`~/.claude/skills/awwwards`). Noch nichts davon ist gebaut oder online. Ausgangsnote der
heutigen Seite: `.jury/qontex.de/scorecard.md` (lokal, nicht im Git).

## Phase 0 · Brief

| | |
|---|---|
| Wer | QonteX, IT- und KI-Dienstleister (Sitz Berlin, Kunden u. a. in Bremen). Baut KI-Agenten (WhatsApp, Telefon), Automatisierungen, Websites und Software. |
| Für wen | Inhaberinnen und Inhaber kleiner und mittlerer Betriebe: Werkstatt, Salon, Praxis, Gastronomie, Händler. Keine Techniker. |
| Job der Seite | Anfragen holen („Projekt besprechen“, Anruf, WhatsApp). Zeigen, dass QonteX echte Betriebe digital gemacht hat. |
| Echtes Material | Referenzen mit Live-Seiten: Reifencenter Bremen, Hairvenly, Greenfix Service, KFZ-Zulassungsprofis. Marke QX in Navy/Cyan (auch Instagram, Videos). Nummer +49 160 95257592. |
| Sprache | Deutsch, Sie-Ansprache. |
| Rahmen | Bestehender Stack bleibt: Next.js 15, statischer Export, Tailwind 4, Archivo. Hausregeln aus `../CLAUDE.md` (keine KI-Merkmale). Nichts Erfundenes als echt ausgeben. |

**Annahmen** (bitte bestätigen oder ersetzen): Die vier Referenzen dürfen namentlich mit
Bildschirmfoto gezeigt werden. Es gibt keine Kundenstimmen, Zahlen oder Logos, die wir zeigen
dürfen, außer dem, was auf den Live-Seiten der Kunden steht.

## Phase 1 · Drei Konzepte

| | A · Kontext (Name) | B · Vom Zettel zum System (Arbeitsweise der Kunden) | C · Schaufenster (die echten Kunden) |
|---|---|---|---|
| Idee in einem Satz | Eine einzelne Nachricht bekommt beim Scrollen Stück für Stück ihren Kontext, bis aus ihr ein erledigter Auftrag geworden ist. | Die Seite beginnt als Zettelwirtschaft aus Notizen, und beim Scrollen wird jeder Zettel abgetippt, geordnet und in ein System einsortiert. | Die Seite ist eine Ladenzeile: Jedes Schaufenster gehört einem echten Kunden und zeigt, was QonteX dahinter gebaut hat. |
| Anker | Der Name: QonteX klingt wie „Kontext“, und genau das liefern die Agenten: Wissen, wer schreibt, was frei ist, was zu tun ist. | So arbeiten die Kunden heute wirklich: Rückrufzettel, WhatsApp-Chaos, Termine im Kopf. | Die Kunden sind echte Läden vor Ort mit Live-Seiten (Reifencenter, Hairvenly, Greenfix, KFZ-Zulassungsprofis). |
| Layout-Regel | Eine Nachricht in der Mitte jedes Abschnitts, Kontext dockt an Linien an | Links Handschrift auf Zetteln, rechts dieselben Dinge als saubere Zeilen | Fensterreihe mit Glas, Beschriftung wie Schaufensterfolie |
| Bewegungsverb | andocken: einrasten mit kurzem Nachschwingen | glätten und einsortieren | Licht geht an |
| Schrift | Archivo breit, Mono für Uhrzeiten | Archivo + eine Handschrift für die Zettel | Archivo breit als Schaufensterbeschriftung |
| Signatur-Moment | Die Nachricht wandert durch die Seite, an jedem Abschnitt rastet ein Kontext-Baustein ein | Ein Zettel wird beim Scrollen glatt, die Handschrift tippt sich in die Systemschrift um und fällt in die passende Zeile | Beim Vorbeiscrollen geht in jedem Fenster das Licht an und die echte Seite des Kunden erscheint |
| Bild zum Teilen | Die Nachricht mit allen angedockten Bausteinen | Halb Zettelchaos, halb sauberes System | Eine Reihe erleuchteter Fenster mit echten Kundenseiten |
| Gefühl in 3 s | „Die verstehen meine Anfragen.“ | „Das bin ich, und das geht auch anders.“ | „Die haben das schon für Läden wie meinen gemacht.“ |
| Originalität / Passung / Machbarkeit / Übertragbarkeit (1–5, Übertragbarkeit: weniger ist besser) | 4 / 4 / 4 / 2 | 3 / 5 / 4 / 3 | 4 / 5 / 3 / 2 |

**Empfehlung: C · Schaufenster.** Es ist das einzige Konzept, das nur QonteX haben kann (echte
Kunden mit Live-Seiten), und es erfüllt Sezers Ziel „die Website ist unsere eigene Werbung“ am
direktesten. Machbarkeit 3, weil es gute Bildschirmfotos und eine Handy-Lösung für die
Fensterreihe braucht (wischen statt Reihe). Entscheidung trifft Sezer anhand der Bild-Entwürfe
(Arbeitsweise laut Gedächtnis-Notiz: erst Bilder, dann bauen).

Bild-Entwürfe (nur Seitenkopf, statisches HTML, nicht im Projekt): Desktop und Handy je Konzept,
erstellt am 06.12.2026.

### D · Mischung aus B und C (auf Sezers Wunsch, 06.12.2026)

Überschrift und Gedanke aus B („Von Zettel zu System.“), die Ladenzeile aus C. Das erste Fenster
ist „Ihr Betrieb heute“ und voller Notizzettel, daneben die vier echten Kundenseiten mit
Ladenschild. Signatur-Idee: Beim Scrollen wird ein Zettel nach dem anderen abgetippt („Rückruf
Frau Yilmaz: erledigt“), bis auch dieses Fenster aufleuchtet und zur Kontaktaufnahme wird.
Hell (Weiß/Fog) statt dunkel. Die Zettel sind ausdrücklich ein Beispiel; den echten Kunden wird
kein „Vorher“ angedichtet.

Seit 07.12.2026 (Sezers Wunsch) lautet das Motto „Von Zettel / Excel zum System.“; im ersten
Fenster hängt dafür statt des Zettels „Angebot Müller??“ eine kleine Excel-Liste
(`angebote_v3_FINAL.xlsx`, Klasse `.sheet` in `app/globals.css`).

## Entscheidung (06.12.2026)

Sezer hat **D · Mischung aus B und C** gewählt („Ja, D bauen“). Gebaut wird im Zweig `awwwards`.

### Concept Card

```
Idea:        Ihr Betrieb hängt heute voller Zettel; wir machen daraus ein System, wie schon bei
             den Läden nebenan, deren Websites hier im Schaufenster stehen.
Metaphor:    Eine Ladenzeile mit Schaufenstern und Notizzetteln an der Scheibe
Signature:   Beim Scrollen wird im Fenster „Ihr Betrieb heute“ ein Zettel nach dem anderen
             abgetippt und abgehakt, bis das Fenster hell wird (eine Treiber-Variable, GSAP
             ScrollTrigger mit scrub, Muster „Sticky stage“ aus patterns.md)
Emotion:     Wiedererkennen („das bin ich“), dann Erleichterung
Motion verb: abtippen und einsortieren: Zettel hebt sich, wird gerade, wird zur Zeile
Screenshot:  Das Zettel-Fenster neben vier erleuchteten echten Kundenseiten
```

## Phase 2 · Art Direction

**Zwei Welten, eine Regel:** Papier (hell) ist die Zettelwelt, Navy ist das System. Wo etwas
„erledigt“ ist, wird es Navy/Cyan. Der Wechsel von hellem Seitenkopf in den dunklen Abschnitt
„Was wir entwickeln“ ist der Schritt vom Zettel ins System.

| Rolle | Wert | Einsatz |
|---|---|---|
| ground | `#ffffff` | Seitenköpfe, Papier |
| pavement | `#eef2f6` (fog) | Bürgersteig unter der Ladenzeile, helle Wechselflächen |
| ink / system | `#0a1220` (night) | Text auf Hell, dunkle Systemflächen, Fensterrahmen |
| muted | `#4f5d72` | Sekundärtext (≈ 6,5 : 1) |
| line | `#d8e0ea` (rule) | Linien |
| accent | `#0b63c4` auf Hell, `#4cc9f0` auf Dunkel | Links, Fokus, „erledigt“-Markierung im System |
| note | `#f6e58d`, Papier `#fffdf6` | nur Notizzettel (Materialfarbe, sonst nirgends) |

- **Schrift:** Archivo (Breitenachse) für alles; Überschriften `wdth` 108, Laufweite −0,045em,
  Zeilenabstand 0,9. Handschrift **Nanum Pen Script** ausschließlich auf Zetteln. Keine dritte Familie.
- **Raster:** Container 78rem, 12 Spalten; die Ladenzeile läuft über die volle Containerbreite,
  auf dem Handy als Wischreihe (Scroll-Snap), erstes Fenster ist immer „Ihr Betrieb“.
- **Form:** Flächen 18–20px, Bedienelemente 10px, Ladenschild oben 8px, Fensterrahmen 4px,
  Zettel eckig (Papier).
- **Bewegung:** eine Kurve (`--ease-out-quart` / GSAP `power3.out`), klein 0,25 s, Zettel 0,5 s,
  Abschnitte 0,7 s. Nur `transform`, `opacity`, `clip-path`.
- **Hover je Rolle:** Hauptknöpfe füllen sich von links mit der Gegenfarbe; Menü: Unterstrich
  zieht von links ein; Textlinks: Unterstrich rückt hoch und wird kräftiger; Zeilen und Karten
  heben sich 2px mit Akzentrahmen; Schaufenster: der Blick fällt tiefer in die Seite (Bild
  rutscht nach oben); Wortmarke: das X dreht sich um 90°.
- **Ruhezustand:** Der oberste Zettel bewegt sich leicht im Luftzug, solange er nicht erledigt
  ist. Sonst steht die Seite still (bewusst, Geschäftsseite).
- **Bewusst weggelassen:** Ladebildschirm, WebGL, Smooth Scroll (Lenis). Der Seitenwechsel ist
  ein kurzes Blatt, das von unten über die Seite gezogen wird (2 × 0,3 s), nicht unter
  „Bewegung reduzieren“.

**Generik-Test:** Ein Standardmodell würde bei „IT- und KI-Agentur“ eine dunkle SaaS-Seite mit
Knoten-Diagramm bauen (so sah die bisherige Seite aus). D ersetzt das durch Papier, Handschrift
und echte Ladenfassaden. Geändert gegenüber dem ersten Bild-Entwurf: Navigation hell statt
dunkel, Seitenköpfe aller Unterseiten hell mit je einem eigenen Zettel, damit das Konzept bis zur
404 trägt.

### Neuer Anfang (15.12.2026)

Richtung „edel und ruhig“, dazu sofort sichtbar: was es gibt und wer dahintersteht.

- **Startseite** (`components/home/Startkopf.tsx`): `night-deep` #060b16, ein einziges Objekt, das X der
  Wortmarke aus poliertem Metall. Es dreht sich langsam und folgt leicht der Maus. `XObjekt.tsx` zeigt
  zuerst das Standbild `public/images/qontex-x.webp` und lädt three.js (`x-szene.ts`) nach dem Seitenaufbau
  nach, nicht bei „Bewegung reduzieren“, Datensparmodus oder ohne WebGL. Standbild und 3D beginnen im
  selben Winkel (`START`); wer Form, Licht oder Winkel ändert, muss das Standbild neu aufnehmen.
- **Über QonteX** (`components/UeberKopf.tsx`): Studiohintergrund (Klasse `.studio`), Schriftzug über die
  ganze Breite, davor das freigestellte Foto `public/images/sezer-karakus.webp`.
- **Menü** (`Navbar.tsx`): liegt auf beiden Köpfen durchsichtig; dunkle Fassung, solange ein Abschnitt mit
  `data-dunkel` unter dem Menü liegt. Auf der Startseite ist es Glas.

### Startseite unter dem Kopf (17.12.2026)

Idee: **Ein Licht wandert durch die Seite.** Es läuft beim Scrollen an einer Linie nach unten, und was es
erreicht, wird hell. Dazu offen zeigen, was es gibt, was es kostet und wer dahintersteht.

```
[Kopf]        „Klare Systeme für Ihren Betrieb.“ mit dem X aus Metall
[Wandel]      „Von Zettel / Excel zum System.“: links Zettel, Linie in der Mitte, rechts der fertige Vorgang
[Leistungen]  „Sehen Sie selbst, was wir bauen.“: stehende Scheibe mit Aufnahmen, Texte laufen vorbei
[Ablauf]      „Sie wissen vorher, was es kostet.“ (Vorbild für den Stil der ganzen Seite)
[Person]      „Wer dahintersteht“: einziger heller Abschnitt
[Für wen]     drei große Sätze, Wörter werden hell   [Fragen]   [Schluss] X hinter einer Glastafel
```

- **Sezers Wahl (17.12.2026):** Ablauf und „Wer dahintersteht“ gefallen ihm, so soll alles aussehen. Abgelehnt:
  das X, das sich beim Scrollen öffnet und dahinter die Referenzen zeigt. Seit 18.12.2026 gar keine Referenzen
  mehr auf der Startseite, sie stehen nur unter `/referenzen/`. Beides nicht wieder einbauen.
- **Bausteine** (`app/start.css`, „Das Licht“): `.licht` mit `data-licht` (Lichtfleck, liegt bewusst auch über der
  Überschrift davor), `.licht-linie`, `.licht-zeile` mit `data-zeile`, `.gross-titel`, `.zeilen-titel`. Den Antrieb
  macht allein `Lauf.tsx`. Neue dunkle Abschnitte: kein eigener Hintergrund, `data-dunkel` setzen.
- **Glas:** `.scheibe` (Rahmen mit Metallkante), `.glas-knopf`, `.glas-link`, `.glas-tafel`. Nur auf Dunkel.
- **Bewegung reduzieren / kein JavaScript:** alles ist sofort hell, die Linie steht still.
- **Aufnahmen im Abschnitt Leistungen:** nur erfundene Beispielfirmen, keine Kunden (Sezer, 18.12.2026).
  `public/videos/start/shop.mp4` (Beispiel-Shop „Nordlicht“, Produkte selbst gerendert, Quelle in
  `entwuerfe/beispiel-shop/`) und `buchung.mp4` (Mitschnitt der eigenen Demo `/demo/`).
- **„Wer dahintersteht“:** 3 Unternehmer, 100+ Projekte, deutschlandweit und in Österreich. Nicht wieder „1 Ansprechpartner“:
  Sezer will nicht, dass es wirkt, als mache einer alles. Auf der ganzen Website in der Mehrzahl schreiben.

## Shopify-Seite `/shopify-agentur/` (18.12.2026)

Eigene Landingpage in der Welt der Startseite (dunkel, Glas, das wandernde Licht), mit einer
zusätzlichen Farbe: **Grün `#95bf47` steht für den Shop** (Bestellungen, Umsatz, Shopify),
**Cyan bleibt für das, was QonteX dazubaut** (KI, Automatisierung). Die Regel gilt in jedem
Bild der Seite, vom Kopf bis zum Konfigurator.

- Kopf: Bühne mit dem Beispiel-Shop „Nordlicht“ (Browser, Handy, drei Glastafeln für
  Bestellungen, Auswertung, Automatisierung), beschriftet als Beispiel.
- Leistungen als Raster aus ungleich großen Kacheln, jede mit eigenem kleinen Bild statt Icon.
- Automatisierung: Shop in der Mitte, zehn Bereiche darum, sieben Schritte laufen durch
  (anhaltbar, bei „Bewegung reduzieren“ steht es still).
- Konfigurator wie eine Kasse: links der Schritt, rechts „Ihre Anfrage“.
- Ein einziger heller Abschnitt (Betreuung) als Atempause.
- Ohne Shopify-Logo und ohne „Partner“; Marken der Anbindungen nur als Text.

Bewusste Ausnahme von den Hausregeln (stand so im Auftrag): Kennzeile über der H1 und zwei
grüne Wörter in der Überschrift. Einzelheiten, Inhaltsregeln und der Plan für weitere
Shopify-Seiten: `docs/SHOPIFY-SEITE.md`.

## Produktseite `/business-ai/` (21.12.2026)

QonteX Business AI als eigenes Produkt, in der Welt der Startseite (dunkel, Glas, das wandernde
Licht). Eigenes dieser Seite: **die Leitungen**. Jede Anfrage ist ein Lichtpunkt, der durch das
System läuft.

```
Idee:        Eine Anfrage kommt an und man sieht zu, wie sie von selbst erledigt wird.
Metapher:    Schaltplan. Kanäle oben, Kern in der Mitte, Kalender und Dashboard unten.
Signatur:    Systemkarte im Kopf: ein Lichtpunkt läuft vom Kanal durch den Kern in den Kalender,
             die Antwort geht zurück, das Dashboard zählt hoch. Antippbar, anhaltbar.
Gefühl:      „Das läuft ja von allein.“
Bewegung:    fließen wie Strom durch eine Leitung: gleichmäßig, ohne Federn
Bild:        der Kopf mit der Überschrift links und der laufenden Karte rechts
```

- Kopf: Überschrift fest dreizeilig, daneben die Systemkarte. Sie läuft von selbst im Kreis durch
  drei Abläufe (Telefon, WhatsApp, Webseite) und ruht bei „Bewegung reduzieren“.
- Was heute liegen bleibt: sechs Zeilen an der Lichtlinie, je „So läuft es heute“ gegen „Mit
  Business AI“, keine Karten.
- Module: klebende Glasscheibe links, acht gebaute Vorschauen (kein Bildmaterial, keine Icons in
  Kacheln), rechts Text mit „Das bringt es“. Am Handy hat jedes Modul seine Vorschau.
- Simulation: links das Gespräch, rechts das Dashboard des Beispielbetriebs. Was im Gespräch
  zugesagt wird, erscheint im Kalender, im Zähler und im Verlauf. Deutlich als Simulation
  gekennzeichnet (einzige Stelle mit der Warnfarbe Orange).
- Rechner: Eingaben als Zeilen, Ergebnis als zwei große Zahlen mit dem Rechenweg darunter.
- Modelle: eine Vergleichstabelle statt drei Karten, die mittlere Spalte als Glasfläche. Am Handy
  Umschalter und Liste.
- Schluss und Formular sind ein Abschnitt: links die Aussage, rechts die Demo-Anfrage.

Bewusste Ausnahmen von den Hausregeln (standen so im Auftrag): Du-Form und Kennung „QonteX
Business AI“ über der H1. Auf der Startseite steht der Abschnitt in der Sie-Form.
Inhaltsregeln und offene Punkte: `docs/BUSINESS-AI.md`.
