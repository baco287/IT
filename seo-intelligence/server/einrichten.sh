#!/bin/bash
# ==================================================================
# QonteX SEO Intelligence auf dem Server qx einrichten oder erneuern.
# Setzt auf dem SEO Center auf (seo-center/server/einrichten.sh muss schon gelaufen sein).
#
#   ssh qx 'bash -s' < seo-intelligence/server/einrichten.sh                  nur vorbereiten
#   ssh qx 'AKTIVIEREN=freigabe bash -s' < seo-intelligence/server/einrichten.sh   nur Freigaben online, kein Zeitplan
#   ssh qx 'AKTIVIEREN=1 bash -s' < seo-intelligence/server/einrichten.sh          Freigaben online und Zeitplan
#
# Ohne AKTIVIEREN entstehen nur Ordner, Pakete, Einstellungsdatei und Dienste. Es läuft
# nichts von selbst, und das SEO Center bleibt eine reine Ansicht.
# Schlüssel trägt der Betreiber danach selbst in /etc/seo-intelligence/env ein.
# ==================================================================
set -euo pipefail

case "${AKTIVIEREN:-}" in
  "") ONLINE=0 ZEITPLAN=0 ;;
  freigabe) ONLINE=1 ZEITPLAN=0 ;;
  1) ONLINE=1 ZEITPLAN=1 ;;
  *) echo "AKTIVIEREN=$AKTIVIEREN gibt es nicht (freigabe oder 1)." >&2; exit 1 ;;
esac

BENUTZER=seo-center
REPO=/opt/seo-center/repo
DATEN=/var/lib/seo-intelligence
SICHERUNG=/var/backups/seo-intelligence
EINSTELLUNGEN=/etc/seo-intelligence/env
SCHNIPSEL=/etc/nginx/snippets/seo-center.conf
LADER=/opt/seo-center/ts-laden.mjs
KI_PROTOKOLL=/var/log/seo-ki
SEITE=/etc/nginx/sites-available/qontex

test -f "$REPO/seo-intelligence/lauf.mjs" || { echo "Der Agent ist noch nicht auf main (oder das SEO Center nicht eingerichtet)." >&2; exit 1; }

install -d -o "$BENUTZER" -g "$BENUTZER" -m 700 "$DATEN" "$SICHERUNG"
install -d -o root -g "$BENUTZER" -m 750 /etc/seo-intelligence
if [ ! -f "$EINSTELLUNGEN" ]; then
  umask 077
  cat > "$EINSTELLUNGEN" <<ENV
# QonteX SEO Intelligence. Leere Werte heißen: nicht verbunden.
SEO_DATEN=$DATEN
AUTO_PUBLISH=false
SEO_VEROEFFENTLICHUNG=aus
ANTHROPIC_API_KEY=
SEO_GOOGLE_DIENSTKONTO=
PAGESPEED_SCHLUESSEL=
SEO_GIT_SCHLUESSEL=/etc/seo-intelligence/github-schluessel
# Wer darf was: name=ansicht, name=redaktion oder name=freigabe (Namen wie in der Passwortdatei von nginx)
SEO_ROLLEN=
SEO_PROXY_SCHLUESSEL=$(openssl rand -hex 32)
ENV
fi
chown root:"$BENUTZER" "$EINSTELLUNGEN"
chmod 640 "$EINSTELLUNGEN"

