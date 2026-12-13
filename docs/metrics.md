# Lotwise – Zahlen ansehen und monatlich notieren

Lotwise zählt anonym mit **GoatCounter** (Open Source, kostenloser Tarif für nicht-kommerzielle Seiten,
keine Cookies, keine ID). Es gibt **keine Konten für Besucher** und **keine eigene Datenbank** – die Zahlen
liegen nur in deinem GoatCounter-Dashboard.

## 1. Einmal einrichten (ca. 5 Minuten)

1. Auf <https://www.goatcounter.com/signup> eine Seite anlegen. Als „Code“ z. B. `lotwise` wählen → dein
   Dashboard liegt dann unter `https://lotwise.goatcounter.com`. (Dafür brauchst **du** als Betreiber ein
   GoatCounter-Konto – die Besucher nicht.)
2. In GoatCounter unter *Settings*: „Collect IP / session“ so lassen wie empfohlen; *Data retention* nach Wunsch.
3. Im Repo `config/site.json` öffnen und den Code eintragen:
   ```json
   "goatcounter": "lotwise"
   ```
4. `npm run build`, committen, PR mergen. Der Build erlaubt dann in der CSP genau einen zusätzlichen Host
   (`https://lotwise.goatcounter.com`, nur `img-src` und `connect-src`).
5. Prüfen: Seite öffnen → nach 1–2 Minuten erscheint der Aufruf im Dashboard.
   Unter „Deine Daten“ (`/storage/`) steht „Status: an“.

Solange `goatcounter` leer ist, wird **nichts** gesendet (Status: „nicht eingeschaltet“).

## 2. Was gezählt wird

| Im Dashboard | Bedeutung |
|---|---|
| Pfade wie `/de/trade/` | Seitenaufrufe (ohne Query-String) |
| *Referrers* | Herkunft: `google`, `tiktok`, `instagram-facebook`, `youtube`, `discord`, … oder der `?ref=`-Wert |
| *Locations* | Land (von GoatCounter aus der Anfrage abgeleitet, IP wird laut GoatCounter nicht gespeichert) |
| *Systems / Sizes* | Gerät/Browser und Bildschirmklasse (360 = Handy, 800 = Tablet, 1280 = Desktop) |
| `event-calc` | Rechnung ausgeführt (max. 1× pro Seitenaufruf) |
| `event-paper-open` | Paper-Trade eröffnet |
| `event-replay-start` | Replay gestartet |
| `event-lesson-done` | Lektion als erledigt markiert |
| `event-teacher-task` | Lehrer-Aufgabe erstellt |
| `event-card-shared` | Trade-Karte geteilt oder geladen |
| `visit-new` / `visit-7d` / `visit-30d` / `visit-older` | einmal pro Tag und Gerät: neu / wieder innerhalb 7 Tagen / innerhalb 30 Tagen / später |

Nicht gezählt wird: wer Opt-out gewählt hat, wer „Do Not Track“ oder „Global Privacy Control“ sendet, die
Testseite `/staging/`, lokale Aufrufe.

**Tipp für TikTok & Co.:** Links mit `?ref=` teilen, z. B. `https://lotwise-app.github.io/de/?ref=tiktok-bio`
oder `?ref=coach-anna`. Der Wert erscheint unter *Referrers* – so siehst du, welcher Kanal wirkt.

## 3. Monatlich notieren (für Investoren / Coaches)

Am 1. des Monats in GoatCounter den Zeitraum „letzter Monat“ wählen und diese Tabelle fortschreiben
(z. B. in `docs/metrics-log.md` oder einer Tabelle):

| Monat | Besuche (Visitors) | Seitenaufrufe | Top 3 Herkunft | Top 3 Länder | Handy-Anteil | Rechnungen | Paper-Trades | Replays | Lektionen | Lehrer-Aufgaben | geteilte Karten | wieder ≤ 7 T | wieder ≤ 30 T |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2027-01 | | | | | | | | | | | | | |

Abgeleitete Kennzahlen (ehrlich, ohne Schönen):
- **Aktivierung** = (Rechnungen + Paper-Trades + Replays) ÷ Besuche
- **Wiederkehr** = (`visit-7d` + `visit-30d`) ÷ (`visit-new` + `visit-7d` + `visit-30d` + `visit-older`)
- **Viralität** = geteilte Karten ÷ Paper-Trades
- **Lehrer-Kanal** = Lehrer-Aufgaben pro Monat; Herkunft `?ref=coach-…`

Hinweis: Zahlen sind Schätzungen. Werbeblocker blockieren Statistik oft; Opt-out und DNT werden nicht gezählt.

## 4. Abschalten / Daten löschen

- Für alle: `goatcounter` in `config/site.json` leeren, bauen, deployen.
- Für ein Gerät: „Deine Daten“ → Haken bei „Anonyme Statistik … erlauben“ entfernen.
- Bisher gesammelte Zahlen: im GoatCounter-Dashboard unter *Settings → Delete*.
