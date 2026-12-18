"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { container } from "../ui";
import { KONFIG } from "@/lib/shopify";
import { PHONE_DISPLAY } from "@/lib/company";
import { sendForm } from "@/lib/form";
import type { KonfigVorauswahl } from "./KonfigLink";

/**
 * Projektkonfigurator in sechs Schritten, aufgebaut wie eine Kasse: links der Schritt, rechts
 * (am Handy im letzten Schritt darüber) die Zusammenfassung „Ihre Anfrage“.
 *
 * Versand: wie das Kontaktformular über lib/form.ts (Dienst FormSubmit, siehe Datenschutzerklärung).
 * Die Website ist ein statischer Export und hat keinen eigenen Server; geprüft wird deshalb hier
 * im Browser, FormSubmit nimmt die Anfrage entgegen und leitet sie per E-Mail weiter. Als gesendet
 * gilt sie nur, wenn FormSubmit das bestätigt. Spamschutz: verstecktes Feld und Mindestzeit.
 * Offen (docs/SHOPIFY-SEITE.md): eigener Eingang im Control Center mit Prüfung auf dem Server.
 */
type Auswahl = { bedarf: string; branche: string; produkte: string; zusatz: string[]; budget: string };
type Kontakt = { name: string; unternehmen: string; email: string; telefon: string; webseite: string; beschreibung: string };
type Status = "offen" | "sendet" | "gesendet" | "fehler";

const SCHRITTE = [
  { key: "bedarf", titel: "Was benötigen Sie?", kurz: "Bedarf" },
  { key: "branche", titel: "In welcher Branche sind Sie tätig?", kurz: "Branche" },
  { key: "produkte", titel: "Wie viele Produkte haben Sie?", kurz: "Produkte" },
  { key: "zusatz", titel: "Welche zusätzlichen Leistungen benötigen Sie?", kurz: "Zusatzleistungen" },
  { key: "budget", titel: "Geplantes Budget", kurz: "Budget" },
  { key: "kontakt", titel: "Kontaktdaten", kurz: "Kontakt" },
] as const;

const LETZTER = SCHRITTE.length - 1;
const MINDESTZEIT = 4000;

const feld =
  "w-full rounded-[10px] border border-white/30 bg-white/[0.06] px-4 py-3 text-[16px] text-white placeholder:text-haze/70 transition-colors hover:border-white/60 focus:border-signal aria-[invalid=true]:border-[#ff8f8f]";
const beschriftung = "mb-1.5 block text-[14.5px] font-semibold text-white";
const fehlerText = "mt-1.5 text-[14.5px] text-[#ffb1b1]";

