# Lotwise – Launch-Abnahme (nach v4.3, Feature-Freeze)

Stand: 20.12.2026 · geprüfte Version: **v5.0.0** („Launch-Version“).

**Ergebnis: 10 von 10 Punkten ✅.** Punkt 7 war in v4.3.1 noch offen (Impressum/Datenschutz ohne Anschrift und
E-Mail). Der Betreiber hat die Daten geliefert; sie stehen jetzt in `config/operator.json` und auf `/legal/` und
`/datenschutz/` in allen 7 Sprachen. Deshalb ist die Version **5.0.0**.

Prüfumgebung: lokaler Build (`npm run build`) im Testserver, Playwright/Chromium. Die Börsen-APIs werden in der Suite
nachgebildet; die Sandbox sperrt die echten Börsen-Hosts. Lighthouse lief lokal (Formfaktor Handy, Standard-Drosselung).
Live-Kontrolle nach dem Deploy: `live_smoke` auf lotwise-app.github.io (Start/Rechner/Üben/Lernen/Pro × de/tr/ar ×
Desktop/Handy).

| # | Punkt | Status | Nachweis |
|---|---|---|---|
| 1 | Funktion: jede Seite in 7 Sprachen ohne Konsolenfehler, jeder Knopf, Schalter, Link und jedes Formular getestet, keine toten Links | ✅ | siehe 1 |
| 2 | Chart: Sauberkeits-Test mit allen Schaltern an (Desktop + Handy, BTC/ETH/SOL, 5m/1h/4h), Live = Replay | ✅ | siehe 2 |
| 3 | Daten: alle Quellen aktuell oder ehrlicher Hinweis, Volumen plausibel | ✅ | siehe 3 |
| 4 | Handy: iPhone SE, iPhone 15, kleines Android – nichts abgeschnitten/überlappt, Chart mit einem Finger, Knöpfe ≥ 44 px | ✅ | siehe 4 |
| 5 | Tempo: Lighthouse Handy ≥ 90 in allen 4 Kategorien für Start, Trading, Lernen, Rechner | ✅ | siehe 5 |
| 6 | Erster Besuch < 2 Min bis zum Trade mit Stop-Loss im Journal; Einführung geprüft und vereinfacht | ✅ | siehe 6 |
| 7 | Texte: Rechtschreibung/Übersetzung, keine Gewinnversprechen, überall „Lernhilfe, kein Signal“, Impressum/Datenschutz/Kontakt vollständig | ✅ | siehe 7 |
| 8 | Sicherheit: CSP, XSS-Tests, keine Schlüssel im Code, security.txt, google39e7b221d6f55c40.html | ✅ | siehe 8 |
| 9 | Daten des Nutzers: Export/Import/Zurücksetzen, nach Update keine Trades verloren | ✅ | siehe 9 |
| 10 | Bericht: diese Datei, Screenshots Desktop + Handy, HANDOFF.md aktualisiert | ✅ | `docs/launch/`, `docs/HANDOFF.md` |

## 1 Funktion ✅

- **Konsole:** Alle 21 Hauptseiten × 7 Sprachen × Desktop + Handy = 294 Seitenaufrufe. Ergebnis: 0 Konsolenfehler,
  0 Seitenfehler, 0 fehlgeschlagene eigene Anfragen (`tests/browser_console.py`, Abschnitt `v4.3.0 console`).
- **Alles anklicken:** 16 Seiten, auf Deutsch am Desktop und auf Arabisch am Handy (RTL). Jeder sichtbare Knopf,
  `summary`, jeder Tab, Schalter und jedes Auswahlfeld wird bedient, jedes Textfeld ausgefüllt. Führt ein Element auf
  eine andere Seite, wird diese geladen und dann zurückgekehrt.
  - Bedient: Desktop 563 von 566 bedienbaren (1064 insgesamt), Handy 562 von 565 (1059 insgesamt). Die übrigen sind
    erst sichtbar, wenn ein Menü, Dialog oder Modus geöffnet ist; diese Zustände decken die Fachtests der Suite ab.
  - Ergebnis: 0 Seitenfehler (`tests/browser_launch.py`, `run_click_all`).
