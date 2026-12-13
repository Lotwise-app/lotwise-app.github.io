# Branch-Schutz für `main` – Schritt für Schritt

Ziel: Nichts kommt auf `main` (und damit live), solange der CI-Check „test“ (Workflow „CI“) nicht grün ist.

## Einstellung in GitHub (Ruleset, empfohlen)

1. Öffne <https://github.com/Lotwise-app/lotwise-app.github.io/settings/rules> (Repository → **Settings** → links **Rules** → **Rulesets**).
2. **New ruleset** → **New branch ruleset**.
3. **Ruleset name**: `main schützen`. **Enforcement status**: **Active**.
4. **Bypass list**: leer lassen. Dann gilt die Regel auch für Admins und für dich.
5. **Target branches** → **Add target** → **Include default branch** (das ist `main`).
6. Unter **Branch rules** anhaken:
   - **Restrict deletions**
   - **Block force pushes**
   - **Require a pull request before merging**. „Required approvals“ auf 0 lassen, wenn du allein arbeitest.
   - **Require status checks to pass**, dann:
     - **Require branches to be up to date before merging** anhaken.
     - **Add checks** → `test` eintippen → den Check **test** (GitHub Actions) wählen.
7. **Create** klicken.

## Alternative: klassische Branch Protection

1. Repository → **Settings** → **Branches** → **Add branch protection rule**.
2. **Branch name pattern**: `main`.
3. Anhaken:
   - **Require a pull request before merging**
   - **Require status checks to pass before merging**, dazu **Require branches to be up to date before merging** und in der Suche `test` wählen
   - **Do not allow bypassing the above settings**
4. **Create** / **Save changes**.

## Was sich danach ändert

- Der Merge-Knopf in einem Pull Request bleibt grau, solange „test“ rot ist oder noch läuft.
- Automatische Commits direkt auf `main` werden abgelehnt. Das betrifft den Job „Fetch news RSS“, der `data/news.json` pusht. Dafür gibt es zwei Wege:
  - den Job im Ruleset unter **Bypass list** → **Add bypass** → **GitHub Actions** (bzw. die App „github-actions“) erlauben;
  - oder den Job einen Pull Request öffnen lassen.
- Prüfen: Lege einen Test-PR mit absichtlich rotem Test an. Der Merge muss gesperrt sein.

## Regel für Claude

Merge nur, wenn **alle** Punkte erfüllt sind:
- CI auf dem Branch komplett grün;
- Unit- und Playwright-Tests (Desktop + Handy, 7 Sprachen) bestanden;
- QA_REPORT ohne offene Punkte;
- keine CSP- oder Konsolenfehler;
- Regressionstests grün;
- `google39e7b221d6f55c40.html` vorhanden.

Ist auch nur ein Punkt rot: nicht mergen, sondern beheben oder berichten. Nach jedem Livegang folgt ein Smoke-Test der Live-Seite. Ist dort etwas kaputt: sofort revert.
