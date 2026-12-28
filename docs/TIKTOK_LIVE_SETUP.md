# TikTok live einrichten – Schritt für Schritt (Mac + Safari)

Diese Anleitung bringt den kompletten TikTok-Ablauf auf die echte Domain **https://lotwise-app.github.io**,
damit TikTok die App prüfen kann. Die erste Demo wurde abgelehnt, weil sie auf 127.0.0.1 lief. Ab jetzt läuft
alles öffentlich:

| Teil | Wo | Was |
|---|---|---|
| Seite **Lotwise Poster** | https://lotwise-app.github.io/tiktok/ | Anmeldung, Konto, Video wählen, Beschreibung, Sichtbarkeit, Posten, Status, Trennen |
| Videos | https://lotwise-app.github.io/media/tiktok/ | eigene Lern-Videos (mp4, ohne Musik). Liste: `media/tiktok/videos.json` |
| **Helfer** (der geheime Teil) | dein kostenloser Cloudflare Worker, z. B. `https://lotwise-tiktok.DEINNAME.workers.dev` | tauscht den Anmelde-Code, hält Client Secret und Token, spricht mit der TikTok-API |
| alte Seite | https://lotwise-app.github.io/tiktok-callback/ | bleibt unverändert (für `bot.tiktok_auth` im Terminal) |

**Wichtig:**

- Client Key und Client Secret stehen **nie** im Code, nie im Browser, nie im Chat und nie in einem Log. Sie liegen nur als Secrets bei Cloudflare (und, wenn du willst, als GitHub-Secrets für den Deploy-Knopf).
- Die Dateien `google39e7b221d6f55c40.html` und `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` im Root **nie löschen oder verschieben**.

Du brauchst etwa 30 Minuten. Alles ist kostenlos.

---

## Schritt 1 – Kostenloses Cloudflare-Konto (ohne Kreditkarte)

1. In Safari https://dash.cloudflare.com/sign-up öffnen.
2. E-Mail und Passwort eingeben und auf **Sign up** klicken. Danach die Bestätigungs-Mail öffnen und den Link anklicken.
3. Fragt Cloudflare nach einer Website oder Domain: **überspringen**. Wir brauchen keine Domain, nur „Workers“.
4. Links im Menü **Compute (Workers)** bzw. **Workers & Pages** öffnen.
5. Beim ersten Mal fragt Cloudflare nach einer **workers.dev-Subdomain** (z. B. `lotwise`). Eingeben und bestätigen.
   Die Helfer-Adresse ist dann `https://lotwise-tiktok.lotwise.workers.dev`.
6. Der Plan bleibt **Free** (100.000 Anfragen pro Tag, Workers KV inklusive). Eine Kreditkarte ist nicht nötig. Klicke nichts mit „Upgrade“ oder „Paid“.

## Schritt 2 – Zwei Werte bei Cloudflare kopieren

**Account ID**

1. Unter **Workers & Pages** steht rechts **Account ID**.
2. Auf **Copy** klicken und den Wert kurz in Notizen ablegen.

**API Token** (damit GitHub den Helfer hochladen darf)

1. Oben rechts auf das Personen-Symbol klicken, dann **My Profile** → **API Tokens** → **Create Token**.
2. Bei der Vorlage **Edit Cloudflare Workers** auf **Use template** klicken.
3. Bei **Account Resources** dein Konto wählen. Bei **Zone Resources** „All zones“ lassen.
4. **Continue to summary** → **Create Token**.
5. Den Token sofort kopieren (er wird nur einmal angezeigt) und kurz in Notizen ablegen.

Lösche beide Werte aus den Notizen, sobald sie in Schritt 3 bei GitHub eingetragen sind.

## Schritt 3 – Secrets bei GitHub eintragen

> **Zuerst SANDBOX.** Für das Demo-Video nutzen wir die Sandbox-App **„Lotwise Demo“**. `TIKTOK_CLIENT_KEY` und
> `TIKTOK_CLIENT_SECRET` sind deshalb **erstmal die Sandbox-Werte**. Erst wenn TikTok die App freigegeben hat, stellen
> wir auf Production um (siehe „Später: auf Production umstellen“ unten).

1. https://github.com/Lotwise-app/lotwise-app.github.io öffnen, dann **Settings** → **Secrets and variables** → **Actions**.
2. Für jedes der **genau 4 Secrets** auf **New repository secret** klicken, den Namen **exakt so** schreiben (Großbuchstaben, Unterstriche), den Wert einfügen und auf **Add secret** klicken:

| # | Name (exakt) | Wert | Woher genau |
|---|---|---|---|
| 1 | `CLOUDFLARE_API_TOKEN` | API Token | Cloudflare → Profil → **API Tokens** → Vorlage „Edit Cloudflare Workers“ (Schritt 2) |
| 2 | `CLOUDFLARE_ACCOUNT_ID` | Account ID | Cloudflare → **Workers & Pages** → rechts „Account ID“ (Schritt 2) |
| 3 | `TIKTOK_CLIENT_KEY` | Client Key der **Sandbox** | developers.tiktok.com → **Manage apps** → **Lotwise Demo** → oben auf **Sandbox** umschalten → **Credentials** → *Client key* |
| 4 | `TIKTOK_CLIENT_SECRET` | Client Secret der **Sandbox** | ebenda → *Client secret* (auf das Auge klicken, dann kopieren) |

Achtung:

- **Sandbox und Production haben verschiedene Schlüssel.** Achte darauf, dass oben im TikTok-Portal **Sandbox** gewählt ist, bevor du Key und Secret kopierst. Mischen geht nicht: Key aus der Sandbox und Secret aus Production ergibt `invalid_client`.
- GitHub zeigt Secrets nie wieder an. Der Deploy-Knopf gibt sie direkt als Secrets an Cloudflare weiter und schreibt sie nirgends hin.
- Die Werte nie in den Chat, in eine Datei im Repository oder in ein Issue schreiben.
- Statt über GitHub kannst du die beiden TikTok-Schlüssel auch direkt bei Cloudflare eintragen: **Workers & Pages** → `lotwise-tiktok` → **Settings** → **Variables and Secrets** → **Add**, Typ **Secret**, Namen wie oben. Das geht erst, wenn der Helfer einmal hochgeladen wurde (Schritt 4).

### Später: auf Production umstellen

Erst wenn TikTok die App geprüft und freigegeben hat:

1. Im TikTok-Portal oben auf **Production** umschalten → **Credentials** → Client Key und Client Secret kopieren.
2. Bei GitHub die Secrets `TIKTOK_CLIENT_KEY` und `TIKTOK_CLIENT_SECRET` öffnen → **Update** → die Production-Werte einfügen. Die beiden Cloudflare-Secrets bleiben, wie sie sind.
3. Schritt 4 wiederholen (**Run workflow**). In der Summary muss wieder `"configured":true` stehen.
4. Auf https://lotwise-app.github.io/tiktok/ einmal **Disconnect**, dann neu verbinden – alte Sandbox-Anmeldungen gelten in Production nicht.
5. Prüfen, dass die Redirect-URI `https://lotwise-app.github.io/tiktok/` auch in **Production** eingetragen ist (Schritt 6).

## Schritt 4 – Helfer per Klick hochladen (GitHub Action)

1. Im Repository auf **Actions** klicken und links **Deploy TikTok helper (Cloudflare Worker)** wählen.
2. **Run workflow** → Branch `main` → **Run workflow**.
3. Nach etwa einer Minute ist der Lauf grün. Klicke ihn an. In der **Summary** stehen:
   - **Adresse:** `https://lotwise-tiktok.DEINNAME.workers.dev` – diese Adresse brauchst du in Schritt 5.
   - **Zustand:** „läuft, TikTok-Schlüssel sind gesetzt“. „Noch nicht erreichbar“ ist beim ersten Mal normal: eine neue workers.dev-Adresse braucht manchmal ein paar Minuten.
4. Ist der Lauf **rot**, steht in der Summary und im Schritt **Deploy** eine Meldung „FEHLER im Schritt …“ mit **Warum** und **Was tun**. Das Skript prüft der Reihe nach (1/7 bis 7/7): Eingaben → Token → Konto → workers.dev-Subdomain → KV-Speicher → Hochladen → TikTok-Schlüssel.

Was der Knopf macht:

- Er entfernt Leerzeichen und Zeilenumbrüche vor/nach den Secrets (passiert oft beim Kopieren).
- Er legt beim ersten Mal die **workers.dev-Subdomain** an, falls dein Konto noch keine hat (zuerst `lotwise`, sonst `lotwise-app` oder `lotwise-` plus 4 Zeichen). Willst du selbst einen Namen wählen: Cloudflare → **Workers & Pages** → rechts bei **Subdomain** → **Change**/**Set up**.
- Er legt beim ersten Mal den Speicher `lotwise-tiktok-sessions` (Workers KV) an.
- Er lädt `worker/` hoch und gibt die TikTok-Schlüssel als Cloudflare-Secrets weiter. Kein Schlüssel erscheint im Log.
- Er läuft **nur, wenn du ihn drückst**, nie automatisch.

**Alternative mit einem einzigen Terminal-Befehl** (nur nötig, wenn du GitHub Actions nicht nutzen willst):

1. Node.js von https://nodejs.org installieren (LTS, Mac-Installer; mindestens Version 22.19).
2. Im Terminal, im Ordner des Repositorys, diesen Befehl ausführen:

```bash
bash worker/deploy.sh
```

3. Beim ersten Mal öffnet sich Safari zum Cloudflare-Login.
4. Danach fragt das Skript nach Client Key und Client Secret. Die Eingabe ist unsichtbar und geht direkt an Cloudflare.

## Schritt 5 – Helfer-Adresse in die Seite eintragen

Die Seite muss wissen, wo der Helfer läuft. Dafür gibt es genau eine Datei: `tiktok/worker.json`.

- **Am einfachsten:** Schick mir die Adresse aus Schritt 4 (sie ist nicht geheim), dann trage ich sie ein.
- **Selbst machen:**
  1. Auf GitHub die Datei `tiktok/worker.json` öffnen und auf den Stift (**Edit**) klicken.
  2. Die Datei soll so aussehen (mit deiner Adresse, ohne `/` am Ende):

     ```json
     {
       "url": "https://lotwise-tiktok.DEINNAME.workers.dev"
     }
     ```

  3. **Commit changes** klicken. Nach 1–2 Minuten ist es live.

Solange die Datei leer ist, zeigt https://lotwise-app.github.io/tiktok/ ehrlich: „The helper is not set up yet / Der Helfer ist noch nicht eingerichtet“.

## Schritt 6 – Einstellungen im TikTok-Entwicklerportal

Auf https://developers.tiktok.com → **Manage apps** → deine App. **Sandbox und Production haben eigene Einstellungen.**
Trag alles in **beiden** ein: oben zwischen *Sandbox* und *Production* umschalten.

**Login Kit → Redirect URI** (Plattform **Web**). Es müssen genau diese beiden Adressen eingetragen sein, mit `/` am Ende:

```
https://lotwise-app.github.io/tiktok/
https://lotwise-app.github.io/tiktok-callback/
```

Die erste ist neu und für die Seite. Die zweite bleibt für das Terminal.

**Scopes:** `user.info.basic`, `video.publish`, `video.upload`.

**Products:** *Login Kit* und *Content Posting API*. In der Content Posting API **Direct Post** einschalten.

**URL-Eigentum für PULL_FROM_URL** (TikTok holt die Videos selbst von unserer Seite):

- Unter *Content Posting API* → **Verify domains / URL properties** muss das **URL prefix** `https://lotwise-app.github.io/` als *verified* stehen.
- Das ist schon erledigt, und zwar mit der Datei `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` im Root. Darum darf sie nie weg.
- Die Videos liegen unter `https://lotwise-app.github.io/media/tiktok/…`, also unter diesem Präfix. Eine eigene Domain-Prüfung per DNS ist auf github.io nicht möglich und auch nicht nötig.
- Steht das Präfix **nicht** als verifiziert da, oder verlangt TikTok ein genaueres Präfix (`https://lotwise-app.github.io/media/tiktok/`): Lade dort die angebotene Signatur-Datei herunter (`tiktok….txt`) und schick sie mir. Ich lege sie genau an den verlangten Ort, dann klickst du auf **Verify**. Fehlt die Prüfung, meldet die Seite beim Posten `url_ownership_unverified` mit genau diesem Hinweis.

**Sandbox → Target users:**

- Trag hier das TikTok-Konto ein, mit dem du testest.
- Nur eingetragene Konten können sich in der Sandbox anmelden.

**App-Details** (für die Prüfung):

| Feld | Wert |
|---|---|
| Website | `https://lotwise-app.github.io/` |
| Terms of Service | `https://lotwise-app.github.io/legal/#tiktok` |
| Privacy Policy | `https://lotwise-app.github.io/datenschutz/#tiktok` |

## Schritt 7 – Selbst testen (Safari)

1. https://lotwise-app.github.io/tiktok/ öffnen.
2. **Continue with TikTok** → bei TikTok anmelden → zustimmen.
3. Du landest wieder auf `/tiktok/`. Unter **Connected account** stehen Name und Avatar.
4. Ein Video wählen. Die Vorschau läuft, und die Beschreibung lässt sich ändern.
5. **Who can view this video** wählen. Es gibt absichtlich keine Vorauswahl.
   - Solange TikTok die App nicht geprüft hat, geht nur **Only me**.
   - Dafür muss das TikTok-Konto auf **privat** stehen: TikTok-App → Profil → ☰ → Einstellungen → Privatsphäre → Privates Konto.
6. Kommentare/Duett/Stitch nach Wunsch anhaken. Grau heißt: im TikTok-Konto ausgeschaltet.
7. Werbekennzeichnung nur einschalten, wenn das Video wirklich wirbt.
8. Die **Music Usage Confirmation** anhaken → **Post now**. Unten erscheint der Status bis „Posted“.
9. Danach mit **Send as draft** noch einen Entwurf schicken. Er erscheint in der TikTok-App unter Benachrichtigungen bzw. im Postfach.
10. **Disconnect** beendet die Verbindung bei TikTok und löscht die Anmeldung im Helfer.

Safari blockiert hier nichts: Die Seite nutzt keine Drittanbieter-Cookies, nur eine zufällige Verbindungs-ID im Browser.

## Schritt 8 – Checkliste für das neue Demo-Video

Bildschirmaufnahme am Mac: **⇧⌘5** → „Gesamten Bildschirm aufnehmen“. Safari im normalen Fenster, nicht privat.

- [ ] Die **Adresszeile ist immer sichtbar** und zeigt `https://lotwise-app.github.io/tiktok/`, **nie 127.0.0.1 oder localhost**.
- [ ] Zu Beginn kurz die Startseite `https://lotwise-app.github.io/`, dann `/tiktok/` öffnen.
- [ ] Vorher geprüft: Der Helfer läuft mit den **Sandbox**-Schlüsseln der App „Lotwise Demo“ (Schritt 3), und dein Test-Konto steht unter *Sandbox → Target users*.
- [ ] **Continue with TikTok** → die TikTok-Anmeldeseite mit dem **Sandbox-Banner** ist sichtbar.
- [ ] Auf der Zustimmungsseite sind **alle 3 Scopes** zu sehen: `user.info.basic`, `video.publish`, `video.upload`. Kurz stehen bleiben.
- [ ] Zurück auf `/tiktok/`: **Connected account** mit Name und Avatar (user.info.basic).
- [ ] Ein Video wählen und die **Vorschau** kurz abspielen.
- [ ] **Caption** sichtbar ändern.
- [ ] **Who can view this video** aufklappen. Zeigen, dass nichts vorausgewählt ist, dann **Only me** wählen.
- [ ] **Comment / Duet / Stitch** zeigen und einen Haken setzen.
- [ ] **Disclose video content** einschalten:
  - „Your brand“ zeigen → Hinweis „Promotional content“.
  - „Branded content“ zeigen → „Only me“ wird gesperrt, Hinweis „Paid partnership“.
  - Wieder ausschalten.
- [ ] **Music Usage Confirmation** anhaken. „Post now“ wird erst jetzt aktiv.
- [ ] **Post now** (video.publish) → Hinweis „may take a few minutes“ → Status bis **Posted**.
- [ ] **Send as draft** (video.upload) → Status „Sent to your TikTok inbox“.
- [ ] **Disconnect** drücken → die Seite fragt wieder nach „Continue with TikTok“.
- [ ] Am Ende: **Handy** in die Kamera halten oder per QuickTime spiegeln. Zu zeigen:
  - im **privaten** Profil der neue Beitrag mit „Nur ich“;
  - in Benachrichtigungen bzw. Postfach der **Entwurf**.
- [ ] Länge 2–4 Minuten, keine echten Schlüssel im Bild (die Seite zeigt keine).

## Wenn etwas nicht klappt

**Beim Hochladen (GitHub Actions, Schritt „Deploy“):** Die Meldung „FEHLER im Schritt x/7“ sagt Warum und Was tun. Die häufigsten:

| Schritt | Ursache | Was tun |
|---|---|---|
| 1/7 | Secret leer oder Account ID im falschen Format | Secret neu eintragen; Account ID = 32 Zeichen aus 0–9/a–f |
| 2/7 | Token ungültig, abgelaufen oder falsch kopiert | Neuen Token mit Vorlage „Edit Cloudflare Workers“ erstellen, Secret ersetzen |
| 3/7 | Account ID gehört nicht zum Token | Account ID prüfen; beim Token unter „Account Resources“ dein Konto wählen |
| 4/7 | workers.dev-Subdomain konnte nicht angelegt werden | Cloudflare → Workers & Pages → Subdomain → Namen festlegen |
| 5/7 | Token darf KV nicht nutzen | Token mit Vorlage „Edit Cloudflare Workers“ neu erstellen |
| 6/7 | Upload fehlgeschlagen (z. B. E-Mail bei Cloudflare nicht bestätigt) | Hinweis in der Meldung folgen |

**Auf der Seite:**

| Meldung auf der Seite | Bedeutung | Was tun |
|---|---|---|
| The helper is not set up yet | `tiktok/worker.json` ist leer | Schritt 5 |
| …TikTok keys are not stored… (`not_configured`) | Client Key/Secret fehlen bei Cloudflare | Schritt 3, dann Schritt 4 erneut |
| `redirect_uri` / „Something went wrong“ direkt bei TikTok | Redirect URI fehlt in Sandbox oder Production | Schritt 6, genau mit `/` am Ende |
| `invalid_grant` oder Fehler zu `code_verifier` | Code abgelaufen oder PKCE-Format | Erneut verbinden. Bleibt es: in `worker/wrangler.toml` `PKCE = "base64url"` (oder `"off"`) setzen und Schritt 4 wiederholen |
| `unaudited_client_can_only_post_to_private_accounts` | App noch nicht von TikTok geprüft | TikTok-Konto auf privat stellen, „Only me“ wählen |
| `url_ownership_unverified` | URL-Präfix nicht verifiziert | Schritt 6, URL-Eigentum |
| `scope_not_authorized` | Bei der Zustimmung fehlte eine Berechtigung | Disconnect → erneut verbinden, alle 3 erlauben; Scopes im Portal prüfen |
| `spam_risk_too_many_posts` / `reached_active_user_cap` | Tageslimit von TikTok | morgen erneut |
| `state_invalid` | Anmeldung in anderem Tab/Browser begonnen oder > 10 Min. | Anmeldung im selben Safari-Tab neu starten |

Den Zustand des Helfers prüfst du in Safari unter `https://lotwise-tiktok.DEINNAME.workers.dev/health`. Die Antwort zeigt Version, `configured` und die Redirect-URI, aber nie einen Schlüssel.

## Wie die Sicherheit funktioniert (kurz)

- **Schlüssel und Token:**
  - Client Secret und Token kennt nur der Helfer.
  - Die Token liegen **verschlüsselt** (AES-GCM) in Workers KV und werden nach **höchstens 7 Tagen** automatisch gelöscht, bei **Disconnect** sofort (dazu Widerruf bei TikTok).
  - Der Browser hat nur eine zufällige Verbindungs-ID (`lw_tiktok_session`).
- **Zugriff und Schutz:**
  - Der Helfer antwortet nur der Seite `https://lotwise-app.github.io` (CORS).
  - Er begrenzt Anfragen (60 pro Minute je IP) und Beiträge (5 pro Stunde je Verbindung).
  - Er schreibt keine Logs.
  - Anmeldungen sind an den Browser gebunden, der sie gestartet hat (einmaliger Prüfwert), und laufen nach 10 Minuten ab. Dazu kommt PKCE.
- **Videos:**
  - Gepostet werden nur Videos aus `media/tiktok/videos.json`, und zwar per `PULL_FROM_URL` von `https://lotwise-app.github.io/media/tiktok/`.
- **Kosten:** keine. Cloudflare Free und GitHub Actions reichen.

## Für Entwickler

| Thema | Datei oder Befehl |
|---|---|
| Helfer | `worker/src/index.js` (keine Abhängigkeiten), Einstellungen in `worker/wrangler.toml` |
| Tests | `node tests/tiktok_worker_test.mjs` (Teil von `npm test`) |
| Browser-Test | Abschnitt „v5.2.0 tiktok poster“ in `tests/browser_test.py`; nutzt `tests/tiktok_worker_dev.mjs` mit einer TikTok-Attrappe |
| Videos neu bauen | `python3 scripts/gen-tiktok-videos.py` (Playwright + ffmpeg) |
| Endpunkte | `GET /health`, `GET /oauth/start`, `POST /oauth/callback`, `GET /user`, `GET /creator_info`, `POST /post`, `POST /draft`, `POST /status`, `POST /disconnect` |
