# Seitenkopf: Ersatzschriften gegen den Sprung beim Laden

Stand 26.12.2026. Diese Anleitung erklärt, warum der Kopf der Unterseiten eigene Ersatzschriften
hat, welche Werte gelten, wie man nachmisst und was bewusst offen bleibt. Am Ende steht der Sprung
auf der Demo-Seite, der beim Nachmessen auffiel und eine andere Ursache hatte.

## Worum es geht

Die Schrift Archivo kommt als eigene Datei (`app/layout.tsx`, `next/font`, `display: swap`). Ist die
Datei beim ersten Bild noch nicht da, zeigt der Browser so lange eine Schrift des Geräts und tauscht
sie dann aus. Läuft die Ersatzschrift schmaler oder breiter, bricht der Text anders um und alles
darunter springt. Google misst das als CLS (Cumulative Layout Shift), gut ist ein Wert unter 0,1.

Die allgemeine Ersatzschrift von `next/font` (Arial normal, 98,7 %) passt für Fließtext. Im
Seitenkopf passte sie nicht:

- Die Hauptüberschrift (Stärke 800, Breite 108) lief damit nur in 81 % der Breite von Archivo.
- Auf Android gibt es kein Arial. Dort griff gar keine Regel, die Überschrift lief in Roboto und
  war knapp ein Sechstel zu schmal.
- In der Pfadzeile genügen ein bis zwei Pixel, damit ein Eintrag in die nächste Reihe rutscht. Er
  springt dann quer über den Bildschirm, das wiegt in der Messung am schwersten.

Gemessen am 26.12.2026 auf der Live-Seite (13 Bildschirmbreiten, Schriftdatei um 0,7 Sekunden
verzögert): 13 Seiten lagen an mindestens einer Breite über 0,1, am Handy bis 0,25. Die Seite
`/demo/` hatte einen eigenen Sprung, der nichts mit der Schrift zu tun hatte (siehe „Der Sprung
auf `/demo/`“). Sie ist in den Zahlen unten nicht mitgezählt.

**In der lokalen Vorschau sieht man den Sprung nie**, weil die Schrift dort sofort da ist. Er zeigt
sich nur mit gesperrter oder verzögerter Schriftdatei. Genau das macht das Messskript.

## Was eingebaut ist

`components/PageHeader.tsx` gibt drei Teilen eine Klasse: `kopf-titel` (Überschrift), `kopf-pfad`
(Pfadzeile) und `kopf-text` (Einleitung). `app/globals.css` (Abschnitt „Ersatzschriften für den
Seitenkopf“) stellt für jede Klasse eigene Ersatzschriften vor die allgemeine. Sobald Archivo
geladen ist, gilt nur noch Archivo. An der fertig geladenen Seite ändert sich nichts.

| Familie | Quelle auf dem Gerät | Gilt für | `size-adjust` |
|---|---|---|---|
| Archivo Kopf Ersatz | Arial Bold (Apple, Windows) | Überschrift | 112,3 % |
| Archivo Kopf Ersatz Android | Roboto | Überschrift | 119 % |
| Archivo Text Ersatz | Arial (Apple, Windows) | Pfadzeile und Einleitung, Stärke bis 450 | 100,9 %, Leerzeichen 75,3 % |
| Archivo Text Ersatz | Arial | aktuelle Seite in der Pfadzeile (Stärke 500) | 102,5 %, Leerzeichen 73,7 % |
| Archivo Text Ersatz Android | Roboto | Pfadzeile und Einleitung | 99,5 % |

Dazu drei Dinge, die man wissen muss:

- **Das Leerzeichen hat bei Arial eine eigene Regel** (`unicode-range: U+20, U+A0`). In Archivo ist
  es nur etwa drei Viertel so breit wie in Arial, die Buchstaben sind dagegen etwas breiter. Mit
  einem gemeinsamen Wert stimmte die Breite je nach Zahl der Wörter nicht: ein einzelnes langes Wort
  war zu schmal, ein Satz zu breit. Die Regel für den Rest steht absichtlich nach der Regel für
  das Leerzeichen.
- **Android:** Regeln mit `local("Arial")` greifen dort nicht, weil Chrome eine Schrift über
  `local()` nur am genauen Namen der Datei erkennt. Seit Android 12 ist Roboto eine einzige Datei
  für alle Stärken. Wegen `font-weight: 100 900` stellt Chrome sie auf die verlangte Stärke. Ältere
  Geräte haben eine eigene fette Datei, sie steht in der Regel für die Überschrift vorn.
- **Ober- und Unterlänge** (`ascent-override`, `descent-override`) entsprechen Archivo (87,8 % und
  21 % der Schriftgröße), jeweils geteilt durch `size-adjust`. So bleibt die Zeile gleich hoch.

Die Shopify-Seite und Business AI haben eigene Köpfe und benutzen diese Klassen nicht. Die
Shopify-Seite hat eine eigene Ersatzschrift für ihre Überschriften (`app/shopify-agentur/shopify.css`).

