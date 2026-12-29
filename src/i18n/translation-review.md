# Translation review – uncertain items

Honest flags for human review before shipping ar / es / ru / pt locales.

## v5.0.0 Launch version (texts only)

| Language | Key / place | Note |
|---|---|---|
| all | `scripts/chrome.mjs` `CTRL_I18N` | New privacy-policy section "Controller" (Art. 4(7) GDPR): heading, one intro sentence, labels Name / Address / E-mail, link to the imprint. Legal terms follow the official GDPR wording of each language (tr KVKK term "veri sorumlusu", ar "المسؤول عن البيانات"; pt "Controlador" follows pt-BR (LGPD)). Not legally reviewed. |

## v4.3.1 Launch check (texts only)

| Language | Key / place | Note |
|---|---|---|
| all | `scripts/chrome.mjs` `footNote` | New footer line "Learning aid, not a signal: no buy or sell recommendation, no investment advice." – de "Lernhilfe, kein Signal …", ar "أداة تعلّم وليست إشارة …", tr "Öğrenme aracıdır, sinyal değildir …"; pt follows pt-BR ("consultoria de investimento"). Not legally reviewed. |
| all | `lotwise-guide-i18n.js` `tp4p` | Tour step "Place an order" rewritten as 3 numbered steps that quote the real button label of each language (`sizeBtn`); a test checks the quote. |

## v4.3.0 Clean chart, templates, volume plausibility, order flow feeds

| Language | Key / place | Note |
|---|---|---|
| all | `src/trade/chart-clean-i18n.js` | Template names (Anfänger, SMC, Supply & Demand, Muster, Daytrading, Order Flow, Alles (aufgeräumt)) and legend texts written per language; SMC / OTE / VWAP / ORB stay English as in the course. |
| all | `symbols-ui.js` `cats.stocks`, `volBad` | "Tokenized stocks" / "volume implausible (hidden)" – ar "أسهم مرمّزة" and ru "Токенизированные акции" follow exchange usage; native review welcome. |
| all | `orderflow-i18n.js` `feedNone`, `contractUnknown` | Exchange names kept in Latin script in every language (also ar). |
| all | `patterns-i18n.js` `newsOff` | Literal UI text "Makro-Daten gerade nicht verfügbar" translated; tone kept neutral (no rating). |

## v4.2.0 Fixes + lessons 9.5–9.12, 10.7–10.28

| Language | Key / place | Note |
|---|---|---|
| all | `scripts/learn-content/stage9-more.mjs` | New stage 9 lessons written per language; trading terms (CVD, delta, footprint, spoofing, call/put, CPI/NFP, backtest, look-ahead) kept as used in each language's trading community. "Daten gerade nicht verfügbar" is quoted as the literal UI text. |
| all | `scripts/learn-content/stage10-patterns.mjs` | Lessons 10.7–10.28 reuse the reviewed pattern names, rules and mistake texts; only short frame sentences (`W` table) are new. |
| all | `src/trade/chart-read-i18n.js` `tSide` | "mixed / sideways" explains that highs and lows do not point the same way – no rating word. |
| all | `src/learn/examples-ui.js` | "Diese Woche kein klares Beispiel" / "Letzter Scan" translated literally. |
| ar | `src/learn/academy-data.js` beginner path | Was "من 1 إلى 7", now "من 1 إلى 10". |

## v4.1.0 Pairs + coin infos

| Language | Key / place | Note |
|---|---|---|
| all | `src/symbols-ui.js` `T` | Warning "Hohes Risiko: geringe Liquidität / neu gelistet" translated literally; no wording that reads as advice. "Perpetual" / "Spot" stay as trading terms in all languages. |
| ar | `src/symbols-ui.js` `defNote`, `minVol` | Volume threshold written as words („مليون“); numbers use Latin digits like the rest of the app. |
| all | `src/symbols-ui.js` `cats` | Category names (Meme, AI, Layer 1/2, DeFi, RWA, Metals, Stablecoins) follow CoinGecko usage; Latin abbreviations kept. |
| all | coin card | Attribution "Daten von CoinGecko" is translated per language (CoinGecko terms require visible attribution + link, not a specific language). |

## v4.0.0 Patterns + current examples