# Schlüssel zum Veröffentlichen. Der geheime Teil entsteht hier und verlässt den Server nie. Wirksam wird er erst, wenn der
# öffentliche Teil auf GitHub als Deploy Key mit Schreibrecht eingetragen ist und SEO_VEROEFFENTLICHUNG=github gesetzt ist.
GIT_SCHLUESSEL=/etc/seo-intelligence/github-schluessel
[ -f "$GIT_SCHLUESSEL" ] || ssh-keygen -q -t ed25519 -N '' -C 'SEO Center auf qx' -f "$GIT_SCHLUESSEL" </dev/null
chown "$BENUTZER:$BENUTZER" "$GIT_SCHLUESSEL" && chmod 600 "$GIT_SCHLUESSEL"
# Woran der Server das echte GitHub erkennt, direkt von GitHub über HTTPS
curl -fsS -m 20 https://api.github.com/meta | node -e 'const k=JSON.parse(require("fs").readFileSync(0)).ssh_keys; if(!k?.length) process.exit(1); console.log(k.map((x)=>`github.com ${x}`).join("\n"))' > "$GIT_SCHLUESSEL.hosts"
mv "$GIT_SCHLUESSEL.hosts" /etc/seo-intelligence/github-hosts && chmod 644 /etc/seo-intelligence/github-hosts
sed -i '/^GH_TOKEN=$/d' "$EINSTELLUNGEN"
grep -q '^SEO_GIT_SCHLUESSEL=' "$EINSTELLUNGEN" || echo "SEO_GIT_SCHLUESSEL=$GIT_SCHLUESSEL" >> "$EINSTELLUNGEN"

# Zwei Pakete für Claude und TypeScript, in derselben Version wie im Projekt. Node findet sie eine Ebene über dem Repo.
fassung() { node -p "require('$REPO/package-lock.json').packages['node_modules/$1'].version"; }
runuser -u "$BENUTZER" -- env HOME=/opt/seo-center npm install --prefix /opt/seo-center --no-audit --no-fund --ignore-scripts --silent \
  "@anthropic-ai/sdk@$(fassung @anthropic-ai/sdk)" "zod@$(fassung zod)" "typescript@$(fassung typescript)"

# Das Node aus dem Ubuntu-Paket ist ohne TypeScript gebaut (process.features.typescript = false), der Agent liest
# aber lib/*.ts der Website. Diese Datei übersetzt sie beim Laden. Kann Node es selbst, tut sie nichts.
cat > "$LADER" <<'JS'
import { readFileSync } from "node:fs";
import { createRequire, registerHooks } from "node:module";
import { fileURLToPath } from "node:url";

if (!process.features.typescript) {
  let ts;
  registerHooks({
    load(url, kontext, weiter) {
      if (!url.startsWith("file:") || !url.split("?")[0].endsWith(".ts")) return weiter(url, kontext);
      ts ??= createRequire(import.meta.url)("typescript");
      const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
        fileName: fileURLToPath(url),
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, verbatimModuleSyntax: true },
      });
      return { format: "module", source: outputText, shortCircuit: true };
    },
  });
}
JS
chown root:root "$LADER" && chmod 644 "$LADER"

cat > /etc/systemd/system/seo-intelligence@.service <<'UNIT'
[Unit]
Description=QonteX SEO Intelligence, Lauf %i
After=network-online.target seo-center.service
Wants=network-online.target
StartLimitIntervalSec=2h
StartLimitBurst=3

[Service]
Type=oneshot
User=seo-center
WorkingDirectory=/opt/seo-center/repo
Environment=HOME=/opt/seo-center
Environment=SEO_AUSLOESER=Zeitplan
Environment=NODE_OPTIONS=--import=/opt/seo-center/ts-laden.mjs
EnvironmentFile=/etc/seo-intelligence/env
ExecStart=/usr/bin/node --no-warnings seo-intelligence/lauf.mjs %i
# Belegt oder gestört: nach zehn Minuten noch einmal. Was schon fertig ist, läuft nicht doppelt.
Restart=on-failure
RestartSec=10min
TimeoutStartSec=45min
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=/var/lib/seo-intelligence

[Install]
WantedBy=multi-user.target
UNIT

for art in taeglich woechentlich monatlich; do
  termin=$(runuser -u "$BENUTZER" -- env SEO_DATEN="$DATEN" HOME=/opt/seo-center node --import "$LADER" --no-warnings "$REPO/seo-intelligence/lauf.mjs" termin "$art")
  cat > "/etc/systemd/system/seo-intelligence-$art.timer" <<UNIT
