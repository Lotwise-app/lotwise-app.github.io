# CoinGecko-Coin-Infos einrichten (kostenloser Demo-Key)

Lotwise zeigt zu jedem Paar optional Coin-Infos von CoinGecko: Logo, Rang, Marktkapitalisierung, Volumen,
Umlaufmenge, Kategorie, Allzeithoch/-tief mit Datum und den Abstand zum Allzeithoch. Diese Daten lädt **einmal täglich
ein GitHub-Action-Job** (`.github/workflows/coins.yml`) und speichert sie in `data/coins.json`. Der Browser der Nutzer
spricht CoinGecko nie mit einem Schlüssel an – der Schlüssel liegt **nur** als GitHub-Secret im Job.

Ohne Schlüssel funktioniert alles andere normal; die Coin-Infos werden dann einfach ausgeblendet.

## 1. Kostenlosen Demo-Key holen

1. Öffne <https://www.coingecko.com/en/developers/dashboard> und lege ein kostenloses Konto an (E-Mail genügt).
2. Wähle den Plan **„Demo“ (kostenlos)** – keine Zahlungsdaten nötig.
3. Klicke im Developer-Dashboard auf **„+ Add New Key“** und gib einen Namen ein, z. B. `lotwise`.
4. Kopiere den Schlüssel (beginnt meist mit `CG-`).

Grenzen des Demo-Plans (Stand Dezember 2026): rund 30 Aufrufe pro Minute und 10 000 pro Monat. Der Lotwise-Job macht
etwa 140 Aufrufe pro Tag (≈ 4 300 pro Monat) und wartet 2,5 s zwischen zwei Aufrufen – das passt sicher hinein.

## 2. Als GitHub-Secret eintragen

1. Öffne das Repository auf GitHub: **Settings → Secrets and variables → Actions**.
2. Klicke **„New repository secret“**.
3. Name: `COINGECKO_API_KEY` (genau so schreiben).
4. Secret: den kopierten Schlüssel einfügen → **„Add secret“**.

Den Schlüssel **nie** in Code, Issues, Commits oder Chat einfügen. GitHub zeigt ihn nach dem Speichern nicht mehr an und
blendet ihn in Logs automatisch aus.

## 3. Job einmal von Hand starten

1. **Actions → „Coin infos“ → „Run workflow“** (Branch `main`).
2. Nach wenigen Minuten erscheint ein Commit `chore(coins): daily coin infos from CoinGecko` mit `data/coins.json`.
3. Danach läuft der Job jeden Tag automatisch (05:17 UTC), nach dem Paar-Job „Tradable pairs“ (03:41 UTC).

## Was angezeigt wird – und was nicht

- **Zuordnung pro Börse:** Ein Ticker wie `TRUMP` kann auf zwei Börsen zwei verschiedene Coins sein. Lotwise nimmt die
  Zuordnung, die CoinGecko für genau diese Börse führt. Ist sie nicht eindeutig, werden **keine** Infos gezeigt
  („lieber keine Infos als falsche“).
- **Quelle + Datum** stehen bei jeder Zahl, dazu der Hinweis „Daten von CoinGecko“ mit Link (CoinGecko-Bedingungen).
- Keine Signale, keine Empfehlungen – nur Fakten als Lernhilfe.

## Schlüssel entfernen oder wechseln

Secret unter **Settings → Secrets and variables → Actions** löschen oder mit „Update“ ersetzen. Ohne Secret überspringt
der Job; die zuletzt geladene `data/coins.json` bleibt bis zur nächsten erfolgreichen Aktualisierung stehen. Wer die
Infos sofort ausblenden will, löscht `data/coins.json` im Repository.
