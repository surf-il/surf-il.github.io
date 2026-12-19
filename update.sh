#!/bin/bash
# Refreshes the forecast data in index.html from GoSurf. index.html changes only if all four cities parse.
set -euo pipefail
export TZ=Asia/Jerusalem
cd "$(dirname "$0")"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
for g in tel-aviv bat-yam herzliya-marina haifa-peak; do
  curl -fsSL -m 45 --retry 2 -o "$T/$g.html" "https://gosurf.co.il/forecast/$g"
done
cp index.html "$T/new.html"
/usr/bin/perl update.pl "$T/new.html" "$T"
today=$(date +%d/%m)
[ "$(grep -c "^\['$today'\|days:\[\$" "$T/new.html")" -ge 4 ] && [ "$(grep -c "^\['$today'" "$T/new.html")" -eq 4 ] || { echo "ERROR: forecast does not start today"; exit 1; }
cp index.html index.previous.html
cp "$T/new.html" index.html
echo "OK $(grep '^const META=' index.html)"
