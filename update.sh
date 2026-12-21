#!/bin/bash
# Refreshes the forecast data in index.html from GoSurf, with wave heights from the Israel Meteorological Service. index.html changes only if the four main cities parse;
# the optional pages (netanya, ashdod, ashqelon and the maaravi beach in Tel Aviv, shown only in the test version) never stop the update.
set -euo pipefail
export TZ=Asia/Jerusalem
cd "$(dirname "$0")"
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
for g in tel-aviv bat-yam herzliya-marina haifa-peak; do
  curl -fsSL -m 45 --retry 2 -o "$T/$g.html" "https://gosurf.co.il/forecast/$g"
done
for g in netanya ashdod ashqelon maaravi; do
  curl -fsSL -m 45 --retry 2 -o "$T/$g.html" "https://gosurf.co.il/forecast/$g" || echo "optional page $g not available"
done
# official hourly wave heights; a failure here is not fatal (the page falls back to GoSurf)
for l in 2 14 17 3 7 6 12; do curl -fsSL -m 25 --retry 1 -o "$T/ims-$l.json" "https://ims.gov.il/he/forecast_data/$l" || echo "IMS $l not available"; done
cp index.html "$T/new.html"
/usr/bin/perl update.pl "$T/new.html" "$T"
today=$(date +%d/%m)
# update.pl already stops if a main city does not start today; this double-checks that at least the four main cities do
[ "$(grep -c "^\['$today'" "$T/new.html")" -ge 4 ] || { echo "ERROR: forecast does not start today"; exit 1; }
cp index.html index.previous.html
cp "$T/new.html" index.html
echo "OK $(grep '^const META=' index.html)"
# daily sea record for the 30-day statistics (test version); never fails the update
/usr/bin/perl history.pl index.html history.json || echo "WARNING: history not saved"
