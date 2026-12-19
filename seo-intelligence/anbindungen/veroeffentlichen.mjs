/* ==================================================================
   Freigegebene Seiten auf die Website bringen.

   „github“: legt inhalte/seiten/<slug>.json mit git auf main ab. Auf dem Server mit einem Schlüssel, der nur für
             dieses Repo gilt (SEO_GIT_SCHLUESSEL, Deploy Key), auf dem Mac mit der vorhandenen Anmeldung. Der Server
             von qontex.de holt main alle 5 Minuten und baut. Der Build prüft alle Regeln noch einmal und bricht bei
             Fehlern ab.
   „ordner“: schreibt in einen Ordner (nur für Tests, SEO_ZIELORDNER).
   „aus“:    es wird nichts veröffentlicht (Standard).
   ================================================================== */
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const REPO = "baco287/IT";
const VERSUCHE = 3;

const text = (seite) => `${JSON.stringify(seite, null, 2)}\n`;

function gitMit(umgebung) {
  const schluessel = umgebung.SEO_GIT_SCHLUESSEL;
  if (schluessel && !fs.existsSync(schluessel)) throw new Error(`SEO_GIT_SCHLUESSEL: Die Datei ${schluessel} gibt es nicht.`);
  const env = { PATH: umgebung.PATH ?? process.env.PATH, HOME: umgebung.HOME ?? os.homedir(), LC_ALL: "C", GIT_TERMINAL_PROMPT: "0" };
  if (schluessel)
    env.GIT_SSH_COMMAND = `ssh -F /dev/null -i "${schluessel}" -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=20 -o StrictHostKeyChecking=yes -o UserKnownHostsFile="${path.join(path.dirname(schluessel), "github-hosts")}"`;
  return {
    adresse: umgebung.SEO_GIT_ADRESSE || (schluessel ? `git@github.com:${REPO}.git` : `https://github.com/${REPO}.git`),
    git: (ordner, ...argumente) =>
      new Promise((gut, schlecht) =>
        execFile("git", ["-C", ordner, ...argumente], { env, timeout: 120_000, maxBuffer: 20 * 1024 * 1024 }, (e, aus, err) =>
          e ? schlecht(new Error(`git ${argumente[0]}: ${String(err || e.message).trim().slice(0, 400)}`)) : gut(aus)
        )
      ),
  };
}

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
  const { git, adresse } = gitMit(umgebung);

  /* Jedes Mal eine frische, kleine Arbeitskopie: nur der neueste Stand und nur der Ordner mit den Seiten */
  async function einmal(seite, ordner) {
    await git(ordner, "clone", "--quiet", "--depth=1", "--filter=blob:none", "--sparse", "--branch=main", adresse, ".");
    await git(ordner, "sparse-checkout", "set", "inhalte/seiten");
    const datei = path.join("inhalte/seiten", `${seite.slug}.json`);
    const ziel = path.join(ordner, datei);
    /* Zweiter Klick oder Wiederholung nach einem Abbruch: steht schon genau so da */
    if (fs.existsSync(ziel) && fs.readFileSync(ziel, "utf8") === text(seite)) return;
    fs.mkdirSync(path.dirname(ziel), { recursive: true });
    fs.writeFileSync(ziel, text(seite));
    await git(ordner, "add", "--", datei);
    await git(ordner, "-c", "user.name=SEO Center", "-c", "user.email=seo-center@qontex.de", "-c", "commit.gpgsign=false", "commit", "--quiet", "-m", `SEO Center: ${seite.titel}`);
    await git(ordner, "push", "--quiet", "origin", "HEAD:main");
  }

  return {
    name: "GitHub",
    async ablegen(seite) {
      if (!/^[a-z0-9-]+$/.test(seite.slug)) throw new Error(`„${seite.slug}“ ist keine gültige Adresse.`);
      for (let versuch = 1; ; versuch++) {
        const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "seo-veroeffentlichen-"));
        try {
          return await einmal(seite, ordner);
        } catch (e) {
          /* Jemand anderes war in der Zwischenzeit schneller: mit dem neuen Stand noch einmal */
          if (versuch >= VERSUCHE || !/rejected|non-fast-forward|fetch first/i.test(e.message)) throw e;
        } finally {
          fs.rmSync(ordner, { recursive: true, force: true });
        }
      }
    },
  };
}
