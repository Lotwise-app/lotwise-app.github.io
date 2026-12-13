# SMC-Methodik – so erkennt Lotwise

_Erzeugt von `scripts/gen-smc-method.mjs` aus `scripts/smc-method-content.mjs` – Inhalt dort ändern._

Lotwise markiert SMC-Konzepte mit festen Regeln aus vergangenen Kerzen. Diese Seite listet jede Regel. Lernhilfe – Lesart eines Modells, kein Signal.

Bibliothek: `src/smc.js` (Engine, inkrementell) auf Basis von `src/learn-math.js` (Swing-, BOS/CHoCH-, FVG- und ATR-Primitive). Kurs-Abbildungen (`src/learn-figs.js`), Chart-Overlay (`src/chart-read.js`), „Warum?“-Panel und Replay nutzen dieselbe Engine; Lexikon, Lektionen und diese Seite beschreiben dieselben Regeln – geprüft in `tests/smc_test.mjs` (Abschnitte I und L) und `tests/smc_method_test.mjs`.

## Standardwerte (`LotwiseSMC.DEFAULTS`)

| Parameter | Standard |
|---|---|
| `swingLen` | 2 |
| `internalLen` | 1 |
| `atrLen` | 14 |
| `dispAtr` | 1.5 |
| `dispWickMax` | 0.35 |
| `fvgMinAtr` | 0 |
| `fvgMinPct` | 0 |
| `obBody` | false |
| `obNeedsDisp` | true |
| `breakerWindow` | 10 |
| `eqTolPct` | 0.1 |
| `eqTolAtr` | 0 |
| `retestMaxBars` | 200 |
| `keep` | 300 |

## Swing-Hoch / Swing-Tief

**Regel:** Eine Kerze, deren Hoch strikt höher ist als die Hochs von n Kerzen links und rechts (Swing-Hoch), bzw. deren Tief strikt tiefer ist (Swing-Tief). Bekannt erst, wenn die n Kerzen rechts geschlossen haben – „bestätigt bei Kerze i + n“. Gleich hohe Nachbarn (Gleichstand) ergeben keinen Swing.

| Parameter | Standard |
|---|---|
| `swingLen` | 2 (2–5) |

**Andere Konventionen:** Manche Tools nutzen 3/3- oder 5/5-Fraktale oder lassen Gleichstand zu. Größeres n = weniger, spätere Swings.

Im Chart: `▲ ▼ HH/HL/LH/LL` · Lektion: `/learn/4/#ch-4-1` · Seite: `/learn/smc/#swing`

## Break of Structure (BOS)

**Regel:** Eine Kerze SCHLIESST jenseits des letzten bestätigten Swings in Strukturrichtung (Schluss über dem letzten Swing-Hoch in einer Aufwärtsstruktur, unter dem letzten Swing-Tief in einer Abwärtsstruktur). Ein Docht darüber reicht nicht. Jeder Swing kann einmal gebrochen werden.

| Parameter | Standard |
|---|---|
| `swingLen` | 2 |

**Andere Konventionen:** Manche zählen schon einen Docht oder verlangen einen Körper-Schluss; andere nutzen interne Swings für BOS. Lotwise: Schlusskurs der Kerze.

Im Chart: `BOS ↑ / BOS ↓` · Lektion: `/learn/4/#ch-4-2` · Seite: `/learn/smc/#bos`

## Change of Character (CHoCH)

**Regel:** Der ERSTE Schlusskurs gegen die Struktur: in einer Aufwärtsstruktur ein Schluss unter dem letzten höheren Tief (gibt es noch keins: unter dem letzten Swing-Tief); in einer Abwärtsstruktur ein Schluss über dem letzten tieferen Hoch. Die Strukturrichtung dreht damit.

| Parameter | Standard |
|---|---|
| `swingLen` | 2 |

**Andere Konventionen:** Manche nennen jeden Bruch des Gegen-Swings CHoCH oder nutzen dafür eine interne Struktur. Lotwise: erster Schluss gegen das letzte höhere Tief / tiefere Hoch.

Im Chart: `CHoCH ↑ / CHoCH ↓` · Lektion: `/learn/4/#ch-4-3` · Seite: `/learn/smc/#choch`

## Displacement

**Regel:** Eine Kerze, deren Körper mindestens 1,5 × ATR(14) der vorigen Kerzen ist und deren Dochte zusammen höchstens 35 % ihrer Spanne ausmachen. Nötig für einen Order Block. ATR braucht erst einige Kerzen (ab der 6. Kerze).