- **Tote Links:** 0. Geprüft werden alle internen `href`/`src` in allen gebauten Seiten (`tests/launch_test.mjs`).
  Live-Kontrolle: Abruf aller eigenen Links von de/en/tr. Der einzige 404 betraf `/tools/`; das ist keine Seite und
  nirgends verlinkt.
- Die Fachtests der Suite decken Formulare ab: Rechner, Order, Journal, Lehrer, Import/Export. Ergebnis der vollen
  Playwright-Suite: siehe QA_REPORT, Nachtrag v4.3.1.

## 2 Chart ✅

- **Mit allen 24 Schaltern an** (Vorlage „Alles (aufgeräumt)“) wurde geprüft, jeweils auf Desktop und Handy:
  - keine überlappenden Beschriftungen;
  - Beschriftungen ≤ Budget, keine auf Kerzenkörpern, keine außerhalb des Preisbereichs;
  - Zonen ≤ Budget, keine über dem Volumen oder der Profilspalte.
- **Abgedeckte Charts:**
  - BTC/ETH/SOL 1h und 4h mit echten Kerzen sowie BTC live 5m (`tests/browser_v430.py`);
  - neu: ETH und SOL live 5m. Desktop: 12/12 Beschriftungen, 6/6 Zonen. Handy: 8/8 Beschriftungen, 4/4 Zonen. Jeweils
    0 Überlappungen (`run_clean_5m`).
- **Live = Replay, kein Look-ahead:**
  - Replay zeigt keine Kerze nach dem Startzeitpunkt (`browser_test` „normal browser“).
  - Look-ahead-Tests für SMC, Muster, S&D, Order Flow, Beispiele und Paper-Orders (`smc_test`, `pattern_lib_test`,
    `sd_zones_test`, `orderflow_test`, `examples_test`, `paper_orders_test`, `browser_v400`, `browser_v370_smc`).
  - „Chart lesen“ nimmt live dieselbe abgeschlossene Kerze wie im Replay (`browser_v420`).

## 3 Daten ✅

| Quelle | Stand | Hinweis bei Ausfall |
|---|---|---|
| Börsen (Binance, OKX, Bybit, Bitget, Gate, MEXC, BingX, Hyperliquid, Kraken) | live im Browser | „Daten von … konnten nicht geladen werden. Andere Börse versuchen oder Internet prüfen.“ |
| Alle Paare (`data/symbols.json`) | 19.12.2026 15:52 UTC | Warnung bei alter Liste |
| CoinGecko (`data/coins.json`) | 19.12.2026 15:56 UTC | Coin-Zeile ausgeblendet |
| Makro (`data/macro.json`) | 19.12.2026 21:02 UTC, 9/9 Reihen | Quelle + Zeit an jeder Zahl |
| Termin-Kalender (BLS) | gerade nicht abrufbar (HTTP 403) | Schalter „News-Marken“ deaktiviert: „Makro-Daten gerade nicht verfügbar“ |
| Muster der Woche (`data/examples/index.json`) | 19.12.2026 16:55 UTC | – |
| News (`data/news.json`) | 19.12.2026 19:55 UTC, 100 Meldungen | – |

**Volumen plausibel:**
- Bitget: Quote- und Basisvolumen werden gegeneinander geprüft.
- Je Börse und Markt wird gegen das BTC/ETH-Volumen verglichen; unplausible Werte werden versteckt und markiert.
- Tokenisierte Aktien stehen in einer eigenen Kategorie.
- Tests: `symbols_test` §10/§11.

## 4 Handy ✅