## Nachmessen

```bash
npm run build
```

```bash
npm run kopf:messen
```

```bash
npm run kopf:messen -- --android
```

```bash
npm run kopf:messen -- --sprung
```

```bash
npm run kopf:messen -- --sprung --skripte
```

- Ohne Zusatz: Das Skript (`scripts/seitenkopf-schrift.mjs`) öffnet jede Seite mit dem gemeinsamen
  Kopf an 23 Bildschirmbreiten einmal mit Archivo und einmal mit gesperrter Schriftdatei und
  vergleicht die Zeilen der Überschrift, die Aufteilung der Pfadzeile (Einträge je Reihe, z. B.
  „3+1“) und die Zeilen der Einleitung. Gemessen wird mit der Ersatzschrift des Rechners (am Mac
  Arial, wie auf iPhone und Windows).
- `--android`: dasselbe mit Roboto. Das Skript holt Roboto dafür von Google Fonts in den
  Arbeitsspeicher und stellt die Schriften so, wie Android sie hat. Es wird nichts gespeichert.
- `--sprung`: Die Schriftdatei kommt 0,7 Sekunden zu spät, das Skript gibt den gemessenen Sprung
  (CLS) je Seite aus.
- `--sprung --skripte`: Zusätzlich kommen die Skripte 0,6 Sekunden zu spät. In der lokalen Vorschau
  starten sie sonst vor dem ersten Bild, und ein Sprung, der erst beim Start der Seite entsteht,
  bleibt unsichtbar. So fiel `/demo/` auf.
- `--basis=https://qontex.de` misst die Live-Seite statt des Ordners `out/`, `--breiten=390,393`
  und `--seiten=/kontakt/,/demo/` schränken ein.

Braucht Google Chrome auf dem Rechner. Das Skript ändert nichts.

## Messwerte vom 26.12.2026

Umbrüche, 64 Seiten × 23 Breiten = 1.472 Fälle. Gezählt wird, wie oft die Ersatzschrift anders
umbricht als Archivo:

| Teil | Apple und Windows vorher | nachher | Android vorher | nachher |
|---|---|---|---|---|
| Überschrift | 738 | 35 | 653 | 37 |
| Pfadzeile | 29 | 1 | 7 | 2 |
| Einleitung | 37 | 22 | 56 | 47 |

Sprung mit verzögerter Schrift, auf der Live-Seite vor und nach der Änderung gemessen, 69 Seiten
× 13 Breiten = 897 Fälle (ohne `/demo/`):

| | vorher | nachher |
|---|---|---|
| Fälle über 0,1 | 18 | 1 |
| Seiten, die an irgendeiner Breite über 0,1 liegen | 13 | 1 |
| Fälle über 0,02 | 311 | 45 |
| höchster Wert am Handy (Seiten mit diesem Kopf) | 0,25 | 0,03, ein Fall 0,15 |
| höchster Wert am Computer (Seiten mit diesem Kopf) | 0,11 | 0,08 |
| Mittelwert bei 390 Pixeln (Seiten mit diesem Kopf) | 0,026 | 0,001 |

Die Umbrüche oben sind nach dem Veröffentlichen auch auf der Live-Seite gezählt, mit demselben
Ergebnis.

Aussehen: 19 Seiten wurden vor und nach der Änderung am Handy (390 Pixel) und am Computer
(1.440 Pixel) mit geladener Schrift aufgenommen und Bildpunkt für Bildpunkt verglichen. 37 der
38 Aufnahmen sind gleich, in einer weichen 7 Bildpunkte um je eine Farbstufe ab.

## Was bleibt

- **`/packplatz-software/` bei genau 360 Pixeln:** Dort passen drei Einträge der Pfadzeile mit
  weniger als einem halben Pixel Luft in eine Reihe. So genau trifft keine Ersatzschrift. Die
  Pfadzeile ordnet sich beim Laden neu (0,15). Mit der alten, schmaleren Ersatzschrift brach sie
  an dieser einen Stelle zufällig richtig um (0,05). Solche Grenzfälle gibt es bei jeder Schrift an
  irgendeiner Breite, mit neuen Seiten können sie wandern. Beheben ließe sich das nur über eine
  Pfadzeile, die am Handy anders umbricht, und das wäre eine Änderung am Aussehen.
- **Einzelne Zeilen:** In rund 2 bis 3 % der Fälle hat die Überschrift oder die Einleitung mit der
  Ersatzschrift eine Zeile mehr oder weniger. Das ergibt je Fall etwa 0,02 bis 0,03.
- **Nicht Teil dieser Regeln:** der Seitenkasten „Anwendungsbeispiel“ auf drei Leistungsseiten am
  Computer (bis 0,08), der Notizzettel in Handschrift, die Köpfe von Business AI (bei 1.024 Pixeln
  knapp 0,10), „Über QonteX“ (bis 0,06) und der Shopify-Seite (0,04), die Datenschutzseite am Handy
  (0,05).