| Language | Key / place | Note |
|---|---|---|
| all | `src/pattern-i18n.js`, `src/candle-rules-i18n.js`, `src/learn/pattern-lib-i18n.js` | Pattern names follow common local usage; where no usual local name exists the English name stays in brackets. Readings always "Long / Short", never bullish / bearish. |
| all | `src/learn/examples-core.js` `TX` | Result labels "Ziel erreicht / Stopp getroffen / noch offen / Fakeout"; "Echter Chart – automatisch erkannt". ar keeps “Long / Short” in Latin letters like the course (never «شراء / بيع» = buy / sell, which would read as a recommendation). |
| ar, es, ru, pt | `src/i18n/teacher.json` `tplPat*`, `tplCandle*`, `exTeach*` | Were English since 4.0 development; now translated. Wording "Long Y Short" etc. kept in Latin letters. |
| all | `scripts/macro/macro-lib.mjs` event names | CPI, NFP, PPI, JOLTS, ECI stay as abbreviations (BLS names). |

## v3.9.0 Order flow, options, macro

| Language | Key / place | Note |
|---|---|---|
| all | `src/trade/orderflow-i18n.js` | POC, VAH, VAL, VWAP, CVD, Footprint, ATR stay in English (technical names, as in the course). “Delta” stays “Delta” (ar “الدلتا”). |
| all | `src/pro/pro-extra.js` `S` | “Max pain”, “Put/Call”, “ATM IV”, “OI” stay as technical names; ar uses Latin letters for them. Macro series names (Fed funds, CPI, VIX, ECB/EZB deposit rate) are the usual local names – worth a native check (tr “AMB mevduat faizi”, ru «Ставка по депозитам ЕЦБ»). |
| all | `scripts/learn-content/stage9.mjs`, `tests9.mjs` | New stage 9. Wording always “Long reading / Short reading”, never “bullish / bearish”; “no forecast” in each lesson. |
| ru | stage 9 | “Лонг-прочтение / Шорт-прочтение” chosen to match earlier stages. |
| es, pt | menu name | es “Flujo de órdenes y volumen”, pt “Fluxo de ordens e volume”; lessons keep “order flow” as the English term in the stage lead. |

## v3.8.0 Growth + sharing

| Language | Key / place | Note |
|---|---|---|
| all | `src/lotwise-stats.js` (UI), `src/i18n/datenschutz.json` (`hStats`, `pStats*`) | “GoatCounter”, “Do Not Track”, “Global Privacy Control” and the setting names `lw_stats_optout` / `lw_last_use` stay as they are (product / technical names). |
| all | `src/trade-card.js` | Card footer “Paper trading – no real money” per owner spec; journal cards say “Journal – own notes” instead, because journal trades may be real. CRV kept as “CRV” (tr “R/K”). |
| ar, es, ru, pt | `src/i18n/teacher.json` `tplLabel`, `tplSd*` | Were English on the built pages (the v3.5 fix edited the page, which `inject-locales` overwrites). Now in the JSON files. |
| all | `scripts/landing-content.mjs` | Search phrases (`kw`) are the common local phrasing; ru uses «бумажная торговля», pt “paper trading” (common loanword in Brazil). Worth a native check for SEO wording. |
| ar | landing pages | Numbers use Western digits (Intl `ar` default in the build) – same as the rest of the site. |
## v3.7.0 SMC upgrade

| Language | Key / place | Note |
|---|---|---|
| all | `scripts/smc-method-content.mjs` → `/learn/smc/` and `docs/smc_methodik.md` | “How Lotwise detects”: 13 concepts with rule, defaults and convention differences. Technical terms (BOS, CHoCH, FVG, OB, Breaker, EQH/EQL, ATR, OTE, Premium/Discount, Inducement) stay in English as in the course. |
| all | `scripts/learn-content/stage4.mjs` 4.7b | New Breaker lesson. en / es / ru / pt say “OB ↑ / OB ↓” instead of bullish / bearish; never a recommendation. |
| all | `scripts/learn-content/lexicon.mjs` | New: Breaker Block, Mitigation; Equal Highs/Lows now names the tolerance (0.1 % or 0.1 × ATR). |
| all | `src/trade/chart-read-i18n.js` `EXT` | ~75 new keys: layer menu, legend, “Confirmed at candle …”, Why? rows for breaker, sweep, EQH/EQL, inducement, premium/discount. |
| de | `noSignal` | Owner wording, verbatim: „Lernhilfe – Lesart eines Modells, kein Signal.“ |
| all | P/D values | “Premium” / “Discount” stay in English in every language (as in the course); the 50 % line and OTE 0.62–0.79 keep Latin digits, also in Arabic. |

