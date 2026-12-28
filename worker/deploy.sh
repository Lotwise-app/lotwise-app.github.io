#!/usr/bin/env bash
# Lädt den Lotwise-Poster-Helfer in dein kostenloses Cloudflare-Konto hoch.
#   GitHub Actions:  Actions → "Deploy TikTok helper (Cloudflare Worker)" → Run workflow   (ruft: bash worker/deploy.sh --ci)
#   Mac-Terminal:    CLOUDFLARE_API_TOKEN=… CLOUDFLARE_ACCOUNT_ID=… bash worker/deploy.sh
# Jeder Schritt wird geprüft; jeder Fehler endet mit einer deutschen Meldung: welcher Schritt, warum, was zu tun ist.
# Geheimnisse (Token, Client Key, Client Secret) werden nie ausgegeben und nie auf die Platte geschrieben.
set -uo pipefail
cd "$(dirname "$0")"

CF_API="${CF_API:-https://api.cloudflare.com/client/v4}"   # nur für Tests überschreibbar
WRANGLER="${WRANGLER:-npx --yes wrangler@4.177.0}"         # nur für Tests überschreibbar
SCRIPT_NAME="lotwise-tiktok"
KV_TITLE="lotwise-tiktok-sessions"
CI_MODE=0; [ "${1:-}" = "--ci" ] && CI_MODE=1
STEP="Start"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"; rm -f .deploy.toml' EXIT

say() { printf '%s\n' "$*"; }
die() {
  # $1 = warum, $2 = was du tun musst
  say ""
  say "FEHLER im Schritt „$STEP“"
  say "  Warum: $1"
  say "  Was tun: $2"
  if [ "$CI_MODE" = 1 ]; then
    printf '::error title=Schritt „%s“ fehlgeschlagen::%s – %s\n' "$STEP" "$1" "$2"
    [ -n "${GITHUB_STEP_SUMMARY:-}" ] && printf '### ❌ Helfer nicht hochgeladen\n\n**Schritt:** %s\n\n**Warum:** %s\n\n**Was tun:** %s\n' "$STEP" "$1" "$2" >> "$GITHUB_STEP_SUMMARY"
  fi
  exit 1
}
trap 'die "Unerwarteter Fehler (Zeile $LINENO)." "Den ganzen Log dieses Laufs an Claude schicken."' ERR
step() { STEP="$1"; say ""; say "▶ $1"; }

