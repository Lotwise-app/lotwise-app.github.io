# HANDOFF – Lotwise (Stand: 2026-12-13, ca. 21:00 UTC)

Diese Datei ist dafür da, dass eine neue Sitzung nahtlos weitermachen kann. Zuerst ganz lesen.
Sprache mit dem Auftraggeber: **Deutsch** (Berichte, Rückfragen, Zusammenfassungen).

---

## 1. Regeln (verbindlich, vom Auftraggeber)

### Selbstständig live gehen (Merge auf `main`)
Merge ohne Rückfrage **nur**, wenn ALLES erfüllt ist:
1. CI komplett grün – nichts übersprungen, keine Schwellen gelockert.
2. Unit-Tests (`npm test`) + Playwright Desktop + Handy (390×844, Touch) PASS.
3. Alle 7 Sprachen: de, en, tr, ar (RTL), es, ru, pt. `src/i18n/translation-review.md` pflegen.
4. `QA_REPORT.md`: alle Punkte PASS („NOT TESTED“ nur mit Begründung).
5. Keine CSP- oder Konsolenfehler.
6. Lighthouse nicht schlechter als die Vorversion (/, de/trade, de/journal, de/learn).
7. Regressionstests grün.
8. `google39e7b221d6f55c40.html` vorhanden – **NIEMALS löschen**.

Nach dem Live-Gang: Live-Smoke-Test (Start/Rechner/Üben/Lernen/Pro × de/tr/ar × Desktop/Handy).
**Wenn etwas kaputt ist: sofort revert, dann fixen.**
Bericht auf Deutsch: Version, CI-Link, Screenshots. Nie mit rotem CI mergen.
Jeder Teil: eigener Branch + eigener PR, Selbst-Merge nach obiger Regel, kurzer deutscher Bericht, am Ende ein Gesamtbericht.

### Inhalt
- Keine Signale, keine Kauf-/Verkaufsempfehlungen, keine Bewertungen wie „bullisch/bärisch“, keine Gewinn- oder Trefferquoten-Versprechen.
- Immer Long- UND Short-Lesart. Hinweis „Lernhilfe – Lesart eines Modells“.
- Kein Look-ahead: Live und Replay identisch; ein Muster ist „Kandidat“, bis eine Kerze jenseits der Linie **schließt**.
- Keine fremden Bilder, Grafiken oder Texte kopieren. Alle Lernbilder selbst als SVG aus echten Kerzen erzeugen, mit denselben Detektoren wie im Chart.
- Nur eigene Backtests mit Methode, Zeitraum, Stichprobe, Gebühren und dem Hinweis „Vergangenheit ≠ Zukunft“.
- Quelle + Zeit bei jeder Zahl. Wenn eine Quelle blockiert ist, ehrlich „Daten gerade nicht verfügbar“ anzeigen.
- „nix verändern nur verbessern“: bestehende Funktionen und Nutzerdaten (localStorage) nie beschädigen.

### Technik
- Kein Server, keine Konten, keine Cloud-Datenbank, keine kostenpflichtigen Dienste. Alles im Browser, Daten bleiben lokal.
- Keine externen Bibliotheken per CDN zur Laufzeit.
- API-Keys **nur** als GitHub Secret im Job, nie im Browser oder Code.
- Nie die E-Mail des Nutzers an externe Dienste senden.

---

## 2. Arbeitsweise (Repo)

- Repo: `Lotwise-app/lotwise-app.github.io` (GitHub Pages, statisch).
  Quellen in `src/` → `npm run build` → Repo-Wurzel (gebaute Dateien werden mit committet). CI prüft `git diff --exit-code`.
- Tests:
  - `npm test` (scripts/test.mjs; Dateiliste ≈ Zeile 60–80, Unit-Test-Liste weiter unten);
  - Browser-Suite: `LW_ONLY="<abschnitt>" python3 tests/browser_test.py`.
- gh: nur REST (`gh api …`).
  - PR erstellen: `gh api repos/Lotwise-app/lotwise-app.github.io/pulls -f title=… -f head=… -f base=main -F body=@datei`;
  - Merge: `gh api -X PUT …/pulls/N/merge -f merge_method=merge`.
  - Die pages-API ist vom Proxy gesperrt.