## v3.7.0 Chart reading

| Language | Key / place | Note |
|---|---|---|
| all | `src/trade/chart-read-i18n.js` | “Why?” panel, “Read the chart”, explain mode, legend. FVG, OB, BOS, CHoCH, HH/HL/LH/LL, ATR, DBR/RBR/RBD/DBD stay in English as in the course. Both readings always appear together; wording “would have to … / invalid on a close …” – never a recommendation. |
| de | `noSignal` | Owner wording, verbatim: „Lesart eines Modells – kein Signal.“ |
| ar | `prev` / `next` | Arrows point the RTL way (“رجوع ▶”, “◀ التالي”). |
## v3.6.0 Drawing tools

| Language | Key / place | Note |
|---|---|---|
| all | `src/trade/draw-i18n.js` | Tool names, groups, edit buttons, hints. Fibonacci, CRV, Long / Short stay as in the calculator. The position box says “netto” per language (`net`). |
| all | Teacher page `fDraw*`, `drawOk`, `drawBad`, `drawRemove` | Attaching drawings (JSON from Practice) to a task. |
| ar | Toolbar | Icons are not mirrored; text runs RTL. |

## v3.5.0 Supply & Demand

| Language | Key / place | Note |
|---|---|---|
| all | `scripts/learn-content/stage5.mjs`, `tests5.mjs` | Stage 5, 7 lessons. Neutral wording: zones are a reading, never “bullish/bearish”, never a signal. DBR / RBR / RBD / DBD, ATR, proximal / distal stay in English. |
| all | `src/trade/sd-overlay.js` | Tooltip labels, “Plan”, and the message after “Plan” (“check the values and place the practice order yourself”). Note “Lernhilfe, kein Signal” in every language. |
| all | `src/learn-figs.js` SD5L | Picture labels; ar “خروج قوي 1.5×ATR” avoids a mirrored ≥ sign. |
| de | Teacher template | Owner wording, verbatim: „Markiere 2 Nachfrage- und 2 Angebotszonen im Replay“. |
| ar, es, ru, pt | Teacher template labels (`tplLabel`, `tplSd*`), trade toggle `learnAidSd` | Were still English after the first draft; now translated (ar “العرض/الطلب”, es/pt “Oferta/Demanda”, ru “Спрос/Предложение”). |

## v3.4.2 Learn course fix

| Language | Key / place | Note |
|---|---|---|
| all | `academy-ex.js` exercises (26 lessons) | One own exercise per lesson. The wording is simple and asks the learner to observe and note, never to buy or sell, and does not call a result right or wrong. Indicator names (EMA, RSI, ATR, VWAP) and SMC terms (BOS, CHoCH, FVG) stay in English, as in the lessons. |
| de | 4.5 | Owner wording, verbatim: „Schalte das FVG-Overlay ein. Suche eine starke Bewegung aus 1–3 großen Kerzen. …“ |
| all | 3.3 / 3.6 | These exercises say that the chart has no MACD / Bollinger Bands and use EMA 20/50 or ATR 14 instead, so the exercise can really be done. |

## v3.4.0 QA audit

| Language | Key / place | Note |
|---|---|---|
| all | `tfBuilt` (trade) | “Gate has no 3m candles – they are built here from 1m candles.” Simple wording; the timeframe codes (3m, 2h, 1w) stay as written. |
| all | `chartSrc` (cfd-i18n) | de “Kurse: {src}, nicht von {broker} – können abweichen”. The wording says plainly that the prices are not the broker’s. |
| all | `exGroupCfd` (cfd-i18n) | Menu group that names Kraken / Hyperliquid as the price source. |
| all | `chart-touch.js` TXT | Full screen / exit full screen / gesture hint (“Pinch = zoom, swipe = move, double tap = reset”). |
| all | Legal: operator, licence, `op_*` labels | de “Lotwise ist ein privates, nicht-kommerzielles Projekt ohne Einnahmen … Kontakt: per Direktnachricht auf TikTok @lotwise_official”. “Lotwise” and “@lotwise_official” are not translated. “MIT” and “Copyright (c) 2026 Lotwise” stay in English in every language, because that is the licence text. |
| ar | all of the above | RTL. The timeframe codes and the footer line “© 2026 Lotwise · MIT” are marked `dir="ltr"`. |