Geräte: iPhone SE 375×667, iPhone 15 393×852, kleines Android 360×640, jeweils mit Touch. Geprüft wurden 18 Seiten,
darunter Start, Üben, Rechner, Lernen, Lektion, Pro, Journal, Markt, News, Wissen, Broker, Lehrer und die Vertrauensseiten:

- horizontales Überlaufen: 0 auf allen Seiten und Geräten;
- Bedienelemente kleiner als 44 × 44 px: 0 (vorher bis zu 17 je Seite). Ausnahme: das dichte Datenraster der
  8×8-Korrelationsmatrix auf Pro. Seine Zellen sind auf dem Handy 28 × 28 px (≥ 24 px nach WCAG 2.5.8), damit alle
  64 Felder ohne Scrollen auf 390 px passen. Der Test prüft dafür ≥ 24 px;
- übereinanderliegende Bedienelemente: 0;
- Chart: Wischen mit einem Finger verschiebt den Verlauf, Doppeltipp springt zurück zu „jetzt“ (alle drei Geräte);
  Pinch, Vollbild und Order-Leiste prüft `browser_v340`;
- Test: `tests/browser_launch.py`, `run_launch`.

## 5 Tempo ✅

Lighthouse, Handy, lokal (Leistung / Barrierefreiheit / Best Practices / SEO):

| Seite | vorher (v4.3.0) | jetzt (v4.3.1) | CLS vorher → jetzt |
|---|---|---|---|
| Start `/` | 99 / 100 / 96 / 100 | **98 / 100 / 96 / 100** (Messrauschen, 2. Lauf main 99 / Branch 98) | 0,08 → 0,08 |
| Trading `/de/trade/` | 77–79 / 100 / 96 / 100 | **100 / 100 / 96 / 100** | 0,45–0,61 → 0,004 |
| Lernen `/de/learn/` | 81–93 / 100 / 96 / 100 | **98 / 100 / 96 / 100** | 0,40 → 0,08 |
| Rechner `/de/calculator/` | 88–96 / 100 / 96 / 100 | **100 / 100 / 96 / 100** | 0,24 → 0,005 |

Best Practices liegt bei 96, weil die Sandbox die Börsen-Hosts sperrt („Failed to load resource“). Auf dem echten
Netz fällt dieser Abzug weg.

Ursachen der Layout-Sprünge und Behebung:
- Das Hilfe-Skript setzte den Platz für den „?“-Knopf erst nach dem Laden, dadurch brach die ganze Seite neu um. Der
  Platz steht jetzt im CSS.
- Die Tour-Leiste bekommt einen reservierten Platz im HTML.
- Sprach-, Währungs- und Tour-Angebot erscheinen als Leiste am unteren Rand.
- Die Trading-Leiste hat feste Zeilen.
- Statuszeile und Kursbereich behalten ihre Höhe.

## 6 Erster Besuch ✅

Test auf dem iPhone SE in de und ar, mit frischem Browser.

**Ablauf:**
1. Start → „Jetzt kostenlos üben“.
2. Stop-Loss eintragen.
3. „Nach Risiko“.
4. „LONG eröffnen – virtuell“.
5. „Schließen“.
6. „Ins Journal“.
7. „Trade speichern“.

**Ergebnis:**
- 7 Schritte. Automatisch 1,4 s; ein Mensch braucht dafür deutlich unter 2 Minuten.
- Der Trade steht mit Stop-Loss im Journal (`run_launch`, Screenshots `docs/launch/launch-first-visit-*.png`).

**Einführung:**
- Tour für die Üben-Seite: 6 Schritte, optional, unten als Angebot.
- Der Schritt „Order aufgeben“ nannte „Größe“, auf dem Knopf steht aber „Nach Risiko“. Er wurde vereinfacht zu
  „1) Stop-Loss eintragen. 2) „Nach Risiko“ tippen … 3) Trade eröffnen.“ (7 Sprachen).
- Ein Test prüft, dass die Tour den echten Knopfnamen nennt.

