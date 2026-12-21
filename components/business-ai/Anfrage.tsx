"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Loader2 } from "lucide-react";
import { container } from "../ui";
import { BA_ANFRAGE, BA_ANKER, type AnfrageVorauswahl } from "@/lib/business-ai";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/company";
import { sendForm } from "@/lib/form";

/**
 * Schluss der Seite und Demo-Anfrage in einem: links die Aussage, rechts das Formular.
 *
 * Versand wie Kontaktformular und Shopify-Konfigurator über lib/form.ts (Dienst FormSubmit, siehe
 * Datenschutzerklärung Abschnitt 4). Die Website ist ein statischer Export ohne eigenen Server:
 * Geprüft wird im Browser, als gesendet gilt die Anfrage nur, wenn FormSubmit das bestätigt.
 * Spamschutz: verstecktes Feld und Mindestzeit. Knöpfe der Seite (Modelle, Rechner) schicken ihre
 * Vorauswahl über das Ereignis „qx-ba-anfrage“.
 */
type Kontakt = { name: string; unternehmen: string; email: string; telefon: string; branche: string; nachricht: string };
type Status = "offen" | "sendet" | "gesendet" | "fehler";

const MINDESTZEIT = 3000;
const beschriftung = "mb-1.5 block text-[14.5px] font-semibold text-white";
const fehlerText = "mt-1.5 text-[14.5px] text-[#ffb1b1]";

