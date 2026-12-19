/* Veröffentlichen über git: gegen ein Repo in einem Testordner, ohne Netz und ohne echten Schlüssel. */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { veroeffentlicher } from "../anbindungen/veroeffentlichen.mjs";

const git = (ordner, ...a) => execFileSync("git", ["-C", ordner, "-c", "user.name=Test", "-c", "user.email=test@example.org", "-c", "commit.gpgsign=false", ...a], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

function testRepo() {
  const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "seo-git-"));
  const [arbeit, ziel] = [path.join(ordner, "arbeit"), path.join(ordner, "ziel.git")];
  fs.mkdirSync(path.join(arbeit, "inhalte/seiten"), { recursive: true });
  fs.mkdirSync(path.join(arbeit, "app"));
  fs.writeFileSync(path.join(arbeit, "inhalte/seiten/alt.json"), "{}\n");
  fs.writeFileSync(path.join(arbeit, "app/page.tsx"), "bleibt\n");
  git(arbeit, "init", "--quiet", "-b", "main");
  git(arbeit, "add", ".");
  git(arbeit, "commit", "--quiet", "-m", "Anfang");
  execFileSync("git", ["clone", "--quiet", "--bare", arbeit, ziel]);
  git(ziel, "config", "uploadpack.allowFilter", "true");
  return { ziel, ablage: veroeffentlicher({ veroeffentlichung: "github" }, { SEO_GIT_ADRESSE: `file://${ziel}`, PATH: process.env.PATH, HOME: ordner }) };
}
const reste = () => fs.readdirSync(os.tmpdir()).filter((n) => n.startsWith("seo-veroeffentlichen-")).length;

test("Veröffentlichen: genau eine Datei kommt dazu, ein zweiter Klick ändert nichts, eine neue Fassung ersetzt", async () => {
  const { ziel, ablage } = testRepo();
  const vorher = reste();
  const seite = { slug: "neue-seite", titel: "Neue Seite: „Kosten“", text: "Grüße" };
  await ablage.ablegen(seite);
  assert.equal(git(ziel, "show", "--name-status", "--format=%an|%s", "main"), "SEO Center|SEO Center: Neue Seite: „Kosten“\n\nA\tinhalte/seiten/neue-seite.json");
  assert.deepEqual(JSON.parse(git(ziel, "show", "main:inhalte/seiten/neue-seite.json")), seite);
  assert.equal(git(ziel, "show", "main:app/page.tsx"), "bleibt");
  await ablage.ablegen(seite);
  assert.equal(git(ziel, "rev-list", "--count", "main"), "2");
  await ablage.ablegen({ ...seite, text: "Neu" });
  assert.equal(git(ziel, "rev-list", "--count", "main"), "3");
  assert.equal(reste(), vorher, "die Arbeitskopie wird aufgeräumt");
});

test("Veröffentlichen: war jemand schneller, klappt der nächste Versuch; ein gesperrtes Ziel gibt einen Fehler", async () => {
  const { ziel, ablage } = testRepo();
  const haken = path.join(ziel, "hooks/pre-receive");
  fs.mkdirSync(path.dirname(haken), { recursive: true });
  fs.writeFileSync(haken, `#!/bin/sh\n[ -f "${ziel}/einmal" ] && exit 0\ntouch "${ziel}/einmal"\nexit 1\n`, { mode: 0o755 });
  await ablage.ablegen({ slug: "zweiter", titel: "Zweiter" });
  assert.equal(git(ziel, "rev-list", "--count", "main"), "2");
  fs.writeFileSync(haken, "#!/bin/sh\nexit 1\n");
  await assert.rejects(ablage.ablegen({ slug: "dritter", titel: "Dritter" }), /git push/);
  await assert.rejects(ablage.ablegen({ slug: "../../app/page", titel: "Ausbruch" }), /keine gültige Adresse/);
  assert.throws(() => veroeffentlicher({ veroeffentlichung: "github" }, { SEO_GIT_SCHLUESSEL: "/gibt/es/nicht" }), /gibt es nicht/);
  assert.equal(veroeffentlicher({ veroeffentlichung: "aus" }, {}), null);
});