# Leerzeichen, Tabs und Zeilenumbrüche vorne/hinten entfernen (Copy & Paste hängt oft einen Zeilenumbruch an)
trim() { local s="$1"; s="${s//$'\r'/}"; s="${s#"${s%%[![:space:]]*}"}"; s="${s%"${s##*[![:space:]]}"}"; printf '%s' "$s"; }

# JSON-Feld lesen: json <datei> <js-ausdruck mit d>
json() { node -e 'let d;try{d=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))}catch(e){process.exit(3)}const v=(new Function("d","return ("+process.argv[2]+")"))(d);process.stdout.write(v==null?"":String(v))' "$1" "$2" 2>/dev/null || true; }

# Cloudflare-API: cf <METHODE> <pfad> [json-body-datei] → Antwort in $TMP/r.json, HTTP-Code in $HTTP
cf() {
  local args=(-sS -o "$TMP/r.json" -w '%{http_code}' -X "$1" -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" -H "Content-Type: application/json")
  [ -n "${3:-}" ] && args+=(--data-binary "@$3")
  HTTP="$(curl "${args[@]}" "$CF_API$2" 2>"$TMP/curl.err")" || HTTP="000"
  [ -s "$TMP/r.json" ] || echo '{}' > "$TMP/r.json"
}
cf_ok() { [ "$(json "$TMP/r.json" 'd.success')" = "true" ]; }
cf_err() { json "$TMP/r.json" '(d.errors||[]).map(e=>e.code+": "+e.message).join("; ")||"keine Details"'; }
cf_codes() { json "$TMP/r.json" '(d.errors||[]).map(e=>e.code).join(" ")'; }

# ───────────────────────── 1. Eingaben prüfen und säubern
step "1/7 Eingaben prüfen"
command -v node >/dev/null || die "Node.js fehlt." "Node.js installieren (https://nodejs.org) und erneut starten."
NODE_V="$(node -p 'process.versions.node')"
node -e 'const [a,b]=process.versions.node.split(".").map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)' || die "Node.js $NODE_V ist zu alt – wrangler (das Cloudflare-Werkzeug) braucht mindestens Node.js 22.19." "GitHub Actions: in .github/workflows/tiktok-worker.yml node-version auf \"22\" setzen (Claude macht das). Mac: Node.js LTS von https://nodejs.org neu installieren."
command -v curl >/dev/null || die "curl fehlt." "curl installieren und erneut starten."
CLOUDFLARE_API_TOKEN="$(trim "${CLOUDFLARE_API_TOKEN:-}")"
CLOUDFLARE_ACCOUNT_ID="$(trim "${CLOUDFLARE_ACCOUNT_ID:-}")"
TIKTOK_CLIENT_KEY="$(trim "${TIKTOK_CLIENT_KEY:-}")"
TIKTOK_CLIENT_SECRET="$(trim "${TIKTOK_CLIENT_SECRET:-}")"
if [ "$CI_MODE" = 1 ]; then
  for v in "$CLOUDFLARE_API_TOKEN" "$TIKTOK_CLIENT_KEY" "$TIKTOK_CLIENT_SECRET"; do [ -n "$v" ] && printf '::add-mask::%s\n' "$v"; done
fi
export CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID
[ -n "$CLOUDFLARE_API_TOKEN" ] || die "CLOUDFLARE_API_TOKEN ist leer." "In GitHub → Settings → Secrets and variables → Actions das Secret CLOUDFLARE_API_TOKEN anlegen (Anleitung Schritt 2+3)."
[ -n "$CLOUDFLARE_ACCOUNT_ID" ] || die "CLOUDFLARE_ACCOUNT_ID ist leer." "Secret CLOUDFLARE_ACCOUNT_ID anlegen: Cloudflare → Workers & Pages → rechts „Account ID“ kopieren."
case "$CLOUDFLARE_API_TOKEN" in *[[:space:]]*) die "CLOUDFLARE_API_TOKEN enthält ein Leerzeichen in der Mitte – wahrscheinlich falsch kopiert." "Token bei Cloudflare neu kopieren (nur die eine Zeichenkette) und das Secret ersetzen.";; esac
[[ "$CLOUDFLARE_ACCOUNT_ID" =~ ^[0-9a-fA-F]{32}$ ]] || die "CLOUDFLARE_ACCOUNT_ID hat nicht das richtige Format (erwartet: 32 Zeichen aus 0-9 und a-f, z. B. 1a2b…)." "Cloudflare → Workers & Pages → rechts „Account ID“ → Kopieren-Symbol, dann das Secret ersetzen. Nicht die Zone ID und nicht die E-Mail verwenden."
if [ "$CI_MODE" = 1 ]; then
  [ -n "$TIKTOK_CLIENT_KEY" ] || die "TIKTOK_CLIENT_KEY ist leer." "Secret TIKTOK_CLIENT_KEY anlegen: TikTok-Portal → Lotwise Demo → oben „Sandbox“ → Credentials → Client key."
  [ -n "$TIKTOK_CLIENT_SECRET" ] || die "TIKTOK_CLIENT_SECRET ist leer." "Secret TIKTOK_CLIENT_SECRET anlegen: TikTok-Portal → Lotwise Demo → oben „Sandbox“ → Credentials → Client secret."
fi
say "Eingaben vorhanden (Werte werden nicht angezeigt, Leerzeichen/Zeilenumbrüche entfernt)."

# ───────────────────────── 2. Token prüfen
step "2/7 Cloudflare-API-Token prüfen"
cf GET "/user/tokens/verify"
if ! cf_ok; then cf GET "/accounts/$CLOUDFLARE_ACCOUNT_ID/tokens/verify"; fi
[ "$HTTP" != "000" ] || die "Cloudflare ist nicht erreichbar ($(head -c 200 "$TMP/curl.err"))." "In ein paar Minuten erneut „Run workflow“ starten."
cf_ok || die "Cloudflare lehnt den Token ab (HTTP $HTTP, $(cf_err))." "Cloudflare → Profil (oben rechts) → API Tokens → Create Token → Vorlage „Edit Cloudflare Workers“ → Use template → Continue → Create Token. Den neuen Token komplett kopieren und das GitHub-Secret CLOUDFLARE_API_TOKEN damit ersetzen."
[ "$(json "$TMP/r.json" 'd.result&&d.result.status')" = "active" ] || die "Der Token ist nicht aktiv (Status: $(json "$TMP/r.json" 'd.result&&d.result.status'))." "Bei Cloudflare unter API Tokens einen neuen Token mit der Vorlage „Edit Cloudflare Workers“ erstellen und das Secret ersetzen."
say "Token ist gültig."

# ───────────────────────── 3. Konto prüfen
step "3/7 Cloudflare-Konto prüfen"
cf GET "/accounts/$CLOUDFLARE_ACCOUNT_ID"
cf_ok || die "Mit diesem Token ist das Konto $CLOUDFLARE_ACCOUNT_ID nicht erreichbar (HTTP $HTTP, $(cf_err))." "Prüfen, dass CLOUDFLARE_ACCOUNT_ID die „Account ID“ deines Kontos ist und dass der Token bei „Account Resources“ dieses Konto enthält (Vorlage „Edit Cloudflare Workers“ → Account Resources: Include → dein Konto)."
say "Konto gefunden: $(json "$TMP/r.json" 'd.result&&d.result.name')"

# ───────────────────────── 4. workers.dev-Subdomain
step "4/7 workers.dev-Subdomain prüfen"
cf GET "/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/subdomain"
SUB=""; cf_ok && SUB="$(json "$TMP/r.json" 'd.result&&d.result.subdomain')"
if [ -z "$SUB" ]; then
  if [ "$HTTP" = "403" ] || [[ " $(cf_codes) " == *" 10000 "* ]]; then
    die "Der Token darf die Workers-Einstellungen nicht lesen (HTTP $HTTP, $(cf_err))." "Token mit der Vorlage „Edit Cloudflare Workers“ neu erstellen (enthält „Workers Scripts: Edit“) und das Secret CLOUDFLARE_API_TOKEN ersetzen."
  fi
  say "Noch keine workers.dev-Subdomain – ich lege eine an."
  for CAND in lotwise lotwise-app "lotwise-$(od -An -N2 -tx2 /dev/urandom | tr -d ' \n')"; do
    printf '{"subdomain":"%s"}' "$CAND" > "$TMP/sub.json"
    cf PUT "/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/subdomain" "$TMP/sub.json"
    if cf_ok; then SUB="$(json "$TMP/r.json" 'd.result&&d.result.subdomain')"; SUB="${SUB:-$CAND}"; break; fi
    say "  „$CAND“ geht nicht ($(cf_err))."
  done
  [ -n "$SUB" ] || die "Die workers.dev-Subdomain konnte nicht automatisch angelegt werden." "Cloudflare → Workers & Pages → rechts bei „Subdomain“ auf „Change“ (bzw. „Set up“) klicken, einen Namen wählen (z. B. lotwise) und speichern. Danach erneut „Run workflow“."
  say "Subdomain angelegt: $SUB.workers.dev (die Adresse kann bis zu ein paar Minuten brauchen, bis sie erreichbar ist)."
else
  say "Subdomain vorhanden: $SUB.workers.dev"
fi
URL="https://$SCRIPT_NAME.$SUB.workers.dev"

# ───────────────────────── 5. KV-Speicher
step "5/7 Speicher für Verbindungen (Workers KV) prüfen"
cf GET "/accounts/$CLOUDFLARE_ACCOUNT_ID/storage/kv/namespaces?per_page=100"
cf_ok || die "Der KV-Speicher kann nicht gelesen werden (HTTP $HTTP, $(cf_err))." "Token mit der Vorlage „Edit Cloudflare Workers“ neu erstellen (enthält „Workers KV Storage: Edit“) und das Secret ersetzen."
KV_ID="$(json "$TMP/r.json" "((d.result||[]).find(n=>n.title===\"$KV_TITLE\")||{}).id")"
if [ -z "$KV_ID" ]; then
  printf '{"title":"%s"}' "$KV_TITLE" > "$TMP/kv.json"
  cf POST "/accounts/$CLOUDFLARE_ACCOUNT_ID/storage/kv/namespaces" "$TMP/kv.json"
  cf_ok || die "Der KV-Speicher „$KV_TITLE“ konnte nicht angelegt werden (HTTP $HTTP, $(cf_err))." "Cloudflare → Storage & Databases → Workers KV → Create → Name „$KV_TITLE“ → Add. Danach erneut „Run workflow“."
  KV_ID="$(json "$TMP/r.json" 'd.result&&d.result.id')"
  say "KV-Speicher angelegt."
else
  say "KV-Speicher vorhanden."
fi
[[ "$KV_ID" =~ ^[0-9a-f]{32}$ ]] || die "Unerwartete KV-ID von Cloudflare." "Den Log an Claude schicken."

# ───────────────────────── 6. Hochladen
step "6/7 Helfer hochladen (wrangler deploy)"
sed "s/KV_NAMESPACE_ID/$KV_ID/" wrangler.toml > .deploy.toml
RC=0; OUT="$($WRANGLER deploy -c .deploy.toml 2>&1)" || RC=$?
# Ausgabe zeigen, aber ohne Zeilen, die Secrets erwähnen
printf '%s\n' "$OUT" | grep -v -i -E 'secret|token' | tail -40 || true
if [ "$RC" != 0 ]; then
  HINT="Den Log an Claude schicken."
  case "$OUT" in
    *"Authentication error"*|*"10000"*) HINT="Token mit der Vorlage „Edit Cloudflare Workers“ neu erstellen und das Secret CLOUDFLARE_API_TOKEN ersetzen.";;
    *"workers.dev subdomain"*|*"10063"*) HINT="Cloudflare → Workers & Pages → bei „Subdomain“ einen Namen festlegen, dann erneut „Run workflow“.";;
    *"verify your email"*|*"email"*"verif"*) HINT="Die Bestätigungs-E-Mail von Cloudflare öffnen und die Adresse bestätigen, dann erneut „Run workflow“.";;
    *"requires at least Node.js"*) HINT="Node.js ist zu alt für wrangler – mindestens Node.js 22.19 verwenden.";;
    *"ENOTFOUND"*|*"ETIMEDOUT"*|*"fetch failed"*) HINT="Netzwerkproblem – in ein paar Minuten erneut „Run workflow“.";;
  esac
  die "wrangler deploy ist fehlgeschlagen (Exit-Code $RC, Details direkt darüber)." "$HINT"