## v3.3.0 Knowledge centre, part 1

| Language | Key / area | Note |
|----------|------------|------|
| all | Lessons | 24 lessons written in simple language, with English technical terms in brackets where the local word is not common, e.g. «الرافعة المالية (Leverage)», «Kaldıraç (leverage)». The content is in `scripts/knowledge-content/*.mjs` (one object per text, 7 languages side by side). Please check that the terms read naturally and are used the same way in all lessons. |
| all | Supply and demand | Editorial rule: zones are a *model / reading*. Every language must keep “not provable” and “no measured hit rate” (de „nicht beweisbar“, „keine gemessene Trefferquote“), and must not claim institutional buying, “trading with the banks” or higher win rates. 1–2 % risk is a “common guideline, not advice”. DBR/RBR/RBD/DBD, FVG and BOS stay in English. |
| all | Wording | “guaranteed” is a forbidden word in the validator, in every language (garantiert, garantili, مضمون, garantizado, гарантирован, garantido). Guaranteed stops are described as “stops with a fixed execution price for an extra fee”. Please keep this when editing. |
| all | Popovers | “Full lesson →”, “Terms”, “Close”, “Explain: {term}”. In ar the arrow is «←» (RTL). The definitions are short (one or two sentences); check that the formulas (lots × contract size × pip size, etc.) read correctly. |
| all | Drawing exercise | The feedback texts (match / too wide / too narrow / offset / miss) are in `src/trade/sd-exercise.js`. “Proximal” and “distal” line are explained in words; please check they make sense to a beginner. |
| de | Hub | „Wissen“ as the hub title; levels „Einsteiger / Fortgeschritten / Experte“; „Lektion als erledigt markieren“. |
| tr | Hub | “Bilgi Merkezi”; levels “Başlangıç / Orta / İleri”. Informal “sen” like the rest of the site. |
| ar | Layout | “مركز المعرفة”. Lesson pages are RTL; numbers, prices, formulas and symbols are wrapped LTR (`<code dir="ltr">`). Tables stack on phones with the column label per cell. Please check percent signs and minus signs (‎−50 %) render in the right order. |
| es/pt | Terms | “Deslizamiento (slippage)”, “Derrapagem (slippage)”, “Apalancamiento / Alavancagem (leverage)”. pt uses Brazilian forms (“você”). |
| ru | Terms | «Кредитное плечо (leverage)», «Проскальзывание (slippage)», «Фандинг»; “not advice” as «не совет». Please confirm «База знаний» as the hub title. |
| all | Search / help | New “Lessons” group in search; help answers from the lesson summaries rank below the existing answers. Please flag everyday phrasings that should find a lesson but do not. |

## v3.2.0 Journal, academy, trust pages

| Language | Key / area | Note |
|----------|------------|------|
| all | Journal dashboard | Profit factor, R-multiple (avg R), drawdown, win rate and equity curve keep the English term with a plain explanation in the “?” popover. Drawdown is shown in % of the account at its previous high, or in R when no account size was entered – please check “drawdown” reads naturally in tr/ar/ru. |
| all | Academy | Lesson parts “Explanation / Check your understanding / Practical exercise”, status chips “New / In progress / Done / Test passed”, and the exercise button “Practice in Replay”. Replay, Stop-Loss, FVG, Order Block, BOS etc. stay in English. Comprehension answers are yes/no (“Is this a sound habit?”); please check the feedback for a wrong answer is not condescending. |
| de | Academy | „Weitermachen, wo du aufgehört hast“, „Verständnis prüfen“ (question „Ist das eine gute Gewohnheit?“), „Praktische Übung“, „Im Replay üben“. |
| ar | Academy / trust | The chapter list and lesson layout follow RTL; chapter numbers (1.1 … 7.7), R values and storage keys stay LTR. «بياناتك» for “Your data”, «معلومات قانونية» for the legal page. |
| all | Markets / news cards | “Source”, “Updated hh:mm”, “No new price for …”, “Stale”, “Older than 24 h”, “Open original”. News cards show a relative time plus the absolute local time. |
| all | Trust pages | /about/, /faq/, /storage/ (“Your data”), /legal/ are generated from `scripts/trust-content.mjs` (one place for all 7 languages). Placeholders (“no license file yet”, “operator details not published”) are deliberately marked – please do not “fill them in” during review. |
| es/pt | Legal | “Aviso legal” is used for the page title; it is not a legal opinion. CFD risk sentence is generic (no broker percentages, which would be invented). |
| ru | Legal / FAQ | «Не является инвестиционной рекомендацией» used for “no investment advice”; please confirm it matches common Russian disclaimers. |
| tr | Trust pages | “Verilerin” (your data) and “Yasal bilgiler” (legal); FAQ uses informal “sen” like the rest of the site. |
| all | My data | New “Delete all Lotwise data” button with a confirmation dialog. |
| ar/es/ru/pt | Help assistant | Questions are now matched in the page language too (synonyms such as плечо, apalancamiento, alavancagem, الرافعة, Arabic letter variants folded). Refuse words for buy/sell/signal requests were added per language – please flag missing everyday phrasings. |