| Parameter | Standard |
|---|---|
| `dispAtr` | 1.5 × ATR(14) |
| `dispWickMax` | 35 % |

**Andere Konventionen:** Andere nutzen 2 × ATR, Körper vs. Durchschnittskörper oder mehrere Kerzen zusammen. Lotwise: eine Kerze, feste Einstellung.

Im Chart: `—` · Lektion: `/learn/4/#ch-4-5` · Seite: `/learn/smc/#disp`

## Fair Value Gap (FVG)

**Regel:** Drei Kerzen: Das Hoch von Kerze 1 liegt unter dem Tief von Kerze 3 (FVG ↑), oder das Tief von Kerze 1 über dem Hoch von Kerze 3 (FVG ↓). Bekannt beim Schluss von Kerze 3. Status: offen → teilweise gefüllt (tiefste Bewegung in die Lücke in %, blasser gezeichnet) → gefüllt, wenn der Preis die ganze Lücke durchlaufen hat; das Kästchen endet bei der Füll-Kerze.

| Parameter | Standard |
|---|---|
| `fvgMinAtr` | 0 (off) |
| `fvgMinPct` | 0 (off) |

**Andere Konventionen:** Manche zählen nur den Körper von Kerze 2 oder verlangen eine Mindestgröße; manche nennen eine Lücke schon bei 50 % gefüllt. Lotwise: Dochte, ganze Lücke.

Im Chart: `FVG ↑ / FVG ↓` · Lektion: `/learn/4/#ch-4-6` · Seite: `/learn/smc/#fvg`

## Order Block (OB)

**Regel:** Die letzte Gegenkerze vor einer Displacement-Bewegung, die einen BOS oder CHoCH erzeugt (bei OB ↑: die letzte rote Kerze vor dem grünen Schub; bis zu 3 Kerzen vor dem Schub). Zone = Hoch bis Tief dieser Kerze. Status: frisch → mitigiert (erste Berührung) → ungültig (Schluss jenseits der Zone). Bekannt bei der Bruch-Kerze.

| Parameter | Standard |
|---|---|
| `obNeedsDisp` | on |
| `obBody` | off (high–low) |

**Andere Konventionen:** Manche nehmen nur den Körper, die ganze Konsolidierung oder keine Displacement-Regel; manche erklären ihn schon bei einem Docht für ungültig. Lotwise: Hoch–Tief, Schluss jenseits = ungültig.

Im Chart: `OB ↑ / OB ↓` · Lektion: `/learn/4/#ch-4-7` · Seite: `/learn/smc/#ob`

## Breaker Block (BRK)

**Regel:** Ein Order Block wird ungültig (Schluss jenseits) und innerhalb von 10 Kerzen bricht die Struktur in die Gegenrichtung (CHoCH oder BOS). Die OB-Spanne ist dann ein Breaker in umgekehrter Rolle (früher OB ↑ → BRK ↓). Status: frisch → erneut angetestet → ungültig (Schluss jenseits auf der anderen Seite). Bekannt bei diesem Strukturbruch.

| Parameter | Standard |
|---|---|
| `breakerWindow` | 10 |

**Andere Konventionen:** Manche verlangen keinen Strukturbruch oder nutzen ein längeres Fenster; manche nehmen nur den Körper. Lotwise: ungültiger OB + Gegen-Strukturbruch ≤ 10 Kerzen.

Im Chart: `BRK ↑ / BRK ↓` · Lektion: `/learn/4/#ch-4-7b` · Seite: `/learn/smc/#brk`

## Liquidity Sweep (SWP)

**Regel:** Nach einem bestätigten Swing handelt eine spätere Kerze mit dem Docht darüber hinaus, SCHLIESST aber wieder innerhalb (Hoch über einem Swing-Hoch und Schluss darunter, oder Tief unter einem Swing-Tief und Schluss darüber). Ein Schluss jenseits ist ein Bruch, kein Sweep; ein Schluss genau auf dem Niveau lässt es offen. Jedes Niveau wird einmal gesweept.

| Parameter | Standard |
|---|---|
| `swingLen` | 2 |

**Andere Konventionen:** Manche zählen einen Sweep erst nach einem Rückschluss über mehrere Kerzen oder verlangen einen Mindestabstand. Lotwise: eine Kerze, Docht darüber + Schluss zurück.

Im Chart: `SWP` · Lektion: `/learn/4/#ch-4-4` · Seite: `/learn/smc/#liq`

## Equal Highs / Equal Lows (EQH / EQL)

