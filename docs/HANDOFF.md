# HANDOFF – Lotwise (Stand: 2026-12-19)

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
8. Verifizierungsdateien im Root vorhanden – **NIEMALS löschen oder verschieben**:
   - `google39e7b221d6f55c40.html` (Google Search Console)
   - `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` (TikTok Developer, Inhalt `tiktok-developers-site-verification=…`)

   Beide stehen in der Schutzliste von `tests/launch_test.mjs` (vorhanden, Inhalt unverändert, vom Deploy veröffentlicht)
   und in `scripts/check-site.mjs` (Pflichtdateien des Pages-Artefakts); der Build weigert sich, sie zu überschreiben.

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
| B – Wachstum messbar + Teilen | 3.8.0 | #38 | ✅ fertig, live gewesen |
| C – Order Flow, Optionen, Makro, Quant | 3.9.0 | #39 (+ #40) | ✅ fertig, live gewesen |
| D – Chart- & Kerzenmuster + Zusatz + Zusatz 2 (aktuelle Beispiele) | 4.0.0 | – | ✅ fertig, live gewesen |
| E – alle handelbaren Coins + CoinGecko | 4.1.0 | #42 | ✅ fertig (PR #42) |
| Prüfbericht v4.0.0 (Punkte 1–6: Chart lesen, Musterlinien, Volumen-Clip, Stufen 1→10, Muster der Woche, Stufe 9 + 10) | 4.2.0 | – | ✅ fertig, live gewesen |
| v4.3 Chart sauber (alle Schalter) + Fehler aus Prüfung v4.2.0 | 4.3.0 | #44 | ✅ fertig, live gewesen (merge `6df2c3d5`) |
| Launch-Abnahme (Feature-Freeze) | 4.3.1 | #45 | ✅ 9/10 Punkte, live gewesen |
| Launch-Version: Impressum/Datenschutz vollständig | 5.0.0 | siehe §6 | ✅ 10/10 Punkte, Bericht `docs/LAUNCH_CHECK.md` |

### Launch-Abnahme (v5.0.0) – Stand
- **Feature-Freeze gilt weiter:** nur Fehler, Texte, Tempo, Handy.
- `docs/LAUNCH_CHECK.md`: ✅/❌ je Punkt; Screenshots in `docs/launch/`.
  - Alle 10 Punkte ✅. Betreiberdaten in `config/operator.json`; `scripts/chrome.mjs` schreibt sie ins Impressum
    und in den Abschnitt „Verantwortlicher“ der Datenschutzerklärung (Marker `<!--LW_CONTROLLER-->`).
  - Version steht in: Footer `src/**/index.html`, `src/sw.js` CACHE, `src/lotwise-guide.js` VERSION,
    `scripts/gen-knowledge.mjs` VERSION.
- Neue Tests:
  - `tests/launch_test.mjs`: tote Links, Versionen, security.txt, Google-Datei, Gewinnversprechen, Tour-Knopfname,
    Fußzeilen-Hinweis;
  - `tests/browser_launch.py` mit `run_launch` (3 Handys, Ein-Finger-Chart, Erstbesuch), `run_click_all`,
    `run_clean_5m`, `run_user_data`. Abschnitte `v5.0.0 …` in `browser_test.py`.
- Wichtige Änderungen:
  - Platz für den „?“-Knopf in `lotwise-chrome.css` (vorher erst per JS → Layout-Sprung);
  - leeres `#lwgTourBar` in 8 Seiten;
  - Sprach-, Währungs- und Tour-Angebot als Leiste unten;
  - 44-px-Regel für grobe Zeiger in `lotwise-chrome.css`;
  - Fußzeilen-Hinweis „Lernhilfe, kein Signal“ über `scripts/chrome.mjs` (`footNote`, 7 Sprachen).

### C (v3.9.0) – erledigt
- PR #40 (HANDOFF + Fix des wackeligen 3m-Tests) gemergt → main `977dd08b`; Pages-Deploy lief durch; v3.9.0 ist live; Live-Smoke (Startseite, Rechner, Üben, Lernen, Pro × de/tr/ar × Desktop/Handy) 30/30 OK.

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

