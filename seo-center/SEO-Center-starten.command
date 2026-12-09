#!/bin/zsh
# SEO Center von qontex.de starten: Doppelklick genügt.
# Öffnet http://127.0.0.1:3710 im Browser. Zum Beenden dieses Fenster schließen.
cd "$(dirname "$0")"
if lsof -ti :3710 >/dev/null 2>&1; then
  echo "SEO Center läuft schon."
  open "http://127.0.0.1:3710"
  exit 0
fi
(sleep 1.5 && open "http://127.0.0.1:3710") &
exec node server.mjs