[Unit]
Description=QonteX SEO Intelligence, $art

[Timer]
Unit=seo-intelligence@$art.service
OnCalendar=$termin
Persistent=true

[Install]
WantedBy=timers.target
UNIT
done

cat > /etc/systemd/system/seo-intelligence-sicherung.service <<'UNIT'
[Unit]
Description=QonteX SEO Intelligence, Sicherung (je Wochentag eine Datei)

[Service]
Type=oneshot
User=seo-center
WorkingDirectory=/opt/seo-center/repo
Environment=HOME=/opt/seo-center
Environment=NODE_OPTIONS=--import=/opt/seo-center/ts-laden.mjs
EnvironmentFile=/etc/seo-intelligence/env
ExecStart=/bin/sh -c 'exec /usr/bin/node --no-warnings seo-intelligence/lauf.mjs sicherung /var/backups/seo-intelligence/seo-$(date +%%u).db'
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=/var/lib/seo-intelligence /var/backups/seo-intelligence
UNIT
cat > /etc/systemd/system/seo-intelligence-sicherung.timer <<'UNIT'
[Unit]
Description=QonteX SEO Intelligence, nächtliche Sicherung

[Timer]
OnCalendar=*-*-* 03:40:00
Persistent=true

[Install]
WantedBy=timers.target
UNIT

# Das SEO Center liest dieselbe Datenbank. Ohne AKTIVIEREN bleibt es eine reine Ansicht.
install -d /etc/systemd/system/seo-center.service.d
if [ "$ONLINE" = "1" ]; then
  grep -q '^SEO_ROLLEN=.*freigabe' "$EINSTELLUNGEN" || { echo "In $EINSTELLUNGEN fehlt bei SEO_ROLLEN jemand mit der Rolle freigabe." >&2; exit 1; }
  cat > /etc/systemd/system/seo-center.service.d/intelligence.conf <<UNIT
[Service]
UnsetEnvironment=SEO_NUR_LESEN
Environment=SEO_MODUS=server
Environment=NODE_OPTIONS=--import=/opt/seo-center/ts-laden.mjs
Environment=SEO_ZEITPLAN=$ZEITPLAN
EnvironmentFile=/etc/seo-intelligence/env
ReadWritePaths=/var/lib/seo-intelligence
UNIT
  # nginx reicht den angemeldeten Namen weiter, zusammen mit dem gemeinsamen Geheimnis
  cp -p "$SCHNIPSEL" "/root/nginx-sicherung/seo-center.conf.$(date +%F-%H%M)"
  schluessel=$(sed -n 's/^SEO_PROXY_SCHLUESSEL=//p' "$EINSTELLUNGEN")
  sed -i '/X-Remote-User\|X-SEO-Proxy/d' "$SCHNIPSEL"
  sed -i "s|^    proxy_set_header Host \$host;|&\n    proxy_set_header X-Remote-User \$remote_user;\n    proxy_set_header X-SEO-Proxy \"$schluessel\";|" "$SCHNIPSEL"
  chown root:root "$SCHNIPSEL" && chmod 600 "$SCHNIPSEL"
else
  cat > /etc/systemd/system/seo-center.service.d/intelligence.conf <<'UNIT'
[Service]
Environment=SEO_DATEN=/var/lib/seo-intelligence
Environment=NODE_OPTIONS=--import=/opt/seo-center/ts-laden.mjs
ReadWritePaths=/var/lib/seo-intelligence
UNIT
fi