fi
say "Helfer hochgeladen."

# ───────────────────────── 7. TikTok-Schlüssel als Cloudflare-Secrets
step "7/7 TikTok-Schlüssel als Cloudflare-Secrets speichern"
put_secret() {
  # Wert geht per stdin an node → JSON-Datei mit Rechten 600 im Temp-Ordner, nie in argv oder Log
  printf '%s' "$2" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(JSON.stringify({name:process.argv[1],text:s,type:"secret_text"})))' "$1" > "$TMP/s.json"
  chmod 600 "$TMP/s.json"
  cf PUT "/accounts/$CLOUDFLARE_ACCOUNT_ID/workers/scripts/$SCRIPT_NAME/secrets" "$TMP/s.json"
  rm -f "$TMP/s.json"
  cf_ok || die "$1 konnte nicht gespeichert werden (HTTP $HTTP, $(cf_err))." "Token mit der Vorlage „Edit Cloudflare Workers“ neu erstellen und das Secret ersetzen – oder den Wert von Hand eintragen: Cloudflare → Workers & Pages → $SCRIPT_NAME → Settings → Variables and Secrets → Add → Typ „Secret“, Name $1."
  say "$1 gespeichert."
}
for NAME in TIKTOK_CLIENT_KEY TIKTOK_CLIENT_SECRET; do
  VAL="${!NAME}"
  if [ -n "$VAL" ]; then
    put_secret "$NAME" "$VAL"
  elif [ "$CI_MODE" = 0 ]; then
    printf 'Bitte %s einfügen (Eingabe bleibt unsichtbar) und Enter drücken: ' "$NAME"
    IFS= read -rs VAL || true; say ""
    VAL="$(trim "$VAL")"
    [ -n "$VAL" ] || die "$NAME wurde nicht eingegeben." "Erneut starten und den Wert aus dem TikTok-Portal einfügen."
    put_secret "$NAME" "$VAL"
  fi
