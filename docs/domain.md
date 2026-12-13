# Eigene Domain (v3.8.0)

Lotwise läuft auf `https://lotwise-app.github.io`. Ein Umzug auf eine eigene Domain (z. B. `https://lotwise.app`) ist
**eine Einstellung**. Die Kosten fallen nur für die Domain beim Registrar an. GitHub Pages und HTTPS bleiben kostenlos.

## 1. Die eine Einstellung

`config/site.json`:

```json
{ "origin": "https://lotwise.app", "goatcounter": "" }
```

Danach `npm run build`. Der Build stellt dann automatisch um:

| Was | Wo |
|---|---|
| canonical, `og:url`, `og:image`, hreflang (alle Seiten, 7 Sprachen) | `scripts/build.mjs` → `withOrigin()` |
| sitemap.xml, robots.txt, manifest, JSON-LD der Landingpages | `buildCopy` / `gen-landing.mjs` / `gen-knowledge.mjs` |
| Domain-Hinweis auf Trade-Karten, PWA-Host-Prüfung | `withOrigin()` in `buildJs` |
| **CNAME**-Datei im Repo-Root (für GitHub Pages) | wird geschrieben, sobald `origin` nicht auf `*.github.io` endet |
| CSP (`connect-src`/`img-src`) | `'self'` → keine Änderung nötig |

Kontrolle nach dem Build:

```bash
grep -rl "lotwise-app.github.io" --include=*.html . | grep -v node_modules | head
cat CNAME
```

Erwartet: keine Treffer außer Links zum GitHub-Repository (`github.com/Lotwise-app/…`), CNAME = neue Domain.

Bewusst **nicht** automatisch umgestellt (bei einem Umzug von Hand prüfen):
- `apps/android/` (TWA-Manifest, `strings.xml`): Die Android-App braucht dafür einen neuen Build und neue
  Digital Asset Links (`/.well-known/assetlinks.json`) auf der neuen Domain.
- `redirect-old/`: alte Weiterleitungsseiten eines früheren Umzugs. Sie zeigen absichtlich auf die github.io-Adresse,
  die GitHub dann selbst weiterleitet.

Getestet am 2026-12-13 mit `origin = https://lotwise.app`: CNAME geschrieben; canonical, hreflang, Sitemap und
Trade-Karten zeigen auf die neue Domain. Danach zurückgestellt.

## 2. DNS beim Registrar

Für eine Apex-Domain (`lotwise.app`) vier A-Records und vier AAAA-Records auf GitHub Pages:

```
A     185.199.108.153   185.199.109.153   185.199.110.153   185.199.111.153
AAAA  2606:50c0:8000::153  2606:50c0:8001::153  2606:50c0:8002::153  2606:50c0:8003::153
```

Für `www`: CNAME `www` → `lotwise-app.github.io`.
Danach im GitHub-Repo unter Settings → Pages → Custom domain die Domain eintragen und „Enforce HTTPS“ aktivieren.
Das Zertifikat kann bis zu 24 h dauern. Domain in GitHub **verifizieren** (Settings → Pages → Verified domains),
damit niemand sie übernehmen kann.

## 3. Weiterleitungen

- GitHub Pages leitet `https://lotwise-app.github.io/<pfad>` automatisch per **301** auf `https://<domain>/<pfad>` weiter,
  sobald die Custom Domain gesetzt ist. Alle Pfade bleiben gleich (`/de/trade/`, `/tools/paper-trading/` …).
- `www.<domain>` → `<domain>` macht GitHub ebenfalls automatisch, wenn beide DNS-Einträge existieren.
- Google Search Console: neue Domain als Property anlegen, Sitemap `https://<domain>/sitemap.xml` einreichen und
  in der alten Property die **Adressänderung** melden. Die Datei `google39e7b221d6f55c40.html` bleibt im Repo
  (nie löschen), damit die alte Property bestätigt bleibt.

## 4. Wichtig: lokale Daten der Nutzer

Journal, Übungskonto, Lernfortschritt usw. liegen im `localStorage` – und der ist **an die Domain gebunden**.
Nach dem Umzug sieht die neue Domain die alten Daten nicht. Ohne Server gibt es dafür keine automatische Übertragung.

Ehrlicher Ablauf:
1. Mindestens 2–4 Wochen vorher auf allen Seiten einen Hinweis zeigen: „Lotwise zieht um. Sichere deine Daten unter
   *Meine Daten → Exportieren*.“
2. Nach dem Umzug: auf der neuen Domain *Meine Daten → Importieren* (Sicherungsdatei).
3. Der Umzug ist **nicht rückgängig zu machen, ohne dass Nutzer wieder exportieren müssen**. Deshalb nur einmal umziehen.

Bis dahin ändert v3.8.0 nichts an der Adresse. `config/site.json` steht weiter auf `https://lotwise-app.github.io`, und es wird
keine CNAME-Datei geschrieben.

## 5. GoatCounter nach dem Umzug

In GoatCounter unter Settings die erlaubten Domains anpassen (falls gesetzt). Der Code in `config/site.json` bleibt gleich.