## v2.2.0 Own currency

| Language | Key / area | Note |
|----------|------------|------|
| all | Notice | de „Umrechnung ist ungefähr; deine Börse rechnet in USDT.“ (as specified); other languages translated from it. |
| all | Gold per gram | de „Gramm Gold (rechnerisch aus XAU/USDT, nicht Juwelier-/Bankpreis)“ (as specified); “jeweller’s/bank price” rendered literally in each language. |
| ar | Digits | Amounts use `ar-u-nu-latn` (Latin digits, Arabic separators) and sit in `<bdi dir="ltr">`; please confirm Latin digits are preferred. |
| tr | “Kurs” | “Kur” used for exchange rate (“Kur mevcut değil”, “Kur güncel değil”). |
| ru | Rate outdated | «Курс устарел»; “USDT ≈ USD” hint reads «Принято USDT ≈ USD». |
| all | Privacy | New section “Exchange rates for My currency” on the privacy page in all 7 languages; the picker itself lives in the “My data” panel. |
| all | Help / tour | New help answer “own-currency”, search entry “My currency (display and input)” and an added tip in calculator tour step 2. |

## v2.1.0 Onboarding, tours, connections, My data

| Language | Key / area | Note |
|----------|------------|------|
| all | Technical terms | Replay, Journal (pt/es “Diário/Diario” in running text), Stop-Loss, Take-Profit, R, CSV, Funding, Open Interest and FVG stay in English with a short explanation where they first appear (help answers, tour steps). |
| de | Labels | „So funktioniert’s“ (tour button), „Meine Daten“, „Auswertungen aus deinen Trades“, „Wochenrückblick“, „Was nehme ich mit?“, „Beispieldaten“, „Erste Schritte“, Stufen „Einsteiger / Fortgeschritten / Profi“, Quelle „Echt / Übung“. |
| tr | Insights / levels | “İşlemlerinizden tespitler” for insights and “Haftalık değerlendirme” for the weekly review; levels “Yeni başlayan / Orta seviye / Profesyonel”. Please confirm “tespitler” reads naturally. |
| ar | RTL | Tour arrows are mirrored (← = next). Numbers, R values, dates and file names stay LTR. “Replay” kept in Latin letters as on the practice page; «بياناتي» for My data, «المراجعة الأسبوعية» for the weekly review. |
| es | Trades | “Observaciones de tus trades” keeps “trades” (common in Spanish trading); alternative “operaciones”. Weekly review “Revisión semanal”, take-away “¿Qué me llevo?”. |
| ru | Weekly review | «Итоги недели» (shorter than «Недельный обзор»); take-away «Какой вывод я делаю?». Level «Профи» is colloquial – alternative «Опытный». |
| pt | Brazilian Portuguese | “Observações dos seus trades”, “Revisão semanal”, “O que eu levo disso?”, “Meus dados”, levels “Iniciante / Intermediário / Pro”. |
| all | Help assistant | 12 new answers (teacher, Pro data, chart tools, Pro calculator, CSV import, tours, My data, sample data, weekly review, insights, search, connections). Button labels inside the answers are taken from the UI strings so they always match the buttons. |
| all | Insights wording | Sentences are descriptive (“avg −1.00 R (4 trades) vs. without +0.99 R (6 trades)”) – please check no language sounds like advice. |