- **Nicht gemessen:** Safari, Firefox und ein echtes Android-Gerät. Gemessen wurde in Chrome am Mac.
  Für Android ist das Verhalten nachgestellt und am Quelltext von Chrome geprüft (Namensvergleich
  bei `local()`, Stärke über die Achse der Schrift). Safari kennt `size-adjust` ab Version 17.
  Ältere Versionen zeigen Arial Bold in Originalgröße, das ist näher an Archivo als vorher.

## Der Sprung auf `/demo/` (behoben am 26.12.2026)

Beim Nachmessen auf der Live-Seite fiel `/demo/` auf: Chrome zählte dort beim Laden einen Sprung
von 0,2 bis 0,9. Mit der Schrift hatte das nichts zu tun, und für Besucher hat sich auf dem
Bildschirm nichts verschoben.

**Ursache.** `components/demo/BookingDemo.tsx` zeigt einen pulsierenden Platzhalter, bis die Skripte
gestartet sind, und setzt dann die Demo ein. React hat dabei das Element des Platzhalters
weiterverwendet und daraus den Umschalter „Restaurant / Kfz-Werkstatt“ gemacht. Chrome meldete als
alte Lage dieses Elements die linke obere Ecke des Bildschirms und als neue Lage den Umschalter,
also einen Sprung quer über die Seite. Der Grund liegt in der Puls-Animation: Ein Element mit
laufender Animation verortet Chrome intern getrennt vom Rest der Seite (im Quelltext von Chrome:
`NeedsPaintOffsetTranslation`). Fällt die Animation in demselben Schritt weg, in dem das Element
Größe und Inhalt wechselt, vergleicht die Messung zwei Lagen, die nicht zusammenpassen. Im Versuch
ohne Puls-Animation trat der Sprung nicht auf.

**Korrektur.** Der Platzhalter hat einen eigenen `key`. React entfernt ihn jetzt und setzt die Demo
neu ein, statt ihn umzubauen. Den `key` nicht entfernen. Aufbau und Aussehen sind gleich geblieben:
Das HTML des Abschnitts ist vor und nach dem Start der Skripte zeichengleich mit dem Stand davor,
die Aufnahmen am Handy und am Computer sind bildgleich.

**Gemessen.** Skripte um 0,6 Sekunden verzögert, 13 Breiten von 360 bis 1.920 Pixel: vorher 0,23
bis 0,91 an jeder Breite, auch im Handyformat, nachher an jeder Breite 0,00. Ohne Verzögerung hängt
es vom Zufall ab, ob das erste Bild vor oder nach dem Start der Skripte entsteht. Deshalb zeigte
die erste Messung den Sprung nur am Computer und die lokale Vorschau zeigte ihn gar nicht.

Nach dem Veröffentlichen (Commit `2622f6d`, live seit 26.12.2026, 18:46 Uhr) auf der Live-Seite
nachgemessen: an allen 13 Breiten 0,00, mit und ohne Verzögerung der Skripte. Vorher lag die
Live-Seite am Computer und am Tablet bei 0,23 bis 0,90. Mit verzögerten Skripten sind außerdem alle
70 Seiten des lokalen Baus gemessen: Keine weitere Seite hat einen Sprung dieser Art.

**Für neue Bausteine.** Ein Platzhalter mit Animation (`animate-pulse`, Drehen, Einblenden), der
beim Start der Seite durch Inhalt ersetzt wird, braucht einen eigenen `key`. Sonst baut React ihn
zum ersten Element des Inhalts um, und Chrome zählt einen Sprung, den niemand sieht. Nachmessen mit
`npm run kopf:messen -- --sprung --skripte --seiten=/demo/`.

## Wenn sich am Kopf etwas ändert

Neu messen, sobald sich im Seitenkopf Schrift, Stärke, Breite (`wdth`), Laufweite oder
Schriftgröße ändern oder Archivo durch eine andere Schrift ersetzt wird. Vorgehen:

1. Breite desselben Textes in Archivo und in der Ersatzschrift messen, über alle Seiten summiert.
   Das Verhältnis ist der Startwert für `size-adjust`.
2. Um diesen Wert herum mehrere Werte durchprobieren und mit `npm run kopf:messen` die Abweichungen
   zählen. Der Wert mit den wenigsten Abweichungen gilt, bei Gleichstand der mit den wenigsten
   Abweichungen an den Breiten echter Handys (iPhone: 375, 390, 393, 402, 430; Android: 360, 384,
   393, 412).
3. `ascent-override` = 87,8 geteilt durch `size-adjust`, `descent-override` = 21 geteilt durch
   `size-adjust` (bei einer anderen Schrift deren Werte).
4. Mit `--sprung` und mit `--sprung --skripte` prüfen, dass keine Seite über 0,1 liegt, und nach
   dem Veröffentlichen einmal mit `--basis=https://qontex.de` gegenmessen.

Die Klassen `kopf-titel`, `kopf-pfad` und `kopf-text` nicht entfernen, auch wenn sie in den Stilen
unscheinbar aussehen.