# Eigenes Protokoll für die KI-Suche: nur Abrufe von KI-Diensten und Besuche, die von dort kommen, ohne IP-Adressen.
# Das normale Protokoll von nginx bleibt unverändert, das SEO Center darf es weiterhin nicht lesen.
install -d -o root -g "$BENUTZER" -m 750 "$KI_PROTOKOLL"
cat > /etc/nginx/conf.d/seo-ki-protokoll.conf <<'NGINX'
# KI-Suche im SEO Center, eingerichtet von seo-intelligence/server/einrichten.sh
log_format ki_suche escape=json '{"zeit":"$time_iso8601","methode":"$request_method","adresse":"$request_uri","status":$status,"von":"$http_referer","programm":"$http_user_agent"}';
map $http_user_agent $ki_dienst {
    default 0;
    "~(ChatGPT-User|OAI-SearchBot|GPTBot|Claude-User|Claude-SearchBot|ClaudeBot|Perplexity-User|PerplexityBot)" 1;
}
map $http_referer $ki_herkunft {
    default $ki_dienst;
    "~*^https?://([a-z0-9-]+\.)*(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)/" 1;
}
map $arg_utm_source $ki_merken {
    default $ki_herkunft;
    "~*^(chatgpt|openai|perplexity|claude|gemini|copilot)" 1;
}
NGINX
cat > /etc/nginx/snippets/seo-ki-protokoll.conf <<NGINX
# Ein eigenes access_log schaltet das allgemeine ab, deshalb stehen hier beide
access_log /var/log/nginx/access.log;
access_log $KI_PROTOKOLL/qontex.log ki_suche if=\$ki_merken;
NGINX
cat > /etc/logrotate.d/seo-ki <<ROTATE
$KI_PROTOKOLL/*.log {
	monthly
	missingok
	rotate 3
	compress
	delaycompress
	notifempty
	create 0640 www-data $BENUTZER
	postrotate
		invoke-rc.d nginx rotate >/dev/null 2>&1
	endscript
}
ROTATE
[ -f "$KI_PROTOKOLL/qontex.log" ] || install -o www-data -g "$BENUTZER" -m 640 /dev/null "$KI_PROTOKOLL/qontex.log"
if ! grep -q 'snippets/seo-ki-protokoll.conf' "$SEITE"; then
  install -d -m 700 /root/nginx-sicherung
  cp -p "$SEITE" "/root/nginx-sicherung/qontex.$(date +%F-%H%M)"
  sed -i '0,/^    include \/etc\/nginx\/snippets\/qontex-kopfzeilen.conf;/s||    include /etc/nginx/snippets/seo-ki-protokoll.conf;\n&|' "$SEITE"
  grep -q 'snippets/seo-ki-protokoll.conf' "$SEITE" || { echo "In $SEITE fehlt die Stelle für das Protokoll der KI-Suche." >&2; exit 1; }
fi
# Passt etwas nicht, kommt alles wieder weg: Auf diesem nginx hängen auch die anderen Dienste
if ! nginx -t; then
  sed -i '/snippets\/seo-ki-protokoll.conf/d' "$SEITE"
  rm -f /etc/nginx/conf.d/seo-ki-protokoll.conf /etc/nginx/snippets/seo-ki-protokoll.conf
  nginx -t
  echo "Das Protokoll für die KI-Suche ließ sich nicht einrichten. nginx läuft unverändert weiter." >&2
  exit 1
fi
systemctl reload nginx

systemctl daemon-reload
systemctl enable --now seo-intelligence-sicherung.timer >/dev/null
if [ "$ZEITPLAN" = "1" ]; then
  systemctl enable --now seo-intelligence-{taeglich,woechentlich,monatlich}.timer >/dev/null
else
  systemctl disable --now seo-intelligence-{taeglich,woechentlich,monatlich}.timer >/dev/null 2>&1
fi
if [ "$ONLINE" = "1" ]; then nginx -t && systemctl reload nginx; fi
systemctl restart seo-center.service
sleep 2
systemctl is-active seo-center.service
if [ "$ZEITPLAN" = "1" ]; then echo "Eingeschaltet. Nächste Läufe:"; systemctl list-timers 'seo-intelligence-*' --no-pager; elif [ "$ONLINE" = "1" ]; then echo "Freigaben online eingeschaltet, kein Zeitplan."; else echo "Vorbereitet, nichts läuft von selbst. Schlüssel in $EINSTELLUNGEN eintragen, dann mit AKTIVIEREN=1 noch einmal."; fi