## v2.0.0 Pro area

| Language | Key / area | Note |
|----------|------------|------|
| all | Technical terms | Funding, Open Interest, Long/Short Ratio, Basis, ATR, VWAP, EMA, RSI, MAE/MFE, Take-Profit kept in English (with a plain explanation in each “?” text and in the lexicon). Please check the explanations read naturally. |
| de | Pro page | „Daten gerade nicht verfügbar“ (as specified); annualized = „Aufs Jahr gerechnet“ (plain instead of „annualisiert“); „Long/Short-Verhältnis“, „Liquidationen“. |
| tr | Annualized / basis | “Yıllık karşılığı” for annualized and “Baz (basis)” – please confirm both read naturally for traders. |
| ar | Numbers / RTL | Rates, prices and times stay LTR inside RTL text; “Take-Profit”, “ATR” etc. in Latin letters inside brackets. |
| es/pt | Exchange | es “exchange”, pt “corretora” (consistent with other pages). |
| ru | Long/short | «Соотношение long/short» – Latin script kept on purpose; alternative «лонг/шорт». Annualized = «В пересчёте на год». |
| all | Journal import | Exchange export menu names (e.g. “Trade History”, “Closed P&L”, “Position History”) kept in English because that is how the exchanges label them. |
| all | Homepage card | “For experienced traders: Pro data, chart tools, pro calculator →” in all 7 languages. |

## v1.9.0 Teacher mode

| Language | Key / area | Note |
|----------|------------|------|
| all | Page name | en “For teachers”, de „Für Lehrer“, tr “Eğitmenler için”, ar «للمعلّمين», es “Para profesores”, ru «Для преподавателей», pt “Para professores” (as specified). |
| de | Rule breaks | „Regelverstoß“ / „Verstöße“; „Abgeben“ for hand in; „Trefferquote“ for win rate; „Prüfsumme“ for checksum. |
| tr | Teacher / student | “Eğitmen” (instructor) used instead of “öğretmen” to fit trading schools; please confirm. |
| ar | Checksum | «المجموع الاختباري (Checksum)» – English term kept in brackets. Numbers, IDs and codes stay LTR. |
| es/pt | Exchange | es keeps “exchange”, pt uses “corretora” (as in the practice page). |
| pt | Candle | “Candle” kept (common in Brazilian trading); progress reads “Candle x de N”. |
| ru | Win rate | «Доля прибыльных» (short for table header); alternative «Процент прибыльных сделок». |
| all | Privacy | New section “Teacher mode (tasks and results)” on the privacy page in all 7 languages. |

## v1.8.1 Learn course rewrite

| Language | Key / area | Note |
|----------|------------|------|
| tr/ar/es/ru/pt | All 44 chapters, quizzes, stage tests, lexicon | Now fully translated (no EN fallback). Written in simple language; a native review is still recommended before calling them final. |
| de | Wording | Denglisch removed: “Schlusskurs über/unter” (not “Close jenseits”), “Trend” (not “Trendidee”), “Stops sammeln sich”, “Übungs-Ablauf”, “Dein Ergebnis”, “Kapitel als erledigt markieren”. “Range”, “Swing”, “Order Block”, “Sweep” stay English as technical terms with explanation. |
| all | Inducement | Defined as “small liquidity before the actual zone that is taken first” (de: „kleine Liquidität vor der eigentlichen Zone, die zuerst geholt wird“). |
| ar | Quiz figures | SVGs stay LTR; the fake-support chat text in figure 7 is right-aligned (RTL). |
| es | Expectancy | “esperanza (matemática)”; pt “expectativa”; ru “матожидание”; tr “beklenen değer”. |
| ru | Revenge trading | Rendered as «торговля из мести» – common but informal; alternative «реваншистская торговля». |
| tr | Seed phrase | Kept as “seed ifadesi” (common in Turkish crypto apps) instead of “kurtarma ifadesi”. |
| all | Stage tests | Own question bank per stage (9 questions, ≥3 image questions); no longer copies of the chapter mini-quizzes. |

## v1.8.0 Learn course

