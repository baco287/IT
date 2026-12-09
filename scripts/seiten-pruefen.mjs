/* Prüft alle Seiten in inhalte/seiten/ mit den Regeln aus lib/seiten-regeln.ts,
   ohne die ganze Website zu bauen. Aufruf: npm run seiten:pruefen
   Zeigt je Seite die Wortzahl und alle Fehler. Exit-Code 1 bei Fehlern. */
import { ladeSeiten, pruefkontext, regeln } from "./seo-pilot/gemeinsam.mjs";

const seiten = ladeSeiten();
let fehlerGesamt = 0;

for (const { datei, s } of seiten) {
  const fehler = regeln.pruefeSeite(s, pruefkontext(seiten.map((x) => x.s).filter((a) => a !== s)));
  if (`${s.slug}.json` !== datei) fehler.unshift(`Dateiname ${datei} passt nicht zum Slug „${s.slug}“.`);
  fehlerGesamt += fehler.length;
  console.log(`${fehler.length ? "✗" : "✓"} ${s.slug} (${s.art}, ${regeln.woerter(s)} Wörter)`);
  for (const f of fehler) console.log(`    ${f}`);
}

const bestand = regeln.pruefeBestand(seiten.map((x) => x.s));
for (const f of bestand) console.log(`✗ ${f}`);
fehlerGesamt += bestand.length;

console.log(`\n${seiten.length} Seiten, ${fehlerGesamt} Fehler.`);
process.exit(fehlerGesamt ? 1 : 0);