- Commit-Trailer:
  `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` + `Claude-Session: …`.
  Der PR-Text endet mit „🤖 Generated with [Claude Code](https://claude.com/claude-code)“.
- Version erhöhen in:
  - `sw.js` (`lotwise-vX.Y.Z`);
  - „Lotwise vX.Y.Z“;
  - `VERSION =` in lotwise-guide.js und scripts/gen-knowledge.mjs;
  - `version:` in learn-app;
  - `"v":"…"`.
- Live-Check: `curl -s https://lotwise-app.github.io/sw.js | grep -o 'lotwise-v[0-9.]*'`.
- Echte Kerzen für die Musterbibliothek: Binance-Archiv (data.binance.vision, Monats-ZIPs; erreichbar über S3 `s3-ap-northeast-1.amazonaws.com/data.binance.vision/...`).
  - Erzeugung: `LW_PATTERN_RAW=<csv-ordner> node scripts/gen-pattern-lib.mjs`;
  - Umfang: 10 Coins × 1h/4h/1d × 2021–2024.

---

## 3. Status der Teile

| Teil | Version | PR | Status |
|---|---|---|---|
| v3.6.1 Werkzeugleiste + CI-Rennen | 3.6.1 | #36 | ✅ fertig, live gewesen |
| A – SMC-Upgrade, Chartlesen, Ordertypen | 3.7.0 | #37 | ✅ fertig, live gewesen |
| B – Wachstum messbar + Teilen | 3.8.0 | #38 | ✅ fertig, **live (aktuelle Live-Version 3.8.0)** |
| C – Order Flow, Optionen, Makro, Quant | 3.9.0 | #39 | ⚠️ **gemergt, aber NICHT live** (siehe 4.) |
| D – Chart- & Kerzenmuster + Zusatz | 4.0.0 | – | 🔧 in Arbeit, Branch `claude/v4.0.0-patterns` (gepusht, noch kein PR) |
| E – alle handelbaren Coins + CoinGecko | 4.1.0 (geplant) | – | ⏳ Auftrag erhalten, **nicht begonnen** |

### C (v3.9.0) – offen
- Pages-Deploy für main `282bbcc3` ist gescheitert (GitHub: „Deployment failed, try again later“, 3 Versuche + 1 geplanter Versuch). Live ist deshalb noch 3.8.0.
  → Erneut auslösen: `gh api -X POST repos/Lotwise-app/lotwise-app.github.io/actions/runs/49157509136/rerun-failed-jobs`, oder ein neuer Push auf main (der News-Job pusht alle 30 Min).
- Das CI auf main für `282bbcc3` ist **rot** wegen 1 wackeligen Browser-Test: „timeframes: live 1m update builds the current 3m candle“. Der Test hängt an der echten Uhr (Minutengrenze); im PR-CI war er grün.
  → Fix: im Test eine feste Uhr bzw. Kerzenzeit benutzen, dann neu laufen lassen. Erst danach gilt main als grün.
- Danach:
  - Live-Smoke-Test 3.9.0 (`live_smoke.py`);
  - deutscher v3.9-Bericht mit CI-Link https://github.com/Lotwise-app/lotwise-app.github.io/actions/runs/49155277660 (PR-CI grün), Lighthouse `/` 99/100/96/100, de/trade 79, de/journal 86, de/learn 75, Screenshots.

### D (v4.0.0) – erledigt auf dem Branch
- Detektoren `src/chart-patterns.js`, `src/candle-patterns.js`:
  - Look-ahead-Fix: Bestätigung erst ab foundAt; Einstieg = bestätigender Schluss;
  - `outcome` und `stats` für Kerzenmuster.
- Overlay „Muster“ auf /trade/ (`src/trade/patterns-ui.js`):
  - Chart- und Kerzenmuster, max. 2 aktiv, „Warum?“, Lernplan Long+Short, „Im Rechner planen“;
  - Daytrading-Werkzeuge in `src/daytrade.js` (Tageslinien, Sessions mit DST, ORB 15/30/60, MTF, Liquidität, News ±15 Min, Kostencheck > 20 %).
- Regeltexte in 7 Sprachen: `src/candle-rules-i18n.js`, `src/pattern-i18n.js`.
- Musterbibliothek:
  - `src/learn/pattern-lib-data.js`: echte Kerzen, erneut erkannt, gleiche Detektoren; eigene Statistik je TF, Kosten 0,1 % + 2 × 0,05 %;
  - `src/learn/pattern-lib.js`: Long+Short-SVG, Regelkarte, Fehler, Lernplan, Statistik, 2 Quizfragen, Replay-Link.
  - Für 17 seltene Kerzenmuster gibt es im Archiv kein echtes Beispiel; dort wird ehrlich ein Hinweis angezeigt.
- Kursstufe 10 „Chart- & Kerzenmuster“ (`scripts/learn-content/stage10.mjs`, `tests10.mjs`, `/learn/10/`):
  - 6 Lektionen, darunter „5 Regeln für Chartmuster“ und „Daytrading mit Mustern“ (Risikohinweis: monatelang Papertrading);
  - Texte „10 Stufen“ überall angepasst.
- Seite `/learn/patterns/` (`src/learn/pattern-practice.js`):
  - Spickzettel (Druck + PNG teilen);
  - Übungsmodi „Muster erkennen“ und „50 Muster“ (bewertet nach Regelkarte; lokal in `lw_pat50`);
  - 4-Schritte-Lernplan auf der Kursstartseite.
- Replay-Übergabe: `/trade/?from=learn&at=…&pat=chart|candle|day` startet 40 Kerzen vor dem Beispiel und schaltet die Ebene nur für diesen Besuch ein (gespeicherte Wahl bleibt).
- Lexikon: +7 Begriffe (Candidate, Confirmation, Fakeout, Measured Move, Neckline, Pattern context, ORB).
- Lehrer:
  - Vorlagen „2 Chartmuster finden“ und „3 Kerzenmuster im Kontext“ (7 Sprachen);
  - Kapitel 9.x/10.x sind wählbar (nur mit cv 2).
- Wirtschaftskalender: Makro-Job lädt den BLS-iCalendar (ohne Schlüssel; CPI, NFP, PPI, JOLTS, ECI) → `data/macro.json` `events`.
  - Wenn das scheitert: „News: Daten gerade nicht verfügbar“.
  - **Ungetestet gegen die echte Quelle** (bls.gov ist in der Sandbox gesperrt); BLS kann Bots blocken.
- Unit-Tests grün:
  - pattern_i18n 1830, pattern_lib 225, pattern_lib_ui 1043, pattern_practice 507;
  - learn_course 17638, teacher_core 115, macro 20; chart/candle-Tests grün.

### D – noch offen (in dieser Reihenfolge)
1. `tests/macro_test.mjs`: Tests für `parseBlsIcs` / `easternToUtc` ergänzen:
   - CPI 08:30 ET im Januar → 13:30Z, im Juli → 12:30Z, DST-Grenze;
   - Ganztags-Eintrag ignorieren;
   - kaputte Datei → [];
   - Validator lehnt fremde Keys ab.
2. Browser-Tests (Abschnitt „v4.0.0 patterns“ in tests/browser_test.py erweitern):
   - /learn/10/ Karten + Quiz;
   - /learn/patterns/ (Spickzettel 85 Muster, 50er-Runde, PNG);
   - Replay-Übergabe mit `at` + `pat`;
   - Lehrer-Vorlagen;
   - Handy 390×844;
   - ar RTL.
3. Performance prüfen: Detektoren < 150 ms auf 1 000 Kerzen; keine Label-Überlappung.
4. Version 4.0.0 überall, CHANGELOG, QA_REPORT (v4.0-Abschnitt), translation-review.md, docs/muster_methodik.md ergänzen (Spickzettel / Übung / BLS).
5. PR erstellen, CI grün, Lighthouse vergleichen, Merge, Live-Smoke.
6. Deutscher Bericht mit Screenshots: 3 Chart- und 3 Kerzenmuster live, Spickzettel, Übungsmodus.

### E (Teil E) – noch nicht begonnen. Auftrag in Kurzform
1. **Paarliste**
   - Börsen: OKX, Binance, Bybit, Bitget, Gate, MEXC, BingX, Hyperliquid.
   - Inhalt: öffentliche Liste aller USDT/USDC-Spot- und Perp-Paare (ohne Key).
   - Ablauf: täglicher GitHub-Job → `data/symbols.json` (komprimiert); der Browser aktualisiert beim Start, wenn die Liste älter als 24 h ist.
   - Felder je Paar: symbol, exchange, spot/perp, tick size, min qty/step, contract size, max leverage (falls öffentlich), 24h-Volumen.
2. **Nutzung**
   - Rechner, Üben (Live + Replay), Journal, Pro und Lernen nutzen die Liste.
   - Positionsgröße auf den echten Step und die Kontraktgröße runden.
3. **Suche**
   - Suche über alle Paare (< 50 ms am Handy), Favoriten (lokal), zuletzt genutzt.
   - Filter: Börse, Spot/Perp, Kategorie, Mindest-24h-Volumen (Standard ≥ 1 Mio USD, einstellbar).
   - Warnungen bei wenig Volumen, großem Spread oder neu gelistet (< 30 Tage): „Hohes Risiko: geringe Liquidität / neu gelistet“.
   - Keine Kerzen laden für Paare, die nicht geöffnet sind.
4. **CoinGecko** (nur Zusatzinfos)
   - Täglicher Job → `data/coins.json` (Name, Logo, Market Cap, Rang, Umlauf, Kategorie, ATH/ATL mit Datum).
   - Key nur als Secret `COINGECKO_API_KEY`; Rate-Limits einhalten.
   - Ticker sicher zuordnen: bei Unsicherheit keine Infos statt falscher.
   - Anzeige im Chart-Kopf und auf einer Coin-Info-Seite mit „Daten von CoinGecko“ + Link.
   - Ohne Key: Infos ausblenden, alles andere läuft weiter.
   - Doku: `docs/coingecko_setup.md`.
5. **Tests**
   - Rundung Long+Short für mehrere Paare und Börsen;
   - Ticker-Verwechslung;
   - Volumenfilter und Warnungen;
   - Ausfall einer Börse oder von CoinGecko → ehrliche Meldung, der Rest läuft weiter;
   - deutscher Bericht mit Paarzahl je Börse + Screenshots von Suche und Coin-Info (Desktop + Handy).

---

## 4. Bekannte Probleme

- **GitHub Pages „Deployment failed, try again later“** (Lauf 49157509136, Job „deploy“). Ein GitHub-Problem, nicht unser Code (Build grün). Erneut auslösen oder auf den nächsten Push warten. Erst danach den Live-Smoke-Test machen.
- **Wackeliger Test** „timeframes: live 1m update builds the current 3m candle“ (main-CI rot). Fixen, siehe 3.C.
- „v3.1.0 brokers“, icmarkets XAUUSD: unter Volllast gelegentlich ein Timeout; einzeln PASS.
- `data/macro.json` ist noch leer (`generatedAt: null`): Der Makro-Job läuft erst täglich auf main (cron 06:17 UTC). Bis dahin zeigen Pro und News ehrlich „nicht verfügbar“.
- Workflow „Deploy Pages“ (Actions-Deploy) ist vorbereitet, wird aber übersprungen, solange Pages noch „Deploy from branch“ nutzt.

---

## 5. Was der Auftraggeber selbst tun muss

1. **CoinGecko (für Teil E):**
   - kostenlosen Demo-Key holen: https://www.coingecko.com/en/developers/dashboard (Konto anlegen → „Demo API“);
   - im Repo eintragen: Settings → Secrets and variables → Actions → New repository secret, Name **`COINGECKO_API_KEY`**;
   - ohne Key funktioniert alles, nur die Coin-Infos fehlen.
2. **Optional:** Settings → Pages → Build and deployment → Source auf **„GitHub Actions“** stellen. Dann übernimmt der vorbereitete Workflow „Deploy Pages“ (deploy-pages mit Retry); der alte Branch-Deploy, der gerade „try again later“ meldet, fällt weg.
3. Für den Wirtschaftskalender ist **kein** Key nötig (BLS ohne Schlüssel). Falls BLS den Job blockt, bleibt es bei „Daten gerade nicht verfügbar“. Eine Alternative mit kostenlosem Key wäre FRED (Secret `FRED_API_KEY`, Anmeldung: https://fred.stlouisfed.org/docs/api/api_key.html); das ist noch nicht eingebaut.

---

## 6. Offene PRs / Branches

- PR #40 `claude/handoff`: diese Datei + Fix des wackeligen 3m-Tests (Selbst-Merge nach grünem CI).
- Branch `claude/v4.0.0-patterns`: Teil D, gepusht, enthält v3.9 und alle D-Commits. PR noch nicht erstellt.
- Letzter Merge auf main: PR #39 (v3.9.0) → `282bbcc3`.