| Language | Key / area | Note |
|----------|------------|------|
| tr/ar/es/ru/pt | Stage 1–7 chapter bodies | (Fixed in v1.8.1.) Full EN+DE authored; other langs fell back to EN for many new chapter bodies (spot/futures, indicators, sessions, risk, safety). Prefer native review before calling translations “final”. |
| all | Technical terms | FVG, BOS, CHoCH, Order Block, RSI, MACD, VWAP, ATR, OTE intentionally stay English with local explanations. |
| ar | SVG / charts | Page is RTL; SVG candle diagrams force `direction:ltr` so candles are not mirrored. |
| de | `homeCard` / `learnCourseCard` | “Trading lernen – Kurs für Anfänger →” is the product phrasing for the homepage card. |
| all | Stage tests | Question banks reuse chapter mini-quiz copy; pass threshold 80% is UI copy only. |

| Language | Key | Original (DE or EN) | Translation | Back-to-DE | Reason |
|----------|-----|---------------------|-------------|------------|--------|
| all | `title` vs `helpTitle` | EN Help: "Help" / Markets: "Markets today" | `title` = markets headline; `helpTitle` = help panel | — | Single flat `common.json` cannot hold two different `title` values; integrator should map `helpTitle` → help widget `title`. |
| ar | `safetyNoSignals` | "No signals, no investment advice" | لا إشارات ولا نصائح استثمارية | Keine Signale, keine Anlageberatung | "نصائح استثمارية" is broad; may need stricter wording matching DE *Anlageberatung* (regulated term). |
| ar | `disclaimer` / markets | "investment advice" | نصائح استثمارية | Anlageberatung | Same legal nuance; MSA financial sites often keep English disclaimer phrases. |
| es | `navJournal` | "Journal" (product) | Diario | Journal / Tagebuch | *Diario* is clear but loses the EN trading-journal brand; DE keeps "Journal". |
| es | `journal-why` (help) | "review weekly" | revisa semanalmente | wöchentlich reviewen | *Review* as trading habit vs *revisar* (check); tone for psychology section. |
| ru | `liveSession` | "Live" | В эфире | Live | FX session label vs broadcast "on air"; EN/DE use literal "Live". |
| ru | `paper-vs-real` (help) | "paper-trading simulator" | симулятор бумажной торговли | Paper-Trading-Simulator | Glossary keeps EN *Paper trading* on product; RU full translation may feel non-native to crypto UI. |
| pt | `refuse` (help) | "trading recommendations or signals" | recomendações nem sinais de trading | Trading-Empfehlungen oder Signale | Brazilian consumer law may prefer "recomendação de investimento"; not legal-reviewed. |
| pt | `min-notional` (help) | "min notional" | notional mín. | Min.-Notional | *Notional* often kept EN on Binance pt-BR; gloss vs localize. |
| ar | `stop-placement` (help) | "proves your idea wrong" | ينفي فكرتك | widerlegt deine Idee | Psychology/invalidation idiom; literal vs trader jargon *invalidation*. |
| es | `risk-reward` (help) | "break even" (implicit) | punto de equilibrio | Break-even | Lesson uses EN *break even*; LatAm traders also say *breakeven* EN. |
| ar | `replay-practice` (help) | "not after one lucky win" | لا بعد ربح محظوظ واحد | nicht nach einem Glückstreffer | *Glückstreffer* nuance (luck vs skill bias); Arabic may sound harsher. |
| ru | `what-is-lotwise` (help) | "open-source learning tool" | инструмент с открытым кодом | Open-Source-Lernwerkzeug | *Learning tool* vs *educational* — avoids *investment advice* wording but softer than DE. |
| ar | `calc.l5p` / `l2p` | "proves your idea wrong" | يثبت خطأ فكرتك / ينفي فكرتك (help) | widerlegt deine Idee | Invalidation idiom; not standard SMC *invalidation* term in MSA. |
| ar | `journal.chkSlLiq` | "SL behind liquidity" | SL خلف السيولة | SL hinter Liquidität | Kept *SL* EN; "سيولة" is generic liquidity, not liquidity pool level. |
| es | `calc.tabBe` / `resBe` | "Break-even" | Break-even / punto de equilibrio mix | Break-even | LatAm often keeps EN *break-even* on futures UIs; `resBe` localized. |
| es | `trade.market` | "Market" (order type) | Mercado | Market | Order-type label vs noun *market*; Binance ES often keeps *Market*. |
| ru | `trade.live` / `stLive` | "Live" | Live | Live | Matches exchange UI; not localized to *в реальном времени*. |
| ru | `calc.tp` | "Take-Profit" | Take-Profit | Take-Profit | Glossary has EN for RU; consistent with Binance RU UI mix. |
| pt | `journal.gDisclaimer` | "no investment advice" | sem assessoria de investimento | keine Anlageberatung | CVM-style wording assumed; not legal-reviewed. |
| pt | `calc.minNotional` | "Min. order value" | Valor mín. de ordem | Min.-Orderwert | *Notional* concept omitted; aligns with glossary note on pt-BR. |
| all | `journal.setup*` | SMC pattern names | Sweep → CHoCH → Retest, BOS, FVG… kept EN | EN | Intentional: community terms; no official ar/es/ru/pt gloss from exchanges. |
| all | `calc.l6p` | maintenance in formula | صيانة / mantenimiento / maintenance / manutenção | Wartungsmargin | Simplified *maintenance* vs full *maintenance margin rate* label. |
| ar | `trade.uncertainTip` | "worse case was taken" | أسوأ الحالتين | schlechterer Fall | Same-candle SL/TP ambiguity wording; not exchange-specific fill rule text. |
### v5.1.0

