#!/bin/bash
# ==================================================================
# qontex.de auf dem Server qx: echte 301-Weiterleitungen für alte Adressen, Schutz-Kopfzeilen
# und prüfbarer Zwischenspeicher für HTML (no-cache statt no-store).
#
#   ssh qx 'bash -s' < scripts/server/nginx-seo.sh
#
# Legt vorher eine Sicherung an. Besteht die neue Fassung „nginx -t“ nicht, kommt die alte zurück,
# und es ändert sich nichts. Mehrfach ausführbar. Zurück: Sicherung zurückkopieren, nginx neu laden.
# ==================================================================
set -euo pipefail
EINTRAG=$(readlink -f /etc/nginx/sites-enabled/qontex)
KOPF=/etc/nginx/snippets/qontex-kopfzeilen.conf
WEGE=/etc/nginx/snippets/qontex-weiterleitungen.conf
SICHERUNG=/root/nginx-sicherung/qontex.$(date +%F-%H%M%S)
install -d -m 700 /root/nginx-sicherung
cp -p "$EINTRAG" "$SICHERUNG"

# add_header wird nicht vererbt, sobald ein Abschnitt eigene setzt. Deshalb ein Schnipsel für alle.
cat > "$KOPF" <<'CONF'
add_header Strict-Transport-Security "max-age=31536000" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header X-Frame-Options "SAMEORIGIN" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
CONF

{
  # Nicht als „location“: nginx springt für „/“ intern selbst auf /index.html, das gäbe eine Endlosschleife.
  # $request_uri ist dagegen immer die Adresse, die der Besucher aufgerufen hat.
  echo 'if ($request_uri ~ "^/index\.html") { return 301 /; }'
  while read -r alt neu; do
    echo "location = $alt/ { return 301 $neu; }"
    echo "location = $alt { return 301 $neu; }"
  done <<'LISTE'
/leistungen/webseiten /leistungen/webentwicklung/
/leistungen/seo-ki-agenten /leistungen/seo-marketingautomatisierung/
/leistungen/marketing-automatisierung /leistungen/seo-marketingautomatisierung/
/leistungen/online-marketing /leistungen/seo-marketingautomatisierung/
/leistungen/social-media /leistungen/seo-marketingautomatisierung/
/leistungen/crm-vertrieb /loesungen/crm-automatisierung/
/leistungen/ki-agenten /loesungen/ki-agenten/
/leistungen/dashboards /loesungen/business-tools/
/automatisierung /leistungen/prozessautomatisierung/
LISTE
} > "$WEGE"

python3 - "$EINTRAG" <<'PY'
import re, sys
pfad = sys.argv[1]
s = open(pfad).read()
kopf = "include /etc/nginx/snippets/qontex-kopfzeilen.conf;"
if kopf not in s:
    s = s.replace("    index index.html;\n", f"    index index.html;\n\n    {kopf}\n    include /etc/nginx/snippets/qontex-weiterleitungen.conf;\n", 1)
    for zeile in ('add_header Cache-Control "public, immutable"; }', 'add_header Cache-Control "public"; }'):
        s = s.replace(zeile, zeile[:-1] + kopf + " }", 1)
    # HTML darf zwischengespeichert werden, wird aber bei jedem Aufruf auf Änderungen geprüft
    s = s.replace('add_header Cache-Control "no-store"; }', 'add_header Cache-Control "no-cache"; ' + kopf + " }", 1)
if s.count(kopf) != 4:
    sys.exit("Der Eintrag sieht anders aus als erwartet. Nichts geändert.")
open(pfad, "w").write(s)
PY

if nginx -t; then
  systemctl reload nginx
  echo "Fertig. Sicherung: $SICHERUNG"
else
  cp -p "$SICHERUNG" "$EINTRAG"
  echo "Die neue Fassung war fehlerhaft, die alte ist wieder da." >&2
  exit 1
fi