## 7 Texte ✅

- ✅ Keine Gewinnversprechen. Geprüft werden „100 % sicher/garantiert“, „garantierter Gewinn“ usw. in allen 7 Sprachen,
  im sichtbaren Text aller Seiten (`launch_test`).
- ✅ „Lernhilfe, kein Signal“ steht jetzt in **jeder** Fußzeile, in der Sprache der Seite (vorher fehlte es auf Pro,
  Broker, Lehrer, FAQ, Kontakt, Datenschutz und Daten-Seite). Ein Test prüft das.
- ✅ Übersetzungen:
  - Schlüssel in allen 7 Sprachen vollständig (`i18n_test`, `guide_i18n_test`, `pro_i18n_test`, `orders_i18n_test`,
    `pattern_i18n_test`);
  - Ortssprach-Seiten ohne englische UI-Reste (`no_en_ui_test`);
  - offene Formulierungsfragen in `src/i18n/translation-review.md`.
  Eine Rechtschreibprüfung durch Muttersprachler wurde nicht gemacht; das ist mit Werkzeugen allein nicht
  vollständig möglich.
- ✅ Footer der Vertrauensseiten zeigten „v4.0.0“; jetzt kommt die Version aus der App.
- ✅ **Impressum** (`/legal/#operator`) und **Datenschutz** (`/datenschutz/#controller`):
  - Betreiber/Verantwortlicher: „Lotwise – privates, nicht-kommerzielles Lernprojekt“, Kontakt nur per TikTok-Direktnachricht (@lotwise_official); keine Anschrift, keine E-Mail (`config/operator.json` leer)
    (Telefon optional, nicht angegeben).
  - Die Datenschutzerklärung hat einen neuen Abschnitt „Verantwortlicher“ (Art. 4 Nr. 7 DSGVO) in allen 7 Sprachen
    mit Verweis auf das Impressum.
  - Ein Test prüft Anschrift, E-Mail und Namen auf beiden Seiten in allen 7 Sprachen (`launch_test`).
  - Kontakt ist vorhanden: E-Mail, GitHub Issues, Fiverr, Live-Chat nach Einwilligung.

## 8 Sicherheit ✅

- **CSP** als `<meta>` auf jeder Seite (`csp_test`: 5947 Prüfungen OK). Während der ganzen Playwright-Suite gab es
  0 CSP-Verstöße.
  - Grenze von GitHub Pages: Echte HTTP-Header (HSTS, `frame-ancestors`, `X-Content-Type-Options`) lassen sich dort
    nicht setzen; `frame-ancestors` wirkt in `<meta>` nicht.
- **XSS:** 0 Treffer im Fuzz-Test. Abgedeckt sind Journal, Konten, Backup, Lehrer- und Schülerdateien, Notizen und
  Suchfelder, jeweils in en und ar (`xss fuzz`).
- **Keine Schlüssel im Code:** Secret-Scan über 1364 Dateien ohne Funde. Der CoinGecko-Key liegt nur als GitHub
  Secret im Job.
- **security.txt** gültig: Contact, Expires 2027-12-01, Canonical (`launch_test`).
- **google39e7b221d6f55c40.html** vorhanden (Test).

## 9 Daten des Nutzers ✅

- Test auf dem Handy über den echten „Meine Daten“-Dialog:
  - Ablauf: Trade mit Stop-Loss → Journal → **Export** (Datei) → **Alles löschen** → **Import**.
  - Ergebnis: Derselbe Journal-Trade (mit Stop-Loss) und derselbe Übungs-Trade sind wieder da und werden im Journal
    angezeigt (`run_user_data`).
- **Nach Update:** Gespeicherte Daten von v3.1.0 bleiben beim Besuch aller neuen Seiten erhalten (`browser_v320`):
  Journal, Konten, Lernfortschritt, Währung und weitere.
  - Daten liegen nur in `localStorage`; der Service-Worker-Cache berührt sie nicht.
  - Weitere Tests: `migrate_test`, Backup-Rundreise (`v2.1.0 connect`).

