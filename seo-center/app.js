/* SEO Center: Oberfläche. Jeder Wert von außen läuft durch esc(), weil hier auch Titel fremder
   Websites und Suchbegriffe angezeigt werden. Adressen sind relativ (online unter /seo-center/). */
const $ = (s, el = document) => el.querySelector(s);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (z) => `&#${z.charCodeAt(0)};`);
const zahl = (n, stellen = 0) => (n === null || n === undefined ? "unbekannt" : new Intl.NumberFormat("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen }).format(n));
const geld = (n) => `${zahl(n, 2)} $`;
const tag = (iso) => (iso ? new Date(iso.length === 10 ? `${iso}T12:00:00` : iso).toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit", year: "numeric" }) : "");
const zeit = (iso) => (iso ? new Date(iso).toLocaleString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "");
/* Nur echte Webadressen werden anklickbar */
const link = (url, text) => (/^https?:\/\//i.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>` : esc(text));
const marke = (text, art = "") => `<span class="marke ${art}">${esc(text)}</span>`;

let ich = { name: "", rolle: "ansicht" };
const darf = (rolle) => ({ ansicht: 1, redaktion: 2, freigabe: 3 })[ich.rolle] >= ({ ansicht: 1, redaktion: 2, freigabe: 3 })[rolle];

async function api(pfad, daten) {
  const a = await fetch(pfad, daten === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json", "X-SEO-Center": "1" }, body: JSON.stringify(daten) });
  const d = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(d.fehler ?? `Fehler ${a.status}`);
  return d;
}

let uhr;
function melden(text, fehler = false) {
  const m = $("#meldung");
  m.textContent = text;
  m.className = `meldung${fehler ? " fehler" : ""}`;
  m.hidden = false;
  clearTimeout(uhr);
  uhr = setTimeout(() => (m.hidden = true), fehler ? 9000 : 4500);
}

/* ---------- Bausteine ---------- */

const tabelle = (kopf, zeilen, leer = "Noch keine Einträge.") =>
  zeilen.length
    ? `<div class="tabelle"><table><thead><tr>${kopf.map((h) => `<th${h.startsWith(">") ? ' class="rechts"' : ""}>${esc(h.replace(/^>/, ""))}</th>`).join("")}</tr></thead><tbody>${zeilen.join("")}</tbody></table></div>`
    : `<p class="leise">${esc(leer)}</p>`;
const td = (html, rechts = false) => `<td${rechts ? ' class="rechts zahl"' : ""}>${html}</td>`;
const feld = (titel, inhalt, rechts = "") => `<section class="feld"><div class="kopfzeile"><h2>${esc(titel)}</h2>${rechts}</div><div>${inhalt}</div></section>`;
const statusArt = { "Bereit zur Freigabe": "aktiv", Freigegeben: "gut", Geplant: "gut", Veröffentlicht: "gut", Abgelehnt: "schlecht", "Aktualisierung erforderlich": "warn", fertig: "gut", teilweise: "warn", fehler: "schlecht", abgebrochen: "schlecht", laeuft: "aktiv" };
const LAUFNAME = { taeglich: "Täglicher Lauf", woechentlich: "Wöchentlicher Lauf", monatlich: "Monatlicher Lauf", briefing: "Briefing", entwurf: "Entwurf", pruefung: "Prüfung" };
const STAND = { laeuft: "läuft", fertig: "fertig", teilweise: "mit Fehlern", fehler: "fehlgeschlagen", abgebrochen: "abgebrochen" };

const veraenderung = (a, b, aussage, einheit = "") =>
  !aussage ? "zu wenig Daten für einen Vergleich" : `${a - b >= 0 ? "+" : "−"}${zahl(Math.abs(a - b))}${einheit} zum Zeitraum davor`;
function marktWerte(name, m) {
  const ctr = m.jetzt.ctr === null ? "unbekannt" : `${zahl(m.jetzt.ctr * 100, 1)} %`;
  return `<div><dt>${esc(name)}: Impressionen</dt><dd>${zahl(m.jetzt.impressionen)}<small>${veraenderung(m.jetzt.impressionen, m.vorher.impressionen, m.aussagekraeftig)}</small></dd></div>
    <div><dt>${esc(name)}: Klicks</dt><dd>${zahl(m.jetzt.klicks)}<small>Klickrate ${ctr}, Position ${zahl(m.jetzt.position, 1)}</small></dd></div>`;
}

/* ---------- Bereiche ---------- */

const BEREICHE = {
  uebersicht: ["Übersicht", uebersicht],
  inhalte: ["Inhalte", inhalte],
  keywords: ["Suchbegriffe", keywords],
  berichte: ["Berichte", berichte],
  technik: ["Technik", technik],
  seiten: ["Website", seiten],
  agent: ["Agent", agent],
};

async function uebersicht() {
  const d = await api("api/si/uebersicht");
  laufband(d.laeuft);
  const g = d.google;
  const kritisch = d.technik.filter((t) => t.schwere === "kritisch");
  const tun = [
    ...d.warten.map((i) => `<li><span class="text">Entwurf lesen und entscheiden: <button class="wie-link" data-inhalt="${i.id}">${esc(i.titel)}</button></span>${marke("Bereit zur Freigabe", "aktiv")}</li>`),
    ...d.faellig.map((i) => `<li><span class="text">Geplant für ${tag(i.geplant_fuer)}, wartet auf „Veröffentlichen“: <button class="wie-link" data-inhalt="${i.id}">${esc(i.titel)}</button></span>${marke("fällig", "warn")}</li>`),
    ...kritisch.map((t) => `<li><span class="text">${esc(t.text)}</span>${marke("kritischer Fehler", "schlecht")}</li>`),
  ];
  return `
    ${feld("Das wartet auf Sie", tun.length ? `<ul class="liste">${tun.join("")}</ul>` : `<p class="leise">Nichts offen. Kein Entwurf wartet auf Freigabe, kein kritischer Fehler auf der Website.</p>`)}
    ${g
      ? `<section class="feld"><div class="kopfzeile"><h2>Google, ${tag(g.von)} bis ${tag(g.bis)}</h2><p class="leise">Quelle: Search Console</p></div>
         <dl class="werte">${marktWerte("Deutschland", g.DE)}${marktWerte("Österreich", g.AT)}<div><dt>Alle Länder: Klicks</dt><dd>${zahl(g.gesamt.jetzt.klicks)}<small>${zahl(g.gesamt.jetzt.impressionen)} Impressionen</small></dd></div>
         <div><dt>Anfragen, von Hand gezählt</dt><dd>${zahl(d.anfragen.DE + d.anfragen.AT)}<small>DE ${zahl(d.anfragen.DE)}, AT ${zahl(d.anfragen.AT)}, letzte 28 Tage</small></dd></div></dl>
         ${g.gesamt.aussagekraeftig ? "" : `<p class="leise">Unter ${zahl(d.mindestImpressionen)} Impressionen je Zeitraum wäre ein Vergleich Zufall. Deshalb steht hier noch kein Trend.</p>`}</section>
         <div class="zwei">${feld("Wonach gesucht wurde", tabelle(["Suchbegriff", ">Impr.", ">Klicks", ">Position"], g.anfragen.map((a) => `<tr>${td(esc(a.name))}${td(zahl(a.impressionen), true)}${td(zahl(a.klicks), true)}${td(zahl(a.position, 1), true)}</tr>`)) + `<p class="leise klein">Google blendet seltene Suchbegriffe aus, deshalb ist die Summe kleiner als oben.</p>`)}
         ${feld("Welche Seiten erscheinen", tabelle(["Seite", ">Impr.", ">Klicks", ">Position"], g.seiten.map((a) => `<tr>${td(link(`https://qontex.de${a.name}`, a.name))}${td(zahl(a.impressionen), true)}${td(zahl(a.klicks), true)}${td(zahl(a.position, 1), true)}</tr>`)))}</div>`
      : feld("Google", `<p class="leise">Noch keine Zahlen gespeichert. Sie kommen mit dem ersten täglichen Lauf (Bereich „Agent“).</p>`)}
    <div class="zwei">
      ${feld("Empfehlungen aus den Zahlen", d.empfehlungen.length ? `<ul class="liste">${d.empfehlungen.map((e) => `<li><span class="text"><b>${esc(e.titel)}</b><br><span class="leise">${esc(e.text)}${e.belege.impressionen ? ` Grundlage: ${zahl(e.belege.impressionen)} Impressionen, ${zahl(e.belege.klicks)} Klicks, Position ${zahl(e.belege.position, 1)}.` : ""}</span></span>${darf("redaktion") ? `<button class="knopf hell schmal" data-post="api/si/empfehlungen/${e.id}" data-daten='{"status":"erledigt"}'>Erledigt</button>` : ""}</li>`).join("")}</ul>` : `<p class="leise">Keine. Eine Empfehlung entsteht erst, wenn genug Zahlen dafür sprechen.</p>`)}
      ${feld("Verbindungen", `<ul class="liste">${d.anbindungen.map((a) => `<li><span class="text"><b>${esc(a.name)}</b><br><span class="leise">${esc(a.wofuer)}${a.verbunden ? "" : `. Fehlt: ${esc(a.fehlt)}`}</span></span>${marke(a.verbunden ? "verbunden" : "nicht verbunden", a.verbunden ? "gut" : "warn")}</li>`).join("")}</ul>`)}
    </div>
    ${darf("redaktion") ? feld("Anfrage eintragen", `<p class="leise">Ohne Namen und Kontaktdaten. So lässt sich später sehen, aus welchem Land und über welche Leistung Anfragen kommen.</p>
      <form data-form="api/si/anfragen"><label>Datum<input type="date" name="datum" required></label><label>Land<select name="markt"><option value="DE">Deutschland</option><option value="AT">Österreich</option><option value="andere">anderes</option></select></label>
      <label>Weg<select name="weg"><option>Formular</option><option>Telefon</option><option>WhatsApp</option><option>E-Mail</option></select></label><label>Leistung<input name="leistung" maxlength="80"></label><button class="knopf">Eintragen</button></form>`) : ""}`;
}

async function inhalte(id) {
  if (id) return inhaltEinzeln(id);
  const d = await api("api/si/inhalte");
  const gruppen = ["Bereit zur Freigabe", "Freigegeben", "Geplant", "Aktualisierung erforderlich", "Qualitätsprüfung", "In Bearbeitung", "Briefing", "Recherche", "Idee", "Veröffentlicht", "Abgelehnt"];
  const teile = gruppen
    .map((s) => [s, d.inhalte.filter((i) => i.status === s)])
    .filter(([, l]) => l.length)
    .map(([s, l]) =>
      feld(`${s} (${l.length})`, tabelle(["Titel", "Suchbegriff", "Art", ">Punkte", ">Fassung", "Geändert"], l.map((i) => `<tr>${td(`<button class="wie-link" data-inhalt="${i.id}">${esc(i.titel)}</button>${i.geplant_fuer ? `<br><span class="leise">geplant für ${tag(i.geplant_fuer)}</span>` : ""}${i.pfad ? `<br>${link(`https://qontex.de${i.pfad}`, i.pfad)}` : ""}`)}${td(esc(i.begriff ?? ""))}${td(i.art === "ratgeber" ? "Ratgeber" : "Landingpage")}${td(i.punkte === null ? "" : zahl(i.punkte), true)}${td(i.version ?? "", true)}${td(zeit(i.geaendert))}</tr>`)))
    );
  return teile.join("") || feld("Inhalte", `<p class="leise">Noch keine Inhalte. Unter „Suchbegriffe“ wird aus einem Begriff eine Idee, oder der wöchentliche Lauf legt welche an.</p>`);
}

const entwurfHtml = (s) => `<div class="entwurf">
  <div class="google"><b>${esc(s.seitentitel)} | QonteX</b><p class="leise">${esc(s.beschreibung)}</p></div>
  <h3>${esc(s.titel)}</h3><p>${esc(s.einleitung)}</p>
  ${s.antwort ? `<p class="kasten"><b>Kurz beantwortet.</b> ${esc(s.antwort)}</p>` : ""}
  ${(s.abschnitte ?? []).map((a) => `<h4>${esc(a.ueberschrift)}</h4>${(a.absaetze ?? []).map((p) => `<p>${esc(p)}</p>`).join("")}${a.punkte?.length ? `<ul>${a.punkte.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}`).join("")}
  ${s.checkliste ? `<h4>${esc(s.checkliste.titel)}</h4><ul>${s.checkliste.punkte.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
  <h4>Häufige Fragen</h4>${(s.fragen ?? []).map((f) => `<p><b>${esc(f.frage)}</b><br>${esc(f.antwort)}</p>`).join("")}
  <p class="leise">Notizzettel im Kopf: „${esc(s.zettel?.hand)}“ wird zu „${esc(s.zettel?.zeile)}“ (${esc(s.zettel?.stand)})</p></div>`;

/* Leere Vorlage für Texte von Hand. Suchbegriff, Bereich, Leistung und Datum ergänzt der Server. */
const VORLAGE = {
  titel: "", seitentitel: "", beschreibung: "", kurz: "", einleitung: "", antwort: "",
  zettel: { hand: "", zeile: "", stand: "" },
  abschnitte: [1, 2, 3].map(() => ({ ueberschrift: "", absaetze: [""] })),
  fragen: [1, 2, 3].map(() => ({ frage: "", antwort: "" })),
  verwandt: [],
};

async function inhaltEinzeln(id) {
  const d = await api(`api/si/inhalte/${id}`);
  const i = d.inhalt;
  const f = d.fassung;
  const p = d.pruefbericht;
  const post = (text, weg, art = "", daten = {}, frage = "") => `<button class="knopf ${art}" data-post="api/si/inhalte/${id}/${weg}" data-daten='${esc(JSON.stringify(daten))}'${frage ? ` data-frage="${esc(frage)}"` : ""}>${esc(text)}</button>`;
  const r = darf("redaktion");
  const fg = darf("freigabe");
  const aktionen = {
    Idee: r && post("Briefing schreiben lassen", "briefing"),
    Recherche: r && post("Briefing schreiben lassen", "briefing"),
    Briefing: r && post("Text schreiben lassen", "schreiben"),
    "In Bearbeitung": r && (f ? post("Prüfen", "pruefen") : "") + post(f ? "Überarbeiten lassen" : "Text schreiben lassen", "schreiben", "hell"),
    Qualitätsprüfung: r && post("Noch einmal prüfen", "pruefen"),
    "Bereit zur Freigabe": (fg ? post(`Fassung ${f?.version} freigeben`, "freigeben", "", { version: f?.version }, "Haben Sie den ganzen Text gelesen? Mit der Freigabe darf genau diese Fassung auf die Website.") : "") + (r ? post("Zurück in Bearbeitung", "zurueck", "hell") : ""),
    Freigegeben: (fg ? post("Jetzt veröffentlichen", "veroeffentlichen", "", {}, "Die Seite geht danach online auf qontex.de. Veröffentlichen?") : "") + (r ? post("Zurück in Bearbeitung", "zurueck", "hell") : ""),
    Geplant: (fg ? post("Jetzt veröffentlichen", "veroeffentlichen", "", {}, "Die Seite geht danach online auf qontex.de. Veröffentlichen?") : "") + (r ? post("Zurück in Bearbeitung", "zurueck", "hell") : ""),
    Veröffentlicht: r && post("Muss aktualisiert werden", "wieder", "hell"),
    "Aktualisierung erforderlich": r && post("Überarbeiten lassen", "schreiben"),
    Abgelehnt: r && post("Wieder aufnehmen", "wieder", "hell"),
  }[i.status];
  const ablehnen = fg && !["Veröffentlicht", "Abgelehnt", "Aktualisierung erforderlich"].includes(i.status) ? post("Ablehnen", "ablehnen", "rot", {}, "Diesen Inhalt ablehnen? Der Suchbegriff wird verworfen.") : "";
  return `<p><button class="wie-link" data-ziel="inhalte">Alle Inhalte</button></p>
  <section class="feld"><div class="kopfzeile"><h2>${esc(i.titel)}</h2>${marke(i.status, statusArt[i.status])}</div>
    <p class="leise">${i.art === "ratgeber" ? "Ratgeber" : "Landingpage"}${d.suchbegriff ? `, Suchbegriff „${esc(d.suchbegriff.begriff)}“` : ""}${i.angebot ? `, gehört zu ${esc(i.angebot)}` : ""}${i.geplant_fuer ? `, geplant für ${tag(i.geplant_fuer)}` : ""}${i.pfad ? `, online: ${link(`https://qontex.de${i.pfad}`, i.pfad)}` : ""}</p>
    <div class="knoepfe">${aktionen || ""}${ablehnen}</div>
    ${i.status === "Freigegeben" && fg ? `<form data-form="api/si/inhalte/${id}/planen"><label>Oder für später planen<input type="date" name="tag" required></label><button class="knopf hell">Planen</button></form>` : ""}</section>
  <div class="seite-mit-rand"><div>
    ${f ? feld(`Text, Fassung ${f.version}`, entwurfHtml(f.daten), `<span class="leise">${zahl(f.woerter)} Wörter, ${esc(f.von)}, ${zeit(f.zeit)}</span>`) : ""}
    ${r && !["Veröffentlicht", "Abgelehnt"].includes(i.status) ? feld("Text von Hand ändern", `<details><summary>Als Datei bearbeiten</summary><form data-form="api/si/inhalte/${id}/text" data-json="daten"><label class="breit">Aufbau wie in inhalte/seiten/*.json<textarea class="json" name="daten" required spellcheck="false">${esc(JSON.stringify(f?.daten ?? VORLAGE, null, 2))}</textarea></label><label class="breit">Was wurde geändert?<input name="grund" maxlength="200"></label><button class="knopf">Als neue Fassung speichern</button></form></details>`) : ""}
  </div><div>
    ${p ? feld("Qualitätsprüfung", `<div class="stufen">${p.kritisch.length ? `<div class="kasten schlecht"><h3>${p.kritisch.length} kritische Punkte</h3><ul class="punkte">${p.kritisch.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : `<div class="kasten gut"><h3>Bestanden</h3><p>Keine kritischen Punkte. Das ersetzt nicht das Lesen vor der Freigabe.</p></div>`}${p.hinweise.length ? `<div class="kasten warn"><h3>Hinweise</h3><ul class="punkte">${p.hinweise.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}${p.faktencheck ? `<details><summary>Faktencheck, ${p.faktencheck.aussagen.length} Aussagen</summary><ul class="punkte">${p.faktencheck.aussagen.map((a) => `<li>${marke(a.urteil, { belegt: "gut", unbelegt: "warn", falsch: "schlecht" }[a.urteil])} ${esc(a.text)} <span class="leise">${esc(a.begruendung)}</span></li>`).join("")}</ul></details>` : ""}</div>`, `<span class="leise">${zeit(p.zeit)}</span>`) : f ? feld("Qualitätsprüfung", `<p class="leise">Diese Fassung ist noch nicht geprüft.</p>`) : ""}
    ${r && f && ["In Bearbeitung", "Bereit zur Freigabe", "Aktualisierung erforderlich"].includes(i.status) ? feld("Änderung wünschen", `<form data-form="api/si/inhalte/${id}/schreiben"><label class="breit">Was soll anders werden?<textarea name="wunsch" required maxlength="1500"></textarea></label><button class="knopf hell">Überarbeiten lassen</button></form>`) : ""}
    ${d.quellen.length ? feld("Quellen", `<ul class="liste">${d.quellen.map((q) => `<li><span class="text">${link(q.url, q.titel)}<br><span class="leise">${esc(q.herausgeber)}, abgerufen ${tag(q.abgerufen)}</span></span>${q.erreichbar === null ? "" : marke(q.erreichbar ? "erreichbar" : "selbst öffnen", q.erreichbar ? "gut" : "warn")}</li>`).join("")}</ul>`) : ""}
    ${d.briefing ? feld("Briefing", `<div class="stufen"><p><b>Suchfrage:</b> ${esc(d.briefing.daten.suchfrage)}</p><p><b>Eigener Nutzen:</b> ${esc(d.briefing.daten.eigenerNutzen)}</p><ul class="punkte">${(d.briefing.daten.gliederung ?? []).map((g) => `<li><b>${esc(g.ueberschrift)}</b> ${esc(g.inhalt)}</li>`).join("")}</ul>${d.briefing.daten.belegeNoetig?.length ? `<div class="kasten warn"><h3>Dafür braucht es eine Quelle</h3><ul class="punkte">${d.briefing.daten.belegeNoetig.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}${(d.briefing.daten.belege ?? []).map((q) => `<p class="leise">Beleg: ${link(q.url, q.titel)}</p>`).join("")}</div>${r ? `<details><summary>Geprüfte Quelle hinzufügen</summary><form data-form="api/si/inhalte/${id}/beleg"><label>Titel<input name="titel" required maxlength="160"></label><label>Herausgeber<input name="herausgeber" required maxlength="100"></label><label class="breit">Adresse<input type="url" name="url" required pattern="https://.*"></label><label class="breit">Was steht dort?<textarea name="aussage" required maxlength="600"></textarea></label><button class="knopf hell">Hinzufügen</button></form></details>` : ""}`, `<span class="leise">Fassung ${d.briefing.version}</span>`) : ""}
    ${feld("Verlauf", `<ul class="liste">${d.verlauf.map((v) => `<li><span class="text">${v.von ? `${esc(v.von)} → ` : ""}<b>${esc(v.nach)}</b>${v.grund ? `<br><span class="leise">${esc(v.grund)}</span>` : ""}</span><span class="leise">${esc(v.wer)}, ${zeit(v.zeit)}</span></li>`).join("")}</ul>${d.versionen.length > 1 ? `<details><summary>Alle ${d.versionen.length} Fassungen</summary><ul class="liste">${d.versionen.map((v) => `<li><span class="text">Fassung ${v.version}: ${esc(v.grund)}</span><button class="wie-link" data-fassung="${v.version}" data-von="${id}">ansehen</button></li>`).join("")}</ul></details>` : ""}`)}
  </div></div>`;
}

const ABSICHT = { kauf: "will beauftragen", vergleich: "vergleicht", information: "informiert sich", marke: "sucht QonteX", unbekannt: "unbekannt" };
async function keywords() {
  const d = await api("api/si/keywords");
  const summe = Object.values(d.gewichte).reduce((a, b) => a + b, 0);
  const NAME = { kaufabsicht: "Kaufabsicht", relevanz: "Passt zu QonteX", nachfrage: "Nachfrage", luecke: "Lücke auf der Website", wettbewerb: "Wettbewerb", aufwand: "Aufwand" };
  const zeile = (k) => {
    const werte = k.messwerte.filter((m) => m.art !== "klicks").map((m) => `${{ impressionen: "Impressionen", position: "Position", suchvolumen: "Suchvolumen", schwierigkeit: "Schwierigkeit" }[m.art]} ${m.markt}: ${zahl(m.wert, m.art === "position" ? 1 : 0)} (${m.quelle})`);
    const aktion = !darf("redaktion") ? "" : k.inhalt_id ? `<button class="wie-link" data-inhalt="${k.inhalt_id}">${esc(k.inhalt_status)}</button>` : k.status === "offen" ? `<div class="knoepfe">${k.ziel_art ? `<button class="knopf hell schmal" data-post="api/si/keywords/${k.id}/idee" data-weiter="inhalt">Als Idee anlegen</button>` : ""}<button class="wie-link" data-post="api/si/keywords/${k.id}" data-daten='{"status":"verworfen"}'>verwerfen</button></div>` : k.status === "verworfen" ? `<button class="wie-link" data-post="api/si/keywords/${k.id}" data-daten='{"status":"offen"}'>wieder öffnen</button>` : "";
    return `<tr>${td(`<b>${esc(k.begriff)}</b><br><span class="leise">${esc(ABSICHT[k.absicht])}, ${esc(k.herkunft)}</span>${k.ueberschneidung ? `<br>${marke("schon bedient", "gut")} ${link(`https://qontex.de${k.ueberschneidung.pfad}`, k.ueberschneidung.pfad)}` : ""}`)}
      ${td(k.punkte === null ? "unbewertet" : `<span class="balken"><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect width="${k.punkte}" height="10" fill="#0b63c4"/></svg></span>${zahl(k.punkte)}<br><span class="leise">Datenlage ${zahl(k.datenlage)}\u00a0%</span>`)}
      ${td(`${werte.length ? esc(werte.join("; ")) : marke("unbekannt", "warn")}${k.bewertung ? `<details><summary class="klein">So kommen die Punkte zustande</summary><ul class="punkte klein">${Object.entries(k.bewertung).map(([n, b]) => `<li>${esc(NAME[n])} (Gewicht ${zahl((d.gewichte[n] / summe) * 100)} %): ${b.wert === null ? "<b>unbekannt, zählt nicht mit</b>" : `${zahl(b.wert * 100)} von 100`}, ${esc(b.text)} <span class="leise">[${esc(b.herkunft)}]</span></li>`).join("")}</ul></details>` : ""}`)}
      ${td(esc(d.angebote.find((a) => a.pfad === k.angebot)?.name ?? "keine"))}${td(aktion)}</tr>`;
  };
  const gruppe = (titel, status) => {
    const l = d.keywords.filter((k) => k.status === status);
    return l.length ? feld(`${titel} (${l.length})`, tabelle(["Suchbegriff", "Punkte", "Messwerte", "Leistung", ""], l.map(zeile))) : "";
  };
  return `${feld("So werden Suchbegriffe bewertet", `<p class="leise">Punkte sind eine Rechenregel, keine Vorhersage. Fehlt ein Messwert, steht dort „unbekannt“ und er zählt nicht mit. „Datenlage“ zeigt, wie viel der Bewertung bekannt ist. Sortiert wird nach Punkten mal Datenlage.</p>`)}
    ${darf("redaktion") ? feld("Suchbegriff hinzufügen", `<form data-form="api/si/keywords"><label>Suchbegriff<input name="begriff" required maxlength="120"></label><label>Daraus wird<select name="ziel_art"><option value="ratgeber">Ratgeber</option><option value="landingpage">Landingpage</option></select></label>
      <label>Gehört zu<select name="angebot"><option value="">keiner Leistung</option>${d.angebote.map((a) => `<option value="${esc(a.pfad)}">${esc(a.name)}</option>`).join("")}</select></label><label>Bereich im Ratgeber<select name="kategorie"><option value="">offen</option>${Object.entries(d.kategorien).map(([s, n]) => `<option value="${esc(s)}">${esc(n)}</option>`).join("")}</select></label>
      <label class="breit">Worauf soll die Seite eingehen?<textarea name="hinweis" maxlength="600"></textarea></label><button class="knopf">Hinzufügen</button></form>`) : ""}
    ${gruppe("Offen", "offen")}${gruppe("In Arbeit", "in-arbeit")}${gruppe("Schon bedient", "abgedeckt")}${gruppe("Verworfen", "verworfen")}
    ${d.keywords.length ? "" : feld("Suchbegriffe", `<p class="leise">Noch keine. Der wöchentliche Lauf liest die Themenliste und die Search Console ein.</p>`)}`;
}

async function berichte() {
  const d = await api("api/si/berichte");
  if (!d.berichte.length) return feld("Berichte", `<p class="leise">Noch kein Bericht. Der erste entsteht mit dem wöchentlichen Lauf.</p>`);
  return d.berichte
    .map((b, n) => {
      const v = b.daten.vergleich;
      const inhalt = `<dl class="werte">${marktWerte("Deutschland", v.DE)}${marktWerte("Österreich", v.AT)}</dl>
        <div class="zwei"><div>${tabelle(["Seite", ">Impr.", ">Klicks", ">Position"], v.seiten.slice(0, 10).map((s) => `<tr>${td(esc(s.name))}${td(zahl(s.impressionen), true)}${td(zahl(s.klicks), true)}${td(zahl(s.position, 1), true)}</tr>`))}</div>
        <ul class="punkte"><li>${b.daten.veroeffentlicht.length ? `Neu online: ${b.daten.veroeffentlicht.map((x) => esc(x.titel)).join(", ")}` : "Keine neue Seite in diesem Zeitraum."}</li><li>${zahl(b.daten.warten)} Entwürfe warteten auf Freigabe.</li><li>Technik: ${zahl(b.daten.technik.kritisch)} kritische Fehler offen, ${zahl(b.daten.technik.behoben)} Befunde behoben.</li><li>Anfragen (${esc(b.daten.anfragen.herkunft)}): DE ${zahl(b.daten.anfragen.DE)}, AT ${zahl(b.daten.anfragen.AT)}.</li><li>Kosten im Monat: ${geld(b.daten.kosten.monat)} von ${geld(b.daten.kosten.limit.jeMonat)}.</li></ul></div>`;
      return `<section class="feld"><details${n === 0 ? " open" : ""}><summary>${b.art === "woche" ? "Wochenbericht" : "Monatsbericht"} ${tag(b.von)} bis ${tag(b.bis)}</summary><div class="stufen">${inhalt}</div></details></section>`;
    })
    .join("");
}

async function technik() {
  const [p, u, l] = await Promise.all([api("api/pruefung"), api("api/si/uebersicht"), api("api/laeufe").catch((e) => ({ laeufe: [], fehler: e.message }))]);
  const b = p.pruefung;
  const liste = (x, leer) => (x.length ? `<ul class="punkte">${x.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : `<p class="leise">${leer}</p>`);
  return `${feld("Live-Seite", b ? `<div class="stufen"><p class="leise">Geprüft ${zeit(b.zeit)}: ${zahl(b.seiten.length)} Seiten und ${zahl(b.linkziele)} interne Linkziele.</p><div class="kasten ${b.kritisch.length ? "schlecht" : "gut"}"><h3>Kritische Fehler: ${b.kritisch.length}</h3>${liste(b.kritisch, "Keine.")}</div><div><h3 class="klein">Hinweise: ${b.hinweise.length}</h3>${liste(b.hinweise, "Keine.")}</div>
      <details><summary>Alle Seiten mit Titel</summary>${tabelle(["Seite", "Titel bei Google", ">Zeichen Titel", ">Zeichen Beschreibung"], b.seiten.map((s) => `<tr>${td(link(`https://qontex.de${s.pfad}`, s.pfad))}${td(esc(s.titel))}${td((s.titel ?? "").length, true)}${td((s.beschreibung ?? "").length, true)}</tr>`))}</details></div>` : `<p class="leise">Hier noch nicht geprüft.</p>`, darf("redaktion") ? `<button class="knopf schmal" data-post="api/pruefen" data-wartet="Prüft die Live-Seite …">Jetzt prüfen</button>` : "")}
    ${feld("Befunde des Agenten", u.technik.length ? `<ul class="liste">${u.technik.map((t) => `<li><span class="text">${esc(t.text)}</span><span>${marke(t.schwere, t.schwere === "kritisch" ? "schlecht" : "warn")} <span class="leise">seit ${tag(t.zuerst)}</span></span></li>`).join("")}</ul>` : `<p class="leise">Nichts offen.</p>`)}
    ${feld("Prüfung bei GitHub", l.fehler ? `<p class="leise">${esc(l.fehler)}</p>` : tabelle(["Wann", "Ergebnis", ""], l.laeufe.slice(0, 10).map((x) => `<tr>${td(zeit(x.createdAt))}${td(x.status !== "completed" ? marke("läuft", "aktiv") : marke(x.conclusion === "success" ? "in Ordnung" : "Fehler", x.conclusion === "success" ? "gut" : "schlecht"))}${td(link(x.url, "ansehen"))}</tr>`), "Noch keine Läufe."), l.naechsterLauf ? `<span class="leise">nächster: ${zeit(l.naechsterLauf)}</span>` : "")}`;
}

async function seiten() {
  const { seiten: s } = await api("api/seiten");
  return feld(`Ratgeber und Landingpages online (${s.length})`, tabelle(["Titel", "Suchbegriff", "Art", "Datum", "Von", ">Wörter"], s.map((x) => `<tr>${td(`${link(x.url, x.titel)}<br><span class="leise">${esc(x.pfad)}</span>`)}${td(esc(x.suchbegriff))}${td(x.art === "ratgeber" ? "Ratgeber" : "Landingpage")}${td(tag(x.veroeffentlicht))}${td(x.quelle === "autopilot" ? "Agent" : "Redaktion")}${td(zahl(x.woerter), true)}</tr>`)), `<span class="leise">Stand auf GitHub (main)</span>`);
}

async function agent() {
  const d = await api("api/si/agent");
  laufband(d.laeuft);
  const start = (art, text) => `<li><span class="text"><b>${LAUFNAME[art]}</b><br><span class="leise">${text} ${d.zeitplanAktiv ? `Nächster Termin: ${zeit(d.naechste[art])}.` : "Zeitplan ist noch nicht eingeschaltet."}</span></span>${darf("redaktion") ? `<button class="knopf hell schmal" data-post="api/si/lauf" data-daten='{"art":"${art}"}' ${d.laeuft ? "disabled" : ""}>Jetzt starten</button>` : ""}</li>`;
  return `<dl class="werte"><div><dt>Kosten heute</dt><dd>${geld(d.kosten.tag)}<small>Limit ${geld(d.kosten.limit.jeTag)}</small></dd></div><div><dt>Kosten diesen Monat</dt><dd>${geld(d.kosten.monat)}<small>Limit ${geld(d.kosten.limit.jeMonat)}</small></dd></div><div><dt>Limit je Lauf</dt><dd>${geld(d.kosten.limit.jeLauf)}<small>danach hört der Lauf auf</small></dd></div></dl>
    <div class="zwei">${feld("Läufe starten", `<ul class="liste">${start("taeglich", "Google-Zahlen, Live-Seite, geplante Seiten.")}${start("woechentlich", "Suchbegriffe, Wettbewerb, Ideen, Entwürfe, Bericht.")}${start("monatlich", "Ladezeiten, alte Seiten, neue Themen, Bericht.")}</ul>`)}
    ${feld("Module", `<ul class="liste">${d.module.map((m) => `<li><span class="text"><b>${esc(m.name)}</b><br><span class="leise">${esc(m.was)}${m.zuletzt ? `. Zuletzt: ${esc(m.zuletzt.text)}` : ""}</span></span><span class="leise">${m.zuletzt ? zeit(m.zuletzt.zeit) : "noch nie"}</span></li>`).join("")}</ul>`)}</div>
    ${feld("Protokoll", tabelle(["Lauf", "Start", "Dauer", "Ausgelöst von", "Ergebnis", ">Kosten"], d.laeufe.map((l) => `<tr>${td(`<button class="wie-link" data-lauf="${l.id}">${esc(LAUFNAME[l.art] ?? l.art)}</button><div data-protokoll="${l.id}" hidden></div>`)}${td(zeit(l.start))}${td(l.ende ? `${zahl((new Date(l.ende) - new Date(l.start)) / 1000)} s` : "")}${td(esc(l.ausloeser))}${td(marke(STAND[l.status], statusArt[l.status]))}${td(geld(l.dollar), true)}</tr>`), "Noch kein Lauf."))}
    ${feld("Verbrauch der letzten 30 Tage", tabelle(["Aufgabe", "Dienst", ">Anfragen", ">Eingabe", ">Ausgabe", ">Kosten"], d.verbrauch.map((v) => `<tr>${td(esc(v.modul))}${td(`${esc(v.dienst)}, ${esc(v.modell)}`)}${td(zahl(v.n), true)}${td(zahl(v.eingabe), true)}${td(zahl(v.ausgabe), true)}${td(geld(v.dollar), true)}</tr>`), "Noch kein Verbrauch."))}`;
}

/* ---------- Anzeigen und Reagieren ---------- */

const ort = () => {
  const [bereich, id] = location.hash.slice(1).split("/");
  return { bereich: BEREICHE[bereich] ? bereich : "uebersicht", id: /^\d+$/.test(id ?? "") ? id : null };
};

let reihe = 0;
async function zeigen({ ruhig = false } = {}) {
  const { bereich, id } = ort();
  const nr = ++reihe;
  document.querySelectorAll("#reiter button").forEach((b) => (b.dataset.ziel === bereich ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current")));
  /* Am Handy ist die Leiste breiter als der Bildschirm: den gewählten Reiter ins Bild holen */
  const reiter = $("#reiter [aria-current]");
  for (let el = reiter?.parentElement; el && el !== document.body; el = el.parentElement)
    if (el.scrollWidth > el.clientWidth) el.scrollLeft = reiter.offsetLeft - (el.clientWidth - reiter.offsetWidth) / 2;
  if (!ruhig) $("#inhalt").innerHTML = `<p class="leise">Lädt …</p>`;
  try {
    const html = await BEREICHE[bereich][1](id);
    if (nr === reihe) $("#inhalt").innerHTML = html;
  } catch (e) {
    if (nr === reihe) $("#inhalt").innerHTML = feld("Das hat nicht geklappt", `<p>${esc(e.message)}</p>`);
  }
}

let takt;
function laufband(an) {
  $("#laufband").hidden = !an;
  clearInterval(takt);
  if (!an) return;
  takt = setInterval(async () => {
    const { laeuft } = await api("api/si/agent").catch(() => ({ laeuft: true }));
    if (laeuft) return;
    laufband(false);
    melden("Der Agent ist fertig.");
    /* Wer gerade tippt, verliert seinen Text nicht */
    if (!document.activeElement?.closest("form")) zeigen({ ruhig: true });
  }, 2500);
}

async function senden(pfad, daten, weiter) {
  const a = await api(pfad, daten);
  if (a.gestartet) {
    laufband(true);
    return melden("Gestartet. Das dauert einen Moment.");
  }
  melden(a.pfad ? `Online in wenigen Minuten: ${a.pfad}` : "Gespeichert.");
  if (weiter === "inhalt" && a.id) return void (location.hash = `inhalte/${a.id}`);
  await zeigen({ ruhig: true });
}

document.addEventListener("click", async (e) => {
  const k = e.target.closest("button");
  if (!k) return;
  const { ziel, inhalt, post, daten, frage, weiter, wartet, lauf, fassung, von } = k.dataset;
  try {
    if (ziel) location.hash = ziel;
    else if (inhalt) location.hash = `inhalte/${inhalt}`;
    else if (lauf) {
      const el = $(`[data-protokoll="${lauf}"]`);
      if (el.hidden) {
        const { protokoll } = await api(`api/si/laeufe/${lauf}`);
        el.innerHTML = `<ul class="punkte klein">${protokoll.map((p) => `<li>${p.stufe === "info" ? "" : marke(p.stufe, p.stufe === "fehler" ? "schlecht" : "warn")} <b>${esc(p.modul)}:</b> ${esc(p.text)}</li>`).join("") || "<li>Keine Einträge.</li>"}</ul>`;
      }
      el.hidden = !el.hidden;
    } else if (fassung) {
      const v = await api(`api/si/inhalte/${von}/fassung/${fassung}`);
      $(".entwurf").outerHTML = `<p class="kasten warn">Sie sehen Fassung ${esc(v.version)} vom ${zeit(v.zeit)}, nicht die neueste.</p>${entwurfHtml(v.daten)}`;
      scrollTo({ top: 0 });
    } else if (post) {
      if (frage && !confirm(frage)) return;
      k.disabled = true;
      if (wartet) melden(wartet);
      await senden(post, JSON.parse(daten || "{}"), weiter);
    }
  } catch (f) {
    melden(f.message, true);
  } finally {
    if (k.isConnected) k.disabled = false;
  }
});

document.addEventListener("submit", async (e) => {
  const f = e.target.closest("[data-form]");
  if (!f) return;
  e.preventDefault();
  const knopf = $("button:not([type=button])", f);
  knopf.disabled = true;
  try {
    const d = Object.fromEntries(new FormData(f));
    if (f.dataset.json) {
      try {
        d[f.dataset.json] = JSON.parse(d[f.dataset.json]);
      } catch {
        throw new Error("Der Text ist kein gültiges JSON. Meist fehlt ein Komma oder ein Anführungszeichen.");
      }
    }
    if (f.contains(document.activeElement)) document.activeElement.blur();
    await senden(f.dataset.form, d);
  } catch (x) {
    melden(x.message, true);
  } finally {
    if (knopf.isConnected) knopf.disabled = false;
  }
});

addEventListener("hashchange", async () => {
  await zeigen();
  scrollTo({ top: 0 });
  $("#inhalt").focus({ preventScroll: true });
});

$("#reiter").innerHTML = Object.entries(BEREICHE).map(([s, [name]]) => `<button type="button" data-ziel="${s}">${esc(name)}</button>`).join("");
ich = await api("api/info").catch(() => ich);
$("#wer").textContent = ich.rolle === "ansicht" ? "Nur Ansicht" : `${ich.name}, ${{ redaktion: "Redaktion", freigabe: "darf freigeben" }[ich.rolle]}`;
await zeigen();
