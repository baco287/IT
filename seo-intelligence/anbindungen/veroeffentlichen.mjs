/* ==================================================================
   Freigegebene Seiten auf die Website bringen.

   „github“: legt inhalte/seiten/<slug>.json auf main ab (über den Befehl „gh“, auf dem
             Server mit GH_TOKEN). Der Server von qontex.de holt main alle 5 Minuten und
             baut. Der Build prüft alle Regeln noch einmal und bricht bei Fehlern ab.
   „ordner“: schreibt in einen Ordner (nur für Tests, SEO_ZIELORDNER).
   „aus“:    es wird nichts veröffentlicht (Standard).
   ================================================================== */
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const REPO = "baco287/IT";

const gh = (argumente, eingabe) =>
  new Promise((gut, schlecht) => {
    const kind = execFile("gh", argumente, { maxBuffer: 20 * 1024 * 1024, timeout: 60_000 }, (e, aus, err) =>
      e ? schlecht(Object.assign(new Error(String(err || e.message).trim().slice(0, 400)), { stderr: err })) : gut(aus)
    );
    if (eingabe !== undefined) kind.stdin.end(eingabe);
  });

const text = (seite) => `${JSON.stringify(seite, null, 2)}\n`;

export function veroeffentlicher(einstellungen, umgebung = process.env) {
  if (einstellungen.veroeffentlichung === "ordner") {
    const ordner = umgebung.SEO_ZIELORDNER;
    if (!ordner) throw new Error("SEO_ZIELORDNER fehlt.");
    return {
      name: "Testordner",
      async ablegen(seite) {
        fs.mkdirSync(ordner, { recursive: true });
        fs.writeFileSync(path.join(ordner, `${seite.slug}.json`), text(seite));
      },
    };
  }
  if (einstellungen.veroeffentlichung !== "github") return null;
  return {
    name: "GitHub",
    async ablegen(seite) {
      const pfad = `repos/${REPO}/contents/inhalte/seiten/${seite.slug}.json`;
      const alt = await gh(["api", `${pfad}?ref=main`]).then(JSON.parse, (e) => {
        if (/404/.test(String(e.stderr))) return null;
        throw e;
      });
      const inhalt = Buffer.from(text(seite)).toString("base64");
      /* Zweiter Klick oder Wiederholung nach einem Abbruch: steht schon genau so da */
      if (alt && alt.content.replace(/\s/g, "") === inhalt) return;
      await gh(
        ["api", "-X", "PUT", pfad, "--input", "-"],
        JSON.stringify({ message: `SEO Center: ${seite.titel}`, content: inhalt, branch: "main", ...(alt ? { sha: alt.sha } : {}) })
      );
    },
  };
}