### D – Zusatz 2 „Aktuelle echte Beispielbilder“ – erledigt auf dem Branch
- Wochen-Job `.github/workflows/examples.yml` (Mo 05:23 UTC + manuell) → `scripts/examples/scan-examples.mjs` → `data/examples/` (index.json, je Beispiel JSON + SVG, report.md), 12 Wochen Archiv, danach gelöscht. Prüfung `scripts/examples/validate-examples.mjs` (Detektor auf den gespeicherten Kerzen = gezeichnete Werte).
- Anzeige `src/learn/examples-ui.js`: Lektionen 4.x, 5.2/5.5, 9.1/9.2, jede Karte in Stufe 10; „Muster der Woche“ (Start + Lernen); Lehrer „Als Aufgabe verschicken“; Replay `pause=1`.
- Tests: `tests/examples_test.mjs` (1110 Prüfungen), Browser-Abschnitt „v4.0.0 examples“.
- **Erst nach dem Merge:** Workflow „Current pattern examples“ einmal manuell starten (`gh api -X POST repos/Lotwise-app/lotwise-app.github.io/actions/workflows/examples.yml/dispatches -f ref=main`). Bis dahin zeigen die Seiten ehrlich „Daten gerade nicht verfügbar“. Quellen (data-api.binance.vision, api.hyperliquid.xyz) sind in der Sandbox gesperrt → nur im Job testbar.

### D – noch offen
1. PR erstellen, CI grün, Lighthouse vergleichen, Merge, Live-Smoke, Beispiel-Job starten und Ergebnis (report.md) prüfen.
2. Deutscher Bericht mit Screenshots: 3 Chart- und 3 Kerzenmuster live, Spickzettel, Übungsmodus, aktuelles Beispiel.

### E (v4.1.0) – Stand
- Kern `src/symbols-core.js` (UMD `LotwiseSymbols`, Browser + Job): Parser der 8 Börsen, kompakte Zeilen
  `[ex,type,base,quote,sym|null,tick,step,minQty,contract,maxLev,vol,spread,listed,name]`, exakte Dezimalrechnung,
  Suche/Filter (Standard ≥ 1 Mio USD), Warnungen (lowVol/noVol/spread/new/stale), Rundung `sizeFor` (Stopp weg vom
  Einstieg, Menge abrunden), Favoriten `lw_sym_fav`, Zuletzt `lw_sym_recent`, `load()` (> 24 h → neu laden),
  `refreshStale()` (blockierte Teile live im Browser).
- Job `.github/workflows/symbols.yml` (03:41 UTC) → `data/symbols.json`. GitHub-Runner bekommen Binance-Perp HTTP 451
  und Bybit HTTP 403 → diese Teile bleiben „stale“ und werden im Browser live geladen.
