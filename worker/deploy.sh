#!/usr/bin/env bash
# Deploys the Lotwise Poster helper to your free Cloudflare account – one command:
#   bash worker/deploy.sh
# First run on a computer: Wrangler opens the browser once to log in to Cloudflare.
# Then it asks for TIKTOK_CLIENT_KEY / TIKTOK_CLIENT_SECRET if they are not stored at Cloudflare yet
# (typed input is hidden and goes straight to Cloudflare – nothing is written to disk or this repo).
# In GitHub Actions (--ci) the two values come from the repository secrets of the same name, if set.
set -euo pipefail
cd "$(dirname "$0")"
W=(npx --yes wrangler@4.177.0)
KV_TITLE="lotwise-tiktok-sessions"
CI_MODE=0; [ "${1:-}" = "--ci" ] && CI_MODE=1

kv_id() {
  "${W[@]}" kv namespace list 2>/dev/null | node -e '
    let s = ""; process.stdin.on("data", (d) => (s += d)).on("end", () => {
      const i = s.indexOf("["); const list = i < 0 ? [] : JSON.parse(s.slice(i));
      const n = list.find((x) => x.title === process.argv[1]); process.stdout.write(n ? n.id : "");
    });' "$KV_TITLE"
}

ID="$(kv_id)"
if [ -z "$ID" ]; then
  echo "Creating the storage for connections (Workers KV: $KV_TITLE) …"
  "${W[@]}" kv namespace create "$KV_TITLE" >/dev/null
  ID="$(kv_id)"
fi
[ -n "$ID" ] || { echo "Could not find or create the KV namespace $KV_TITLE." >&2; exit 1; }

# temporary config with the KV id filled in (git-ignored, removed at the end)
sed "s/KV_NAMESPACE_ID/$ID/" wrangler.toml > .deploy.toml
trap 'rm -f .deploy.toml' EXIT

OUT="$("${W[@]}" deploy -c .deploy.toml 2>&1)" || { echo "$OUT"; exit 1; }
echo "$OUT" | grep -v -i 'secret' || true
URL="$(echo "$OUT" | grep -o 'https://[A-Za-z0-9.-]*\.workers\.dev' | head -1 || true)"

HAVE="$("${W[@]}" secret list -c .deploy.toml 2>/dev/null || echo '[]')"
for NAME in TIKTOK_CLIENT_KEY TIKTOK_CLIENT_SECRET; do
  if [ "$CI_MODE" = 1 ]; then
    VAL="${!NAME:-}"
    if [ -n "$VAL" ]; then printf '%s' "$VAL" | "${W[@]}" secret put "$NAME" -c .deploy.toml >/dev/null && echo "$NAME stored at Cloudflare."; fi
  elif ! echo "$HAVE" | grep -q "\"$NAME\""; then
    echo "Please paste $NAME (from the TikTok developer portal) and press Enter – the input stays hidden:"
    "${W[@]}" secret put "$NAME" -c .deploy.toml
  fi
done

echo ""
echo "Helper address: ${URL:-see the Cloudflare dashboard → Workers & Pages → lotwise-tiktok}"
if [ -n "$URL" ]; then
  echo "Check: $(curl -s "$URL/health" || echo 'not reachable yet – try again in a minute')"
  [ -n "${GITHUB_STEP_SUMMARY:-}" ] && printf '### Lotwise Poster helper\n\nAddress: `%s`\n\nHealth: `%s`\n' "$URL" "$(curl -s "$URL/health")" >> "$GITHUB_STEP_SUMMARY"
fi