export default function Konfigurator() {
  const [schritt, setSchritt] = useState(0);
  const [wahl, setWahl] = useState<Auswahl>({ bedarf: "", branche: "", produkte: "", zusatz: [], budget: "" });
  const [kontakt, setKontakt] = useState<Kontakt>({ name: "", unternehmen: "", email: "", telefon: "", webseite: "", beschreibung: "" });
  const [einwilligung, setEinwilligung] = useState(false);
  const [fehler, setFehler] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("offen");
  const titelRef = useRef<HTMLHeadingElement>(null);
  const dankeRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const beginn = useRef(0);
  const gewechselt = useRef(false);

  useEffect(() => {
    beginn.current = Date.now();
    /* Vorauswahl von Knöpfen der Seite, z. B. „Shopify-Betreuung anfragen“ */
    const vor = (e: Event) => {
      const d = (e as CustomEvent<KonfigVorauswahl>).detail ?? {};
      setWahl((w) => ({
        ...w,
        bedarf: d.bedarf ?? w.bedarf,
        zusatz: d.zusatz ? [...new Set([...w.zusatz, ...d.zusatz])] : w.zusatz,
      }));
    };
    window.addEventListener("qx-konfig", vor);
    return () => window.removeEventListener("qx-konfig", vor);
  }, []);

  /* Nach einem Schrittwechsel die neue Frage ansteuern, damit sie vorgelesen wird und im Bild steht */
  useEffect(() => {
    if (!gewechselt.current) return;
    titelRef.current?.focus({ preventScroll: true });
    titelRef.current?.scrollIntoView({ block: "nearest" });
  }, [schritt]);

  useEffect(() => {
    if (status === "gesendet") {
      dankeRef.current?.focus({ preventScroll: true });
      dankeRef.current?.scrollIntoView({ block: "center" });
    }
  }, [status]);

  const gehe = (n: number) => {
    gewechselt.current = true;
    setFehler({});
    setSchritt(n);
  };

  const weiter = () => {
    const key = SCHRITTE[schritt].key;
    if (key !== "zusatz" && key !== "kontakt" && !wahl[key]) {
      setFehler({ [key]: "Bitte wählen Sie eine Antwort aus." });
      return;
    }
    gehe(Math.min(schritt + 1, LETZTER));
  };

  const senden = async () => {
    const f: Record<string, string> = {};
    if (!kontakt.name.trim()) f.name = "Bitte geben Sie Ihren Namen an.";
    if (!kontakt.unternehmen.trim()) f.unternehmen = "Bitte geben Sie Ihr Unternehmen an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt.email.trim())) f.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    if (kontakt.webseite.trim() && !/^\S+\.\S+$/.test(kontakt.webseite.trim()))
      f.webseite = "Bitte prüfen Sie die Adresse, zum Beispiel www.ihr-shop.de.";
    if (!kontakt.beschreibung.trim()) f.beschreibung = "Bitte beschreiben Sie Ihr Projekt in zwei, drei Sätzen.";
    if (!einwilligung) f.einwilligung = "Bitte stimmen Sie der Verarbeitung Ihrer Daten zu.";
    setFehler(f);
    const erstes = ["name", "unternehmen", "email", "webseite", "beschreibung", "einwilligung"].find((k) => f[k]);
    if (erstes) {
      const el = formRef.current?.elements.namedItem(erstes) as HTMLElement | null;
      window.setTimeout(() => {
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ block: "center" });
      }, 0);
      return;
    }
    /* Spamschutz: verstecktes Feld ausgefüllt oder schneller, als ein Mensch sechs Schritte schafft */
    const honig = (formRef.current?.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honig || Date.now() - beginn.current < MINDESTZEIT) return;

    setStatus("sendet");
    try {
      await sendForm(`Shopify-Anfrage: ${wahl.bedarf || "ohne Angabe"}`, {
        Name: kontakt.name.trim(),
        Unternehmen: kontakt.unternehmen.trim(),
        "E-Mail": kontakt.email.trim(),
        Telefon: kontakt.telefon.trim() || "—",
        "Bestehende Webseite": kontakt.webseite.trim() || "—",
        Bedarf: wahl.bedarf || "—",
        Branche: wahl.branche || "—",
        Produkte: wahl.produkte || "—",
        Zusatzleistungen: wahl.zusatz.join(", ") || "—",
        Budget: wahl.budget || "—",
        Projektbeschreibung: kontakt.beschreibung.trim(),
        Seite: "/shopify-agentur/ (Konfigurator)",
      });
      setStatus("gesendet");
    } catch {
      setStatus("fehler");
    }
  };

  const zeilen: Array<{ kurz: string; wert: string; schritt: number }> = [
    { kurz: "Bedarf", wert: wahl.bedarf, schritt: 0 },
    { kurz: "Branche", wert: wahl.branche, schritt: 1 },
    { kurz: "Produkte", wert: wahl.produkte, schritt: 2 },
    { kurz: "Zusatzleistungen", wert: wahl.zusatz.join(", "), schritt: 3 },
    { kurz: "Budget", wert: wahl.budget, schritt: 4 },
  ];

  const aktuell = SCHRITTE[schritt];
  const kontaktFeld = (k: keyof Kontakt) => ({
    name: k,
    value: kontakt[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setKontakt({ ...kontakt, [k]: e.target.value }),
    "aria-invalid": !!fehler[k],
    "aria-describedby": fehler[k] ? `kf-${k}-fehler` : undefined,
  });

  const optionen = (key: "bedarf" | "branche" | "produkte" | "budget") => (
    <div className={`sf-wahl-feld ${key === "produkte" ? "ist-kurz" : ""}`}>
      {KONFIG[key].map((o) => (
        <label key={o} className="sf-wahl">
          <input
            type="radio"
            name={key}
            value={o}
            checked={wahl[key] === o}
            onChange={() => {
              setWahl({ ...wahl, [key]: o });
              setFehler({});
            }}
          />
          <span>{o}</span>
        </label>
      ))}
    </div>
  );

  return (
    <section id="konfigurator" data-dunkel aria-labelledby="sf-konfig-titel" className="sf-konfig on-dark relative">
      <div className={`${container} pb-24 lg:pb-36`}>
        <h2 id="sf-konfig-titel" className="gross-titel max-w-[56rem]">
          Stellen Sie Ihr Shopify-Projekt zusammen.
        </h2>
        <p className="mt-6 max-w-[38rem] text-[1.08rem] leading-[1.6] text-mist lg:text-[1.16rem]">
          Sechs kurze Schritte. Danach wissen wir, worum es geht, und melden uns mit einem
          Terminvorschlag für das erste Gespräch.
        </p>

        {status === "gesendet" ? (
          <div ref={dankeRef} tabIndex={-1} role="status" className="sf-kasse mt-12 outline-none lg:mt-16">
            <div className="sf-kasse-feld">
              <Check size={34} strokeWidth={2.2} className="text-[var(--gruen)]" aria-hidden />
              <h3 className="mt-5 text-[clamp(1.7rem,6vw,2.3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
                Ihre Anfrage ist angekommen.
              </h3>
              <p className="mt-4 max-w-[32rem] text-[17px] leading-relaxed text-mist">
                Vielen Dank, {kontakt.name.trim()}. Wir sehen uns Ihre Angaben an und melden uns mit einem
                Terminvorschlag unter {kontakt.email.trim()}.
              </p>
            </div>
            <Zusammenfassung zeilen={zeilen} />
          </div>
        ) : (
          <div className="sf-kasse mt-12 lg:mt-16">
            <form
              ref={formRef}
              noValidate
              className="sf-kasse-feld"
              onSubmit={(e) => {
                e.preventDefault();
                if (schritt < LETZTER) weiter();
                else void senden();
              }}
            >
              <p className="text-[14.5px] font-medium text-haze" aria-live="polite">
                Schritt {schritt + 1} von {SCHRITTE.length}: {aktuell.kurz}
              </p>
              <div className="sf-fortschritt" aria-hidden>
                {SCHRITTE.map((s, i) => (
                  <i key={s.key} className={i <= schritt ? "ist-voll" : ""} />
                ))}
              </div>

              <fieldset className="mt-7 min-w-0">
                <legend className="contents">
                  <h3
                    ref={titelRef}
                    tabIndex={-1}
                    className="text-[clamp(1.55rem,6.4vw,2.1rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-white outline-none"
                  >
                    {aktuell.titel}
                  </h3>
                </legend>

                {aktuell.key === "zusatz" ? (
                  <>
                    <p className="mt-2 text-[15.5px] text-haze">Mehrere Antworten möglich. Sie können den Schritt auch überspringen.</p>
                    <div className="sf-wahl-feld">
                      {KONFIG.zusatz.map((o) => (
                        <label key={o} className="sf-wahl ist-mehrfach">
                          <input
                            type="checkbox"
                            name="zusatz"
                            value={o}
                            checked={wahl.zusatz.includes(o)}
                            onChange={(e) =>
                              setWahl({ ...wahl, zusatz: e.target.checked ? [...wahl.zusatz, o] : wahl.zusatz.filter((z) => z !== o) })
                            }
                          />
                          <span>{o}</span>
                        </label>
                      ))}
                    </div>
                  </>
                ) : aktuell.key === "kontakt" ? (
                  <>
                    <p className="mt-2 text-[15.5px] text-haze">Felder mit * sind Pflichtfelder.</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="kf-name" className={beschriftung}>
                          Name *
                        </label>
                        <input id="kf-name" type="text" autoComplete="name" maxLength={120} aria-required="true" className={feld} {...kontaktFeld("name")} />
                        {fehler.name && <p id="kf-name-fehler" className={fehlerText}>{fehler.name}</p>}
                      </div>
                      <div>
                        <label htmlFor="kf-unternehmen" className={beschriftung}>
                          Unternehmen *
                        </label>
                        <input id="kf-unternehmen" type="text" autoComplete="organization" maxLength={160} aria-required="true" className={feld} {...kontaktFeld("unternehmen")} />
                        {fehler.unternehmen && <p id="kf-unternehmen-fehler" className={fehlerText}>{fehler.unternehmen}</p>}
                      </div>
                      <div>
                        <label htmlFor="kf-email" className={beschriftung}>
                          E-Mail *
                        </label>
                        <input id="kf-email" type="email" autoComplete="email" spellCheck={false} maxLength={200} aria-required="true" className={feld} {...kontaktFeld("email")} />
                        {fehler.email && <p id="kf-email-fehler" className={fehlerText}>{fehler.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="kf-telefon" className={beschriftung}>
                          Telefonnummer
                        </label>
                        <input id="kf-telefon" type="tel" autoComplete="tel" maxLength={40} className={feld} {...kontaktFeld("telefon")} />
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="kf-webseite" className={beschriftung}>
                          Bestehende Webseite
                        </label>
                        <input id="kf-webseite" type="text" inputMode="url" autoComplete="url" spellCheck={false} maxLength={200} placeholder="www.ihr-shop.de" className={feld} {...kontaktFeld("webseite")} />
                        {fehler.webseite && <p id="kf-webseite-fehler" className={fehlerText}>{fehler.webseite}</p>}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="kf-beschreibung" className={beschriftung}>
                          Projektbeschreibung *
                        </label>
                        <textarea
                          id="kf-beschreibung"
                          rows={4}
                          maxLength={3000}
                          aria-required="true"
                          placeholder="Zwei, drei Sätze genügen: Was verkaufen Sie, und was soll sich ändern?"
                          className={`${feld} resize-y`}
                          {...kontaktFeld("beschreibung")}
                        />
                        {fehler.beschreibung && <p id="kf-beschreibung-fehler" className={fehlerText}>{fehler.beschreibung}</p>}
                      </div>
                    </div>
                    <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 opacity-0" />
                    <div className="mt-5">
                      <label className="flex items-start gap-3 text-[14.5px] leading-relaxed text-mist">
                        <input
                          type="checkbox"
                          name="einwilligung"
                          checked={einwilligung}
                          onChange={(e) => setEinwilligung(e.target.checked)}
                          aria-required="true"
                          aria-invalid={!!fehler.einwilligung}
                          aria-describedby={fehler.einwilligung ? "kf-einwilligung-fehler" : undefined}
                          className="mt-0.5 h-5 w-5 flex-none accent-[var(--gruen)]"
                        />
                        <span>
                          Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden.
                          Die Anfrage wird über den Dienst FormSubmit an uns übermittelt. Details in der{" "}
                          <Link href="/datenschutz" target="_blank" rel="noopener" className="glas-link !py-0 font-semibold">
                            Datenschutzerklärung
                          </Link>
                          . *
                        </span>
                      </label>
                      {fehler.einwilligung && <p id="kf-einwilligung-fehler" className={fehlerText}>{fehler.einwilligung}</p>}
                    </div>
                  </>
                ) : (
                  optionen(aktuell.key)
                )}
              </fieldset>

              {aktuell.key !== "kontakt" && fehler[aktuell.key] && (
                <p role="alert" className={fehlerText}>
                  {fehler[aktuell.key]}
                </p>
              )}
              {status === "fehler" && (
                <p role="alert" className="mt-5 rounded-[10px] border border-[#ff8f8f]/50 bg-[#ff8f8f]/10 px-4 py-3 text-[15px] leading-relaxed text-white">
                  Die Anfrage wurde nicht übermittelt. Bitte senden Sie sie in einem Moment erneut oder
                  erreichen Sie uns direkt unter {PHONE_DISPLAY} (Telefon und WhatsApp).
                </p>
              )}

              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                {schritt > 0 ? (
                  <button type="button" onClick={() => gehe(schritt - 1)} className="glas-knopf min-h-13 px-6 text-[16px] font-semibold">
                    Zurück
                  </button>
                ) : (
                  <span />
                )}
                {schritt < LETZTER ? (
                  <button type="submit" className="sf-knopf btn-fx">
                    Weiter
                  </button>
                ) : (
                  <button type="submit" disabled={status === "sendet"} className="sf-knopf btn-fx disabled:opacity-70">
                    {status === "sendet" ? (
                      <>
                        <Loader2 size={18} className="animate-spin" aria-hidden />
                        Wird gesendet …
                      </>
                    ) : (
                      "Anfrage senden"
                    )}
                  </button>
                )}
              </div>
            </form>

            <Zusammenfassung
              zeilen={zeilen}
              vorn={schritt === LETZTER}
              aendern={(n) => gehe(n)}
            />
          </div>
        )}
      </div>
    </section>
  );
}

/** „Ihre Anfrage“: was bisher gewählt wurde, mit Sprung zurück zum jeweiligen Schritt. */
function Zusammenfassung({
  zeilen,
  vorn = false,
  aendern,
}: {
  zeilen: Array<{ kurz: string; wert: string; schritt: number }>;
  vorn?: boolean;
  aendern?: (schritt: number) => void;
}) {
  return (
    <aside aria-labelledby="sf-zusammen-titel" className={`sf-bon ${vorn ? "ist-vorn" : ""}`}>
      <h3 id="sf-zusammen-titel">Ihre Anfrage</h3>
      <dl>
        {zeilen.map((z) => (
          <div key={z.kurz}>
            <dt>{z.kurz}</dt>
            <dd className={z.wert ? "" : "ist-leer"}>{z.wert || "noch offen"}</dd>
            {aendern && z.wert && (
              <button type="button" onClick={() => aendern(z.schritt)} aria-label={`${z.kurz} ändern`}>
                Ändern
              </button>
            )}
          </div>
        ))}
      </dl>
      <p>Unverbindlich. Das erste Gespräch ist kostenlos, ein Angebot mit festem Umfang erhalten Sie vor dem Start.</p>
    </aside>
  );
}