- UI `src/symbols-ui.js` (picker, card, chartHead, learnTip), `src/symbols-page.js` (/markets/ #pairs),
  `src/symbols-journal.js`; Einbau in trade, calculator, journal, pro, learn. `src/paper.js` `addMarket`, `listSpec`.
- CoinGecko: `scripts/coins/` + `.github/workflows/coins.yml` (05:17 UTC) → `data/coins.json`; ohne Secret
  `COINGECKO_API_KEY` überspringt der Job (dann keine Coin-Infos, Rest normal). Anleitung `docs/coingecko_setup.md`.
- Tests: `tests/symbols_test.mjs`, `coins_test.mjs`, `symbols_ui_test.mjs`, Browser-Abschnitt „v4.1.0 pairs“
  (`tests/browser_v410.py`).
- Nach dem Merge: „Tradable pairs“ und „Coin infos“ einmal per dispatch starten.

---

## 4. Bekannte Probleme

- **GitHub Pages „Deployment failed, try again later“** trat bei v3.9 auf (Lauf 49157509136). Beim nächsten Push lief der Deploy durch. Falls es wieder passiert: erneut auslösen oder auf den nächsten Push warten, erst danach Live-Smoke.
- „v3.1.0 brokers“, icmarkets XAUUSD: unter Volllast gelegentlich ein Timeout; einzeln PASS.
- Makro (`data/macro.json`):
  - 9/9 Reihen kommen über FRED oder schlüssellose Alternativen (Treasury, NY Fed, Cboe, BLS API v1); seit v4.3.0.
  - Der BLS-Termin-Kalender antwortet GitHub-Runnern mit HTTP 403. Deshalb ist der Schalter „News-Marken“ deaktiviert,
    mit dem Hinweis „Makro-Daten gerade nicht verfügbar“.
- Lighthouse „Best Practices“ ist lokal 96, weil die Sandbox die Börsen-Hosts sperrt (Konsolenfehler „Failed to load
  resource“); live entfällt das.
- Workflow „Deploy Pages“ (Actions-Deploy) ist vorbereitet, wird aber übersprungen, solange Pages noch „Deploy from branch“ nutzt.

---

## 5. Was der Auftraggeber selbst tun muss

0. **Impressum:** Daten stehen in `config/operator.json`. Anschrift inkl. Postleitzahl 10100 (seit v5.0.1). Bei Änderungen
   dort eintragen und `npm run build`. Telefon (`phone`) ist optional. Nie erfundene Daten eintragen.
1. **CoinGecko (für Teil E):**
   - kostenlosen Demo-Key holen: https://www.coingecko.com/en/developers/dashboard (Konto anlegen → „Demo API“);
   - im Repo eintragen: Settings → Secrets and variables → Actions → New repository secret, Name **`COINGECKO_API_KEY`**;
   - ohne Key funktioniert alles, nur die Coin-Infos fehlen.
2. **Optional:** Settings → Pages → Build and deployment → Source auf **„GitHub Actions“** stellen. Dann übernimmt der vorbereitete Workflow „Deploy Pages“ (deploy-pages mit Retry); der alte Branch-Deploy, der gerade „try again later“ meldet, fällt weg.
3. Für den Wirtschaftskalender ist **kein** Key nötig (BLS ohne Schlüssel). Falls BLS den Job blockt, bleibt es bei „Daten gerade nicht verfügbar“. Eine Alternative mit kostenlosem Key wäre FRED (Secret `FRED_API_KEY`, Anmeldung: https://fred.stlouisfed.org/docs/api/api_key.html); das ist noch nicht eingebaut.

---

## 6. Offene PRs / Branches

- Branch `claude/v4.0.0-patterns`: Teil D, gemergt.
- Branch `claude/v4.1.0-pairs`: Teil E (v4.1.0), PR #42.
- Branch `claude/v4.2.0-fixes`: Prüfbericht-Fixes + Stufe 9 (12 Lektionen) + Stufe 10 (28 Lektionen), v4.2.0.
  Neue Kerndateien: `src/learn/pattern-lessons.js`, `scripts/learn-content/stage9-more.mjs`, `scripts/learn-content/stage10-patterns.mjs`, `tests/stage_count_test.mjs`.
- main vor Teil E: `09ec33bc` (v4.0.0 live).
- Branch `claude/v4.3.0-clean-chart`: v4.3.0, PR #44, gemergt (`6df2c3d5`).
- Branch `claude/v5.0.0-launch`: Launch-Abnahme v4.3.1, PR #45, gemergt (`f84be7c8`).
- Branch `claude/v5.0.0-release`: v5.0.0 (Impressum/Datenschutz vollständig).

### /tiktok-callback/ (seit v5.1.1)
Weiterleitungsziel der TikTok-Anmeldung (OAuth). Liest `code`, `state`, `error` (+ `error_description`) aus der Adresse,
zeigt den Code groß mit „Kopieren“ und den Hinweis „Diesen Code im Terminal bei bot.tiktok_auth tausch einfügen.“;
bei `error` eine verständliche Fehlermeldung. Zweisprachig auf einer Seite: Englisch zuerst, Deutsch klein darunter (seit v5.1.2; keine Sprachkopien), `noindex`, nicht in
der Sitemap. Datenschutz: der Code wird nicht gespeichert, nicht gesendet, nicht geloggt; keine Statistik
(`<meta name="lw-private">` → Build fügt kein `lotwise-stats.js` ein), strenge CSP (`default-src 'none'`,
`connect-src 'none'`), `no-referrer`, der Service Worker cacht die Seite nie, `history.replaceState` entfernt den Code
aus der Adresszeile. Tests: `tests/browser_v511.py`, `tests/launch_test.mjs`, `tests/csp_test.mjs`.

### /tiktok/ – Lotwise Poster (seit v5.2.0)
Kompletter TikTok-Ablauf auf der echten Domain (TikTok hatte die Demo auf 127.0.0.1 abgelehnt). Seite `src/tiktok/index.html`
(EN zuerst, DE klein darunter, `noindex`, `<meta name="lw-private" content="tiktok">` → eigene CSP: nur `'self'` und
`https://*.workers.dev`, keine Statistik, keine Sprachkopien). Der geheime Teil ist der Helfer `worker/` (Cloudflare
Worker, Free-Plan): Client Key/Secret nur als Cloudflare-Secrets, Token verschlüsselt in Workers KV (≤ 7 Tage), Browser
hält nur `lw_tiktok_session`. Helfer-Adresse steht in `tiktok/worker.json` (nur im Root, nicht in `src/`; leer = Seite
sagt ehrlich „nicht eingerichtet“). Videos: `src/media/tiktok/*.mp4` + `videos.json` (gebaut mit
`scripts/gen-tiktok-videos.py`), TikTok holt sie per PULL_FROM_URL (URL-Präfix `https://lotwise-app.github.io/`, verifiziert
über `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` – nie löschen). Deploy: Action „Deploy TikTok helper (Cloudflare Worker)“
oder `bash worker/deploy.sh`. Einrichtung für den Betreiber: `docs/TIKTOK_LIVE_SETUP.md`.
Tests: `tests/tiktok_worker_test.mjs`, `tests/browser_v520.py` (+ `tests/tiktok_worker_dev.mjs`), `tests/launch_test.mjs` 4d, `tests/csp_test.mjs`.