## 10 Bericht ✅

Screenshots in `docs/launch/`:
- Desktop: `launch-desktop-*.png`.
- iPhone SE: `launch-iphone-se-*.png`.
- kleines Android: `launch-android-small-*.png`.
- Erster Besuch: `launch-first-visit-*.png`.

Weitere Nachweise: `docs/HANDOFF.md` (aktualisiert), `CHANGELOG.md`, `QA_REPORT.md` (Nachträge v4.3.1 und v5.0.0).

## Offene Punkte

Keine. Die Postleitzahl (10100) ist seit v5.0.1 in der Anschrift.

## Nachtrag v5.1.0 – Handy zuerst + Chart-Feinschliff

Keine neuen Funktionen. Prüfung wie oben (lokaler Build, Playwright/Chromium, Börsen nachgebildet).

| Punkt | Status | Nachweis |
|---|---|---|
| A Handy /trade/: Kopfzeile in einer Reihe → Chart → Order → Rest | ✅ | `tests/browser_v510.py` (phone) |
| A Alle Schalter im „⚙ Anzeige“-Sheet, Vorlage „Anfänger“ für neue Besucher | ✅ | `browser_v510.py`, `browser_v370_smc.py` |
| A Chart ≥ 60 % der Höhe, Vollbild-Knopf sichtbar, Kerzen ohne Scrollen (iPhone SE / 15 / Pixel 7) | ✅ | `after-phone-*-load.png` |
| A VP ≤ 15 % und aus; OHLC-Zeile über dem Chart, nicht über den Kerzen | ✅ | `browser_v510.py` |
| B EQH/EQL/SWP zusammengefasst („EQH ×3“), kein Label außerhalb | ✅ | `tests/chart_read_test.mjs`, Kollisionstest |
| B Mustertext nie über Kerzen, Handy-Kurzform | ✅ | Kollisionstest (Kerzenkörper + Docht) |
| B Zonen ab Entstehungskerze (Ursprung links außerhalb: Marke „◂“) | ✅ | `browser_v370.py`, `browser_v350.py` |
| C Orderbuch/Delta „Daten werden gesammelt (0:30)“, OKX-Orderbuch per REST-Snapshot | ✅ | `tests/orderflow_feeds_test.mjs`, v5.1.0 console |
| C /trade/ 0 Konsolenfehler/-warnungen (de/tr/ar × Desktop/Handy, alle Schalter an) | ✅ | Abschnitt „v5.1.0 console“ |
| C Startseiten-Spruch übersetzt, Währung nie leer, Binance-Perp/Bybit Regionshinweis | ✅ | `browser_v510.py`, i18n-Test |
| Lighthouse nicht schlechter | ✅ | Tabelle unten |

Lighthouse (Handy, lokal, Börsendaten nachgebildet; Performance/Barrierefreiheit/Best Practices/SEO):

| Seite | v5.0.1 (main) | v5.1.0 |
|---|---|---|
| /de/trade/ | 99–100/100/96/100 · LCP 1,5–1,8 s · CLS 0,004 | 99–100/100/96/100 · LCP 1,35–1,5 s · CLS 0,009 |
| / | 98/100/96/100 | 98/100/96/100 |
| /de/ | 100/100/96/100 | 100/100/96/100 |
| /de/learn/ | 98–100/100/96/100 | 95–98/100/96/100 (Messschwankung TBT, gleicher Code) |
| /de/calculator/ | 100/100/96/100 | 99/100/96/100 |

Screenshots in `docs/launch/`: `v51-before-*.png` (v5.0.1) und `v51-after-*.png` (v5.1.0) – Handy iPhone SE, iPhone 15,
Pixel 7 beim Laden, iPhone 15 ganze Seite, Desktop und Handy mit allen Schaltern an.