done

# ───────────────────────── Ergebnis
say ""
say "Prüfe $URL/health …"
HEALTH=""
for i in 1 2 3 4 5 6; do
  HEALTH="$(curl -s -m 10 "$URL/health" 2>/dev/null || true)"
  case "$HEALTH" in *'"ok"'*) break;; esac
  sleep 10
done
case "$HEALTH" in
  *'"configured":true'*) STATE="läuft, TikTok-Schlüssel sind gesetzt";;
  *'"ok"'*) STATE="läuft, aber TikTok-Schlüssel fehlen noch";;
  *) STATE="noch nicht erreichbar – eine neue workers.dev-Adresse braucht manchmal ein paar Minuten. Später $URL/health im Browser öffnen.";;
esac
say ""
say "✅ FERTIG"
say "Helfer-Adresse: $URL"
say "Zustand: $STATE"
say "Nächster Schritt: diese Adresse an Claude schicken (kommt in tiktok/worker.json)."
if [ -n "${GITHUB_STEP_SUMMARY:-}" ]; then
  printf '### ✅ Lotwise-Poster-Helfer hochgeladen\n\n**Adresse:** `%s`\n\n**Zustand:** %s\n\nNächster Schritt: diese Adresse an Claude schicken.\n' "$URL" "$STATE" >> "$GITHUB_STEP_SUMMARY"
fi