export default function Anfrage() {
  const [kontakt, setKontakt] = useState<Kontakt>({ name: "", unternehmen: "", email: "", telefon: "", branche: "", nachricht: "" });
  const [modell, setModell] = useState("");
  const [bereiche, setBereiche] = useState<string[]>([]);
  const [rechner, setRechner] = useState("");
  const [einwilligung, setEinwilligung] = useState(false);
  const [fehler, setFehler] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("offen");
  const formRef = useRef<HTMLFormElement>(null);
  const dankeRef = useRef<HTMLDivElement>(null);
  const beginn = useRef(0);

  useEffect(() => {
    beginn.current = Date.now();
    const vor = (e: Event) => {
      const d = (e as CustomEvent<AnfrageVorauswahl>).detail ?? {};
      if (d.modell) setModell(d.modell);
      if (d.rechner) setRechner(d.rechner);
      /* Nach dem Sprung zum Formular steht der Cursor im ersten Feld */
      window.setTimeout(() => (formRef.current?.elements.namedItem("name") as HTMLElement | null)?.focus({ preventScroll: true }), 50);
    };
    window.addEventListener("qx-ba-anfrage", vor);
    return () => window.removeEventListener("qx-ba-anfrage", vor);
  }, []);

  useEffect(() => {
    if (status === "gesendet") {
      dankeRef.current?.focus({ preventScroll: true });
      dankeRef.current?.scrollIntoView({ block: "center" });
    }
  }, [status]);

  const senden = async () => {
    const f: Record<string, string> = {};
    if (!kontakt.name.trim()) f.name = "Bitte gib deinen Namen an.";
    if (!kontakt.unternehmen.trim()) f.unternehmen = "Bitte gib dein Unternehmen an.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakt.email.trim())) f.email = "Bitte gib eine gültige E-Mail-Adresse an.";
    if (!einwilligung) f.einwilligung = "Bitte stimme der Verarbeitung deiner Daten zu.";
    setFehler(f);
    const erstes = ["name", "unternehmen", "email", "einwilligung"].find((k) => f[k]);
    if (erstes) {
      const el = formRef.current?.elements.namedItem(erstes) as HTMLElement | null;
      window.setTimeout(() => {
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ block: "center" });
      }, 0);
      return;
    }
    /* Spamschutz: verstecktes Feld ausgefüllt oder schneller, als ein Mensch tippen kann */
    const honig = (formRef.current?.elements.namedItem("_honey") as HTMLInputElement | null)?.value;
    if (honig || Date.now() - beginn.current < MINDESTZEIT) return;

    setStatus("sendet");
    try {
      await sendForm(`Business AI: Demo-Anfrage${modell && !modell.startsWith("Weiß") ? ` (${modell})` : ""}`, {
        Name: kontakt.name.trim(),
        Unternehmen: kontakt.unternehmen.trim(),
        "E-Mail": kontakt.email.trim(),
        Telefon: kontakt.telefon.trim() || "—",
        Branche: kontakt.branche.trim() || "—",
        Modell: modell || "—",
        Bereiche: bereiche.join(", ") || "—",
        Nachricht: kontakt.nachricht.trim() || "—",
        "Zahlen aus dem Rechner": rechner || "—",
        Seite: "/business-ai/ (Demo-Anfrage)",
      });
      setStatus("gesendet");
    } catch {
      setStatus("fehler");
    }
  };

  const feld = (k: keyof Kontakt) => ({
    name: k,
    value: kontakt[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setKontakt({ ...kontakt, [k]: e.target.value }),
    "aria-invalid": !!fehler[k],
    "aria-describedby": fehler[k] ? `ba-${k}-fehler` : undefined,
    className: "ba-feld",
  });

  return (
    <section id={BA_ANKER.anfrage} data-dunkel data-lauf aria-labelledby="ba-anfrage-titel" className="ba-schluss on-dark relative isolate overflow-clip">
      <div className={`${container} grid gap-x-16 gap-y-12 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-start lg:py-32`}>
        <div className="lg:sticky lg:top-32">
          <h2
            id="ba-anfrage-titel"
            className="text-[clamp(2.5rem,11.6vw,3.6rem)] font-[650] leading-[0.98] tracking-[-0.042em] text-white lg:text-[clamp(3.2rem,5.4vw,5.4rem)]"
          >
            Dein Wettbewerb schläft nicht. Deine KI auch nicht.
          </h2>
          <p className="mt-6 max-w-[30rem] text-[1.12rem] leading-[1.6] text-mist lg:text-[1.25rem]">{BA_ANFRAGE.text}</p>
          <ol className="mt-9 grid max-w-[30rem] gap-0 border-t border-white/20">
            {BA_ANFRAGE.ablauf.map((s, i) => (
              <li key={s} className="grid grid-cols-[2.2rem_minmax(0,1fr)] items-baseline border-b border-white/12 py-3.5 text-[16.5px] leading-snug text-white">
                <span className="tnum text-[15px] font-semibold text-signal">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-7 max-w-[30rem] text-[15.5px] leading-relaxed text-haze">
            Lieber direkt sprechen?{" "}
            <a href={PHONE_HREF} className="glas-link !py-0 font-semibold">
              {PHONE_DISPLAY}
            </a>{" "}
            oder{" "}
            <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="glas-link !py-0 font-semibold">
              per WhatsApp
            </a>
            .
          </p>
        </div>

        {status === "gesendet" ? (
          <div ref={dankeRef} tabIndex={-1} role="status" className="ba-glas ba-formular outline-none">
            <Check size={34} strokeWidth={2.2} className="text-signal" aria-hidden />
            <h3 className="mt-5 text-[clamp(1.7rem,6vw,2.3rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white">{BA_ANFRAGE.danke}</h3>
            <p className="mt-4 max-w-[32rem] text-[17px] leading-relaxed text-mist">
              Danke, {kontakt.name.trim()}. Wir sehen uns deine Angaben an und melden uns mit einem Terminvorschlag unter{" "}
              {kontakt.email.trim()}.
            </p>
          </div>
        ) : (
          <form
            ref={formRef}
            noValidate
            aria-labelledby="ba-form-titel"
            className="ba-glas ba-formular"
            onSubmit={(e) => {
              e.preventDefault();
              void senden();
            }}
          >
            <h3 id="ba-form-titel" className="text-[clamp(1.6rem,6vw,2rem)] font-semibold leading-[1.08] tracking-[-0.028em] text-white">
              {BA_ANFRAGE.formTitel}
            </h3>
            <p className="mt-2 text-[15.5px] text-haze">Kostenlos und unverbindlich. Felder mit * sind Pflichtfelder.</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ba-name" className={beschriftung}>
                  Name *
                </label>
                <input id="ba-name" type="text" autoComplete="name" maxLength={120} aria-required="true" {...feld("name")} />
                {fehler.name && <p id="ba-name-fehler" className={fehlerText}>{fehler.name}</p>}
              </div>
              <div>
                <label htmlFor="ba-unternehmen" className={beschriftung}>
                  Unternehmen *
                </label>
                <input id="ba-unternehmen" type="text" autoComplete="organization" maxLength={160} aria-required="true" {...feld("unternehmen")} />
                {fehler.unternehmen && <p id="ba-unternehmen-fehler" className={fehlerText}>{fehler.unternehmen}</p>}
              </div>
              <div>
                <label htmlFor="ba-email" className={beschriftung}>
                  E-Mail *
                </label>
                <input id="ba-email" type="email" autoComplete="email" spellCheck={false} maxLength={200} aria-required="true" {...feld("email")} />
                {fehler.email && <p id="ba-email-fehler" className={fehlerText}>{fehler.email}</p>}
              </div>
              <div>
                <label htmlFor="ba-telefon" className={beschriftung}>
                  Telefon
                </label>
                <input id="ba-telefon" type="tel" autoComplete="tel" maxLength={40} {...feld("telefon")} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="ba-branche" className={beschriftung}>
                  Branche
                </label>
                <input id="ba-branche" type="text" maxLength={120} placeholder="Zum Beispiel Praxis, Handwerk, Gastronomie" {...feld("branche")} />
              </div>
            </div>

            <fieldset className="mt-6 min-w-0">
              <legend className={beschriftung}>Welches Modell interessiert dich?</legend>
              <div className="ba-wahl">
                {BA_ANFRAGE.modelle.map((m) => (
                  <label key={m}>
                    <input type="radio" name="modell" value={m} checked={modell === m} onChange={() => setModell(m)} />
                    <span>{m}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-6 min-w-0">
              <legend className={beschriftung}>Was soll die KI übernehmen?</legend>
              <div className="ba-wahl">
                {BA_ANFRAGE.bereiche.map((b) => (
                  <label key={b}>
                    <input
                      type="checkbox"
                      name="bereiche"
                      value={b}
                      checked={bereiche.includes(b)}
                      onChange={(e) => setBereiche(e.target.checked ? [...bereiche, b] : bereiche.filter((x) => x !== b))}
                    />
                    <span>{b}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor="ba-nachricht" className={beschriftung}>
                Nachricht
              </label>
              <textarea
                id="ba-nachricht"
                rows={3}
                maxLength={3000}
                placeholder="Wo bleibt bei dir heute am meisten liegen?"
                {...feld("nachricht")}
                className="ba-feld resize-y"
              />
            </div>

            {rechner && (
              <div className="mt-5 rounded-[10px] border border-signal/40 bg-signal/10 px-4 py-3 text-[14.5px] leading-relaxed text-white">
                <p className="font-semibold">Deine Zahlen aus dem Rechner werden mitgeschickt:</p>
                <p className="mt-1 text-mist">{rechner}</p>
                <button type="button" onClick={() => setRechner("")} className="glas-link mt-1 !py-1 font-semibold">
                  Zahlen nicht mitschicken
                </button>
              </div>
            )}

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
                  aria-describedby={fehler.einwilligung ? "ba-einwilligung-fehler" : undefined}
                  className="mt-0.5 h-5 w-5 flex-none accent-[#4cc9f0]"
                />
                <span>
                  Ich stimme zu, dass meine Angaben zur Bearbeitung meiner Anfrage verarbeitet werden. Die Anfrage wird über den Dienst
                  FormSubmit an QonteX übermittelt. Details in der{" "}
                  <Link href="/datenschutz" target="_blank" rel="noopener" className="glas-link !py-0 font-semibold">
                    Datenschutzerklärung
                  </Link>
                  . *
                </span>
              </label>
              {fehler.einwilligung && <p id="ba-einwilligung-fehler" className={fehlerText}>{fehler.einwilligung}</p>}
            </div>

            {status === "fehler" && (
              <p role="alert" className="mt-5 rounded-[10px] border border-[#ff8f8f]/50 bg-[#ff8f8f]/10 px-4 py-3 text-[15px] leading-relaxed text-white">
                Die Anfrage wurde nicht übermittelt. Bitte schick sie in einem Moment noch einmal oder erreiche uns direkt unter{" "}
                {PHONE_DISPLAY} (Telefon und WhatsApp).
              </p>
            )}

            <button type="submit" disabled={status === "sendet"} className="ba-knopf btn-fx mt-7 w-full disabled:opacity-70">
              {status === "sendet" ? (
                <>
                  <Loader2 size={18} className="animate-spin" aria-hidden />
                  Wird gesendet …
                </>
              ) : (
                BA_ANFRAGE.knopf
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
