#!/usr/bin/env bash
# Refresh data/pricing.json from the product's public commercial catalog.
#
# The pricing page, the JSON-LD offers and llms.txt all render from
# data/pricing.json, whose shape is exactly the response of the console's
# unauthenticated GET /api/v1/pricing. Run this after a catalog change so the
# site cannot advertise prices the product does not charge.
#
# Use the Global API: the mainland build omits Stripe rows from its response,
# while the Global response carries both the USD and the CNY rows.
#
#   scripts/sync-pricing.sh                       # https://api.atoloa.com
#   scripts/sync-pricing.sh http://localhost:8080 # a local dev server
set -euo pipefail

api="${1:-https://api.atoloa.com}"
here="$(cd "$(dirname "$0")/.." && pwd)"
out="$here/data/pricing.json"
tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT

curl -fsS --max-time 20 "$api/api/v1/pricing" \
  | jq --arg src "$api/api/v1/pricing" --arg at "$(date -u +%Y-%m-%d)" \
       '{snapshot: {source: $src, taken: $at}} + .' >"$tmp"

# Refuse to overwrite the snapshot with an empty or malformed catalog.
jq -e '.plans | length > 0' "$tmp" >/dev/null
mv "$tmp" "$out"
trap - EXIT
echo "updated $out from $api ($(jq '.plans | length' "$out") plans)"
