#!/bin/bash
# ==================================================================
# QonteX SEO Intelligence auf dem Server qx einrichten oder erneuern.
# Setzt auf dem SEO Center auf (seo-center/server/einrichten.sh muss schon gelaufen sein).
#
#   ssh qx 'bash -s' < seo-intelligence/server/einrichten.sh                  nur vorbereiten
#   ssh qx 'AKTIVIEREN=1 bash -s' < seo-intelligence/server/einrichten.sh     Zeitpläne und Freigaben online einschalten
#
# Ohne AKTIVIEREN=1 entstehen nur Ordner, Pakete, Einstellungsdatei und Dienste. Es läuft
# nichts von selbst, und das SEO Center bleibt eine reine Ansicht.
# Schlüssel trägt der Betreiber danach selbst in /etc/seo-intelligence/env ein.
# ==================================================================
set -euo pipefail

BENUTZER=seo-center
REPO=/opt/seo-center/repo
DATEN=/var/lib/seo-intelligence
SICHERUNG=/var/backups/seo-intelligence
EINSTELLUNGEN=/etc/seo-intelligence/env
SCHNIPSEL=/etc/nginx/snippets/seo-center.conf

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
GH_TOKEN=
# Wer darf was: name=ansicht, name=redaktion oder name=freigabe (Namen wie in der Passwortdatei von nginx)
SEO_ROLLEN=
SEO_PROXY_SCHLUESSEL=$(openssl rand -hex 32)
ENV
fi
chown root:"$BENUTZER" "$EINSTELLUNGEN"
chmod 640 "$EINSTELLUNGEN"

# Nur die zwei Pakete für Claude, in derselben Version wie im Projekt. Node findet sie eine Ebene über dem Repo.
fassung() { node -p "require('$REPO/package-lock.json').packages['node_modules/$1'].version"; }
runuser -u "$BENUTZER" -- env HOME=/opt/seo-center npm install --prefix /opt/seo-center --no-audit --no-fund --ignore-scripts --silent \
  "@anthropic-ai/sdk@$(fassung @anthropic-ai/sdk)" "zod@$(fassung zod)"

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
  termin=$(runuser -u "$BENUTZER" -- env SEO_DATEN="$DATEN" HOME=/opt/seo-center node --no-warnings "$REPO/seo-intelligence/lauf.mjs" termin "$art")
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
if [ "${AKTIVIEREN:-}" = "1" ]; then
  grep -q '^SEO_ROLLEN=.*freigabe' "$EINSTELLUNGEN" || { echo "In $EINSTELLUNGEN fehlt bei SEO_ROLLEN jemand mit der Rolle freigabe." >&2; exit 1; }
  cat > /etc/systemd/system/seo-center.service.d/intelligence.conf <<'UNIT'
[Service]
UnsetEnvironment=SEO_NUR_LESEN
Environment=SEO_MODUS=server
Environment=SEO_ZEITPLAN=1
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
ReadWritePaths=/var/lib/seo-intelligence
UNIT
fi

systemctl daemon-reload
systemctl enable --now seo-intelligence-sicherung.timer >/dev/null
if [ "${AKTIVIEREN:-}" = "1" ]; then
  systemctl enable --now seo-intelligence-{taeglich,woechentlich,monatlich}.timer >/dev/null
  nginx -t && systemctl reload nginx
fi
systemctl restart seo-center.service
sleep 2
systemctl is-active seo-center.service
if [ "${AKTIVIEREN:-}" = "1" ]; then echo "Eingeschaltet. Nächste Läufe:"; systemctl list-timers 'seo-intelligence-*' --no-pager; else echo "Vorbereitet, nichts läuft von selbst. Schlüssel in $EINSTELLUNGEN eintragen, dann mit AKTIVIEREN=1 noch einmal."; fi