**Regel:** Zwei aufeinanderfolgende Swing-Hochs (oder -Tiefs), deren Preise höchstens um die Toleranz abweichen: standardmäßig 0,1 % des Kurses oder ein ATR-Anteil, falls eingestellt (genau auf der Grenze zählt als gleich). Das Niveau ist das extremere der beiden. Es bleibt offen bis zu einem Sweep (SWP) oder einem Schluss jenseits.

| Parameter | Standard |
|---|---|
| `eqTolPct` | 0.1 % |
| `eqTolAtr` | 0 (off; e.g. 0.1 × ATR) |

**Andere Konventionen:** Toleranzen unterscheiden sich stark (Ticks, Pips, 0,05–0,2 %, ATR); manche vergleichen mehr als zwei Swings. Lotwise: die letzten zwei Swings eines Typs.

Im Chart: `EQH / EQL` · Lektion: `/learn/4/#ch-4-4` · Seite: `/learn/smc/#eq`

## Inducement (IDM)

**Regel:** Ein kleines internes Swing (1/1-Fraktal), das sich zwischen Preis und einer frischen Zone (FVG oder OB) gebildet hat, wird vom Docht genommen, bevor der Preis die Zone erreicht. Lotwise markiert pro Zone das erste solche interne Swing und notiert, ob die Zone in derselben Kerze erreicht wurde.

| Parameter | Standard |
|---|---|
| `internalLen` | 1 |

**Andere Konventionen:** Hier unterscheiden sich die Definitionen am stärksten: manche nehmen den ersten Rücklauf nach einem BOS, andere jede kleine Liquidität vor einer Zone. Lotwise: internes 1/1-Swing zwischen Preis und Zone, das zuerst gesweept wird.

Im Chart: `IDM` · Lektion: `/learn/4/#ch-4-5` · Seite: `/learn/smc/#idm`

## Premium / Discount

**Regel:** Spanne vom letzten bestätigten Swing-Tief zum letzten bestätigten Swing-Hoch. 50 %-Linie = Equilibrium. Über 50 % = Premium, darunter = Discount. Optionales OTE-Band: 62–79 % Rücklauf der Bewegung in Richtung des letzten Strukturbruchs.

| Parameter | Standard |
|---|---|
| `range` | last confirmed swing high + low |
| `ote` | 62–79 % |

**Andere Konventionen:** Manche nutzen die Dealing Range eines höheren Zeitrahmens oder nur das letzte Impuls-Bein; OTE ist oft 61,8–78,6 % oder 62–79 %. Lotwise: letzte bestätigte Swings im aktuellen Chart.

Im Chart: `P / D · 50 % · OTE` · Lektion: `/learn/4/#ch-4-8` · Seite: `/learn/smc/#pd`

## Retest

**Regel:** Nach einem BOS oder CHoCH die erste Kerze, die zum gebrochenen Niveau zurückkommt (innerhalb von 200 Kerzen). Lotwise notiert, ob diese Kerze auf der Seite des Bruchs geschlossen hat (gehalten) oder wieder durch das Niveau.

| Parameter | Standard |
|---|---|
| `retestMaxBars` | 200 |

**Andere Konventionen:** Manche verlangen einen Schluss am Niveau, einen Ablehnungs-Docht oder einen festen Abstand. Lotwise: erste Berührung, Schlussseite wird notiert.

Im Chart: `—` · Lektion: `/learn/4/#ch-4-9` · Seite: `/learn/smc/#rt`

## Kein Blick in die Zukunft: Live = Replay

**Regel:** Die Engine wird Kerze für Kerze gefüttert; jede Markierung kennt die Kerze, um die es geht, und die Kerze, bei deren Schluss sie bekannt war („bestätigt bei Kerze …“). Nichts wird mit einer späteren Kerze entschieden. Live nutzt die letzte geschlossene Kerze, Replay die Replay-Kerze – mit derselben Engine, also zeigen beide bei derselben Kerze dasselbe. Tests vergleichen einen Lauf über alle Kerzen mit einem Lauf, der nur bis zu jeder Kerze gefüttert wurde.

| Parameter | Standard |
|---|---|
| `candles` | closed candles only |

**Andere Konventionen:** Viele Indikatoren „repainten“: Sie zeichnen ein Swing an seinem Pivot, als wäre es dort schon bekannt gewesen. Lotwise zeichnet es am Pivot, zeigt aber, wann es bestätigt wurde.

Im Chart: `—` · Lektion: `/learn/4/#ch-4-1` · Seite: `/learn/smc/#live`

## Hinweis

Lernhilfe – Lesart eines Modells, kein Signal. Keine Kauf-/Verkaufsempfehlung, keine Trefferquoten.
