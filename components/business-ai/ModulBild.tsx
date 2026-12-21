import type { CSSProperties, ReactNode } from "react";
import { CalendarCheck, Check, Globe, MessageCircle, Phone, Search } from "lucide-react";
import type { ModulId } from "@/lib/business-ai";

/**
 * Kleine Vorschau je Modul: keine Bildschirmfotos, sondern gebaute Ansichten eines erfundenen
 * Beispielbetriebs. Alle Maße hängen an der Breite des Rahmens (em aus cqw, business-ai.css
 * „Vorschauen“), damit dieselbe Ansicht am Computer und am Handy stimmt. Teile mit `ba-ein`
 * erscheinen nacheinander, sobald das Modul an der Reihe ist. Rein zur Anschauung: aria-hidden.
 */
const i = (n: number) => ({ "--i": n }) as CSSProperties;

function Webseite() {
  return (
    <div className="sz-browser">
      <div className="sz-leiste">
        <i />
        <i />
        <i />
        <span>beispielbetrieb.de</span>
      </div>
      <div className="sz-seite">
        <div className="sz-seite-nav">
          <b>Beispielbetrieb</b>
          <span>Leistungen</span>
          <span>Über uns</span>
          <span>Kontakt</span>
        </div>
        <p className="sz-seite-h">Termine ohne Warteschleife.</p>
        <p className="sz-seite-t">Online buchen, auch abends und am Wochenende.</p>
        <span className="sz-seite-knopf ba-ein" style={i(1)}>
          Termin buchen
        </span>
        <div className="sz-seite-zeiten ba-ein" style={i(2)}>
          <span>Do 10:30</span>
          <span>Fr 14:00</span>
          <span>Sa 10:00</span>
        </div>
      </div>
      <div className="sz-handy nur-gross ba-ein" style={i(3)}>
        <b>Beispielbetrieb</b>
        <p>Termine ohne Warteschleife.</p>
        <span>Termin buchen</span>
      </div>
    </div>
  );
}

function Seo() {
  return (
    <div className="sz-suche">
      <div className="sz-suchfeld">
        <Search aria-hidden />
        <span>termin buchen in meiner nähe</span>
      </div>
      <div className="sz-treffer ist-leer">
        <i />
        <i />
        <i />
      </div>
      <div className="sz-treffer ist-wir ba-ein" style={i(1)}>
        <small>beispielbetrieb.de</small>
        <b>Beispielbetrieb: Termin online buchen</b>
        <span>Heute geöffnet. Freie Termine noch in dieser Woche.</span>
      </div>
      <div className="sz-treffer ist-leer">
        <i />
        <i />
        <i />
      </div>
      <div className="sz-profil nur-gross ba-ein" style={i(2)}>
        <b>Beispielbetrieb</b>
        <span>Unternehmensprofil gepflegt</span>
        <em>Termin buchen</em>
      </div>
    </div>
  );
}

const KAL: Array<[number, number, "t" | "w" | "s", string]> = [
  [0, 0, "t", "09:00"],
  [1, 1, "w", "10:30"],
  [2, 0, "s", "09:00"],
  [2, 2, "t", "14:00"],
  [4, 1, "w", "10:30"],
  [5, 0, "s", "10:00"],
];
function Kalender() {
  return (
    <div className="sz-kalender">
      <div className="sz-kopfzeile">
        <b>Kalender</b>
        <span className="sz-legende">
          <i className="t" /> Telefon <i className="w" /> WhatsApp <i className="s" /> Webseite
        </span>
      </div>
      <div className="sz-wochenplan">
        {["Mo", "Di", "Mi", "Do", "Fr", "Sa"].map((t, tag) => (
          <div key={t}>
            <b>{t}</b>
            {[0, 1, 2].map((zeile) => {
              const e = KAL.find(([d, z]) => d === tag && z === zeile);
              const neu = tag === 3 && zeile === 1;
              return neu ? (
                <span key={zeile} className="ist-neu ba-ein" style={i(2)}>
                  10:30
                </span>
              ) : e ? (
                <span key={zeile} className={e[2]}>
                  {e[3]}
                </span>
              ) : (
                <span key={zeile} className="ist-frei" />
              );
            })}
          </div>
        ))}
      </div>
      <p className="sz-fuss ba-ein" style={i(3)}>
        <Check aria-hidden /> Neu über WhatsApp: Donnerstag, 10:30 Uhr
      </p>
    </div>
  );
}

function Blasen({ kopf, zeichen, zeilen, chip }: { kopf: string; zeichen: ReactNode; zeilen: Array<[boolean, string]>; chip?: string }) {
  return (
    <div className="sz-chat">
      <div className="sz-kopfzeile">
        <b>
          {zeichen} {kopf}
        </b>
        <span>Beispiel</span>
      </div>
      <div className="sz-blasen">
        {zeilen.map(([ki, text], n) => (
          <p key={n} className={`${ki ? "ist-ki" : "ist-kunde"} ba-ein`} style={i(n)}>
            {text}
          </p>
        ))}
        {chip && (
          <span className="sz-chip ba-ein" style={i(zeilen.length)}>
            <CalendarCheck aria-hidden /> {chip}
          </span>
        )}
      </div>
    </div>
  );
}