| Language | Key | Original (EN) | Translation | Reason |
|----------|-----|---------------|-------------|--------|
| all | `ccOpen` / `ccTitle` / `ccDone` | Display / Chart display / Done | de Anzeige · tr Görünüm · ar العرض · es Vista · ru Вид · pt Exibição | Short button label for the phone bottom sheet; must fit next to the header row. |
| all | patterns short form (phone) | "Double top?" | pattern name + `?` / `✓` / `✗` | Symbols instead of words so the label stays short in every language. |
| all | `gathering` | "Collecting data ({s})" | de Daten werden gesammelt · tr Veriler toplanıyor · ar جارٍ جمع البيانات · es Recopilando datos · ru Собираем данные · pt Coletando dados | {s} is a m:ss counter, Latin digits in every language. |
| all | `regionHint` / `exRegion` | "may not be available in your region" | de „in deiner Region evtl. nicht verfügbar“ (wording given by the operator) | Honest: we only know the exchange refused, not why for this user. |
| all | `heroTag` | "Learn. Practice. Improve." | de Lernen. Üben. Besser werden. · tr Öğren. Pratik yap. Geliş. · ar تعلّم. تدرّب. تطوّر. · es Aprende. Practica. Mejora. · ru Учись. Практикуйся. Расти. · pt Aprenda. Pratique. Evolua. | English kept as a small slogan below; tr/ru shortened for one line on phones. |

### v5.1.1

| Text | Sprachen | Hinweis |
|---|---|---|
| `/tiktok-callback/` (Code-Anzeige, Fehlermeldungen) | en + de (ab v5.1.2: Englisch zuerst, Deutsch klein darunter) | Werkzeugseite für die eigene TikTok-Anmeldung; keine weiteren Sprachen nötig |
| `/tiktok/` Lotwise Poster (v5.2.0) | en + de (Englisch zuerst, Deutsch klein darunter) | Werkzeugseite nur für den Betreiber (TikTok-Prüfung auf Englisch); Datenschutz- und Nutzungsbedingungen-Abschnitte dazu in allen 7 Sprachen |
| Üben: Risiko-Coach (v5.3.0) – Größe aus Risiko, Stop-Pflicht, 2R-Hinweis, Liquidation, Journal-Hinweise (`src/trade/risk-i18n.js`) | alle 7 (de, en, tr, ar RTL, es, ru, pt) | Maschinell vorübersetzt und von Hand geprüft; einfache Sätze, keine Signale/Empfehlungen; Einzahl für „1 Trade“ eigens übersetzt |
| Üben: mehrere Take-Profits (v5.4.0) – Ziele, Anteile, Rest laufen lassen, Optionen, Journal-Spalte „Ziele erreicht“ (`src/trade/targets-i18n.js`) | alle 7 (de, en, tr, ar RTL, es, ru, pt) | Maschinell vorübersetzt und von Hand geprüft; einfache Sätze, keine Signale/Empfehlungen; Platzhalter {n}/{sum}/{price} in allen Sprachen geprüft |
