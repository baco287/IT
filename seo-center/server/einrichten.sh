#!/bin/bash
# ==================================================================
# SEO Center online (nur Ansicht) auf dem QonteX-Server qx einrichten oder erneuern.
# Adresse: https://qontex.de/seo-center/ (Benutzername und Passwort, siehe seo-center/README.md)
#
# Aufruf vom Mac (als root auf qx), die Passwortzeile kommt über die Eingabe:
#   ssh qx 'bash -s' < seo-center/server/einrichten.sh            (ohne neues Passwort)
#   … oder mit Passwortzeile „benutzer:hash“ in SEO_HTPASSWD (nur der Hash, nie das Passwort)
#
# Was es tut:
#   - Benutzer seo-center, Klon von baco287/IT unter /opt/seo-center/repo (öffentlich, ohne Schlüssel)
#   - Dienst seo-center (node seo-center/server.mjs mit SEO_NUR_LESEN=1 auf 127.0.0.1:3710),
#     holt beim Start den neuesten Stand von main; Neustart jede Nacht um 4:30 Uhr
#   - nginx: /seo-center/ im Server-Eintrag von qontex.de, mit Passwort, nicht für Suchmaschinen
# ==================================================================
set -euo pipefail

BENUTZER=seo-center
HEIM=/opt/seo-center
REPO=$HEIM/repo
NGINX_SITE=/etc/nginx/sites-available/qontex
SCHNIPSEL=/etc/nginx/snippets/seo-center.conf
PASSWORTDATEI=/etc/nginx/seo-center.htpasswd

id "$BENUTZER" >/dev/null 2>&1 || useradd --system --home-dir "$HEIM" --create-home --shell /usr/sbin/nologin "$BENUTZER"
if [ ! -d "$REPO/.git" ]; then
  runuser -u "$BENUTZER" -- git clone --quiet --depth 1 https://github.com/baco287/IT.git "$REPO"
fi
runuser -u "$BENUTZER" -- mkdir -p "$REPO/seo-center/daten"

cat > /etc/systemd/system/seo-center.service <<'UNIT'
[Unit]
Description=SEO Center qontex.de (nur Ansicht)
After=network-online.target
Wants=network-online.target

[Service]
User=seo-center
WorkingDirectory=/opt/seo-center/repo
Environment=SEO_NUR_LESEN=1
Environment=PORT=3710
Environment=HOME=/opt/seo-center
# Neuesten Stand holen; schlägt das fehl (GitHub nicht erreichbar), startet es mit dem alten
ExecStartPre=-/usr/bin/git -C /opt/seo-center/repo fetch --quiet --depth 1 origin main
ExecStartPre=-/usr/bin/git -C /opt/seo-center/repo reset --quiet --hard origin/main
ExecStart=/usr/bin/node /opt/seo-center/repo/seo-center/server.mjs
Restart=on-failure
RestartSec=10
NoNewPrivileges=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=/opt/seo-center

[Install]
WantedBy=multi-user.target
UNIT

cat > /etc/systemd/system/seo-center-neustart.service <<'UNIT'
[Unit]
Description=SEO Center neu starten (holt den neuesten Stand von main)

[Service]
Type=oneshot
ExecStart=/bin/systemctl restart seo-center.service
UNIT

cat > /etc/systemd/system/seo-center-neustart.timer <<'UNIT'
[Unit]
Description=SEO Center jede Nacht neu starten

[Timer]
OnCalendar=*-*-* 04:30:00
Persistent=true

[Install]
WantedBy=timers.target
UNIT

mkdir -p /etc/nginx/snippets
cat > "$SCHNIPSEL" <<'NGINX'
# SEO Center (nur Ansicht) unter https://qontex.de/seo-center/ – eingerichtet von seo-center/server/einrichten.sh
location = /seo-center { return 301 /seo-center/; }
location ^~ /seo-center/ {
    auth_basic "SEO Center QonteX";
    auth_basic_user_file /etc/nginx/seo-center.htpasswd;
    add_header X-Robots-Tag "noindex, nofollow" always;
    add_header Cache-Control "no-store" always;
    proxy_pass http://127.0.0.1:3710/;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $remote_addr;
    proxy_read_timeout 300s;
}
NGINX

if [ -n "${SEO_HTPASSWD:-}" ]; then
  printf '%s\n' "$SEO_HTPASSWD" > "$PASSWORTDATEI"
fi
test -s "$PASSWORTDATEI" || { echo "Keine Passwortdatei $PASSWORTDATEI – bitte mit SEO_HTPASSWD aufrufen." >&2; exit 1; }
chown root:www-data "$PASSWORTDATEI"
chmod 640 "$PASSWORTDATEI"

# Schnipsel im 443-Block von qontex.de einbinden (einmalig, mit Sicherung)
if ! grep -q "snippets/seo-center.conf" "$NGINX_SITE"; then
  mkdir -p /root/nginx-sicherung
  cp -p "$NGINX_SITE" "/root/nginx-sicherung/qontex.$(date +%F-%H%M)-vor-seo-center"
  python3 - "$NGINX_SITE" <<'PY'
import sys
from pathlib import Path
p = Path(sys.argv[1]); t = p.read_text()
anker = "    error_page 404 /404.html;\n"
assert t.count(anker) == 1, "Anker nicht gefunden"
t = t.replace(anker, "    # SEO Center (nur Ansicht, mit Passwort)\n    include /etc/nginx/snippets/seo-center.conf;\n\n" + anker)
p.write_text(t)
PY
fi

systemctl daemon-reload
systemctl enable --now seo-center-neustart.timer >/dev/null
systemctl enable seo-center.service >/dev/null
systemctl restart seo-center.service
nginx -t
systemctl reload nginx
sleep 3
systemctl is-active seo-center.service
echo "SEO Center eingerichtet: https://qontex.de/seo-center/"