/* Höhen der Balken, fest hinterlegt: gerechnete Werte fallen auf Server und Browser verschieden aus */
const WELLE = [0.25, 0.99, 0.44, 0.94, 0.62, 0.85, 0.77, 0.71, 0.89, 0.55, 0.97, 0.36, 1.0, 0.33, 0.98, 0.52, 0.91, 0.69, 0.8, 0.83, 0.65, 0.93, 0.47, 0.99, 0.28, 1.0, 0.41, 0.96];

function Telefon() {
  return (
    <div className="sz-anruf">
      <div className="sz-kopfzeile">
        <b>
          <Phone aria-hidden /> Anruf um 19:42 Uhr
        </b>
        <span>angenommen</span>
      </div>
      <div className="sz-welle">
        {WELLE.map((h, n) => (
          <i key={n} style={{ "--h": h, "--i": n } as CSSProperties} />
        ))}
      </div>
      <p className="sz-zeile ba-ein" style={i(1)}>
        <b>Anrufer</b> Ich hätte gern einen Termin am Freitag.
      </p>
      <p className="sz-zeile ist-ki ba-ein" style={i(2)}>
        <b>Assistent</b> Um 14:00 Uhr ist frei. Ich trage Sie ein.
      </p>
      <p className="sz-fuss ba-ein" style={i(3)}>
        <Check aria-hidden /> Zusammenfassung an dich: Termin Fr 14:00, Hr. Brandt
      </p>
    </div>
  );
}

function Buchung() {
  const schritte = ["Termin gebucht", "Bestätigung verschickt", "Erinnerung am Vortag", "Verschoben auf Mittwoch", "Alter Termin wieder frei"];
  return (
    <div className="sz-ablauf">
      <div className="sz-kopfzeile">
        <b>
          <CalendarCheck aria-hidden /> Buchung von T. Aydin
        </b>
        <span>läuft von selbst</span>
      </div>
      <ol>
        {schritte.map((s, n) => (
          <li key={s} className="ba-ein" style={i(n)}>
            <Check aria-hidden />
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Beratung() {
  return (
    <div className="sz-beratung">
      <div className="sz-kopfzeile">
        <b>Frage um 23:14 Uhr</b>
        <span>Beispiel</span>
      </div>
      <p className="sz-frage ba-ein" style={i(0)}>
        Kann ich bei euch auch samstags vorbeikommen?
      </p>
      <div className="sz-antwort ba-ein" style={i(1)}>
        <p>Ja. Samstags sind wir von 9 bis 13 Uhr für dich da.</p>
        <small>Quelle: deine hinterlegten Öffnungszeiten</small>
      </div>
      <p className="sz-kanaele ba-ein" style={i(2)}>
        Dieselbe Antwort auf
        <span>
          <Globe aria-hidden /> Webseite
        </span>
        <span>
          <MessageCircle aria-hidden /> WhatsApp
        </span>
        <span>
          <Phone aria-hidden /> Telefon
        </span>
      </p>
    </div>
  );
}

function Zentrale() {
  const zeilen: Array<[ReactNode, string, string]> = [
    [<Phone key="p" aria-hidden />, "Termin gebucht: Fr 14:00, Hr. Brandt", "19:42"],
    [<MessageCircle key="m" aria-hidden />, "Termin verschoben: Mi 11:00, T. Aydin", "07:15"],
    [<Globe key="g" aria-hidden />, "Frage beantwortet: Öffnungszeiten", "23:14"],
    [<Phone key="q" aria-hidden />, "An das Team übergeben: Rückfrage zum Angebot", "12:38"],
  ];
  return (
    <div className="sz-zentrale">
      <div className="sz-kopfzeile">
        <b>Dashboard</b>
        <span>heute, Beispielwerte</span>
      </div>
      <dl className="sz-zaehler">
        <div>
          <dd>14</dd>
          <dt>Anfragen</dt>
        </div>
        <div>
          <dd>6</dd>
          <dt>Termine</dt>
        </div>
        <div>
          <dd>1</dd>
          <dt>ans Team</dt>
        </div>
      </dl>
      <ul>
        {zeilen.map(([z, text, uhr], n) => (
          <li key={uhr} className="ba-ein" style={i(n)}>
            {z}
            <span>{text}</span>
            <time>{uhr}</time>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ModulBild({ id }: { id: ModulId }) {
  return (
    <div className="ba-szene" aria-hidden>
      <div className="ba-szene-in">
        {id === "webseite" && <Webseite />}
        {id === "seo" && <Seo />}
        {id === "kalender" && <Kalender />}
        {id === "whatsapp" && (
          <Blasen
            kopf="WhatsApp, 21:07 Uhr"
            zeichen={<MessageCircle aria-hidden />}
            zeilen={[
              [false, "Habt ihr diese Woche noch was frei?"],
              [true, "Ja: Donnerstag 10:30 oder Freitag 15:30 Uhr."],
              [false, "Donnerstag passt."],
              [true, "Eingetragen. Bis Donnerstag!"],
            ]}
            chip="Termin im Kalender: Do 10:30"
          />
        )}
        {id === "telefon" && <Telefon />}
        {id === "buchung" && <Buchung />}
        {id === "beratung" && <Beratung />}
        {id === "zentrale" && <Zentrale />}
      </div>
    </div>
  );
}
