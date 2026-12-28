# Security policy

Lotwise is a static website (GitHub Pages). There is no server, no login and no database: everything a visitor enters stays in their own browser (`localStorage` / `sessionStorage`). Security issues are still taken seriously – a script injection on `lotwise-app.github.io` could read or delete a visitor's journal and practice data.

## Supported versions

Only the version that is currently live on <https://lotwise-app.github.io/> receives fixes. The version is shown in the footer of every page and in the service worker cache name (`lotwise-vX.Y.Z`).

## Reporting a vulnerability

Please report privately – do **not** put exploit details in a public issue, pull request or discussion.

1. **Preferred:** GitHub private vulnerability reporting – open the repository's **Security** tab and click **Report a vulnerability** (direct link: <https://github.com/Lotwise-app/lotwise-app.github.io/security/advisories/new>).
2. **If that button is not available:** open a normal GitHub issue titled *“Security contact request”* **without any technical details**. The maintainer will reply with a private way to send the report.

Helpful in a report: the affected page/URL, browser and version, steps to reproduce, and what an attacker could achieve. A proof of concept that runs against a **local build** is ideal.

There is no bug bounty. You will get an answer as soon as the maintainer can; fixed issues are listed in the security section of `CHANGELOG.md` (with credit, if you want it).

## Testing rules

- Test against a local build: `npm ci && npm run build`, then serve the repository root (for example `python3 -m http.server`).
- Against the live site only normal, passive browsing – no load tests, scanners or fuzzing.
- Never attack third parties Lotwise talks to (exchanges, exchange-rate and news services, GitHub).
- Never access or modify other people's data.

## In scope

- The website: all pages, scripts and the service worker on `lotwise-app.github.io`.
- The data pipeline: `scripts/news/` and `data/news.json` (RSS headlines are third-party input).
- The GitHub Actions workflows in `.github/workflows/`.

Out of scope: the exchanges and data providers themselves, GitHub's own infrastructure and TLS configuration, and social engineering.

## How the site protects itself (overview)

- Hash-based Content-Security-Policy `<meta>` on every page (no inline event handlers, no `eval`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-src 'none'`), generated at build time by `scripts/csp.mjs`; `connect-src` lists exactly the exchange and exchange-rate hosts the app uses.
- `Referrer-Policy` via `<meta name="referrer" content="strict-origin-when-cross-origin">`; external links use `rel="noopener noreferrer"`.
- Untrusted data is escaped before it reaches HTML; imported files (journal, practice accounts, backups, learn progress) are size-limited and normalised; prototype keys are dropped.
- News links must be absolute `http(s)` URLs; headlines are plain text. The news workflow validates `data/news.json` against a strict schema and commits nothing if validation fails.
- The service worker caches same-origin responses only and never caches market data.
- GitHub Actions are pinned to full commit SHAs and run with least-privilege `permissions`.

GitHub Pages cannot send custom HTTP headers, so `frame-ancestors`, `X-Frame-Options` and CSP violation reports are not available; a small script hides pages that are loaded inside a frame instead.

## Automated checks (since v3.4.0)

- `npm audit`: 0 known vulnerabilities at any level, checked for every release.
- `scripts/secret-scan.mjs` runs inside `npm test`. It scans every tracked file for:
  - private keys;
  - cloud, GitHub, Slack and payment tokens;
  - AI API keys;
  - passwords in URLs;
  - assigned secrets.

  The website itself needs no API keys. The only secrets (since v5.2.0) are the TikTok client key and client secret of
  the optional helper for `/tiktok/` (`worker/`, a Cloudflare Worker). They are stored only as Cloudflare secrets
  (optionally also as GitHub Actions secrets for the deploy button), never in the repository, the browser or a log.
  TikTok access tokens stay inside the helper, AES-GCM encrypted in Workers KV for at most 7 days; the browser only
  holds a random connection id. The helper accepts calls only from https://lotwise-app.github.io (CORS), binds every
  sign-in to the browser that started it (one-time value + state + PKCE) and writes no logs. Tests: `tests/tiktok_worker_test.mjs`.
- XSS cases in `tests/browser_v340.py` feed `<img src=x onerror=…>` into:
  - the symbol search;
  - journal notes;
  - teacher task links;
  - exchange CSV imports;
  - news headlines.

  Each case shows the payload as plain text and never runs it.
- The whole browser suite runs under the real Content-Security-Policy and fails on any violation.
- XSS fuzz test, `tests/browser_xss_fuzz.py` (since v3.4.1; also the section `xss fuzz` in `browser_test.py`).
  - It feeds the same payload into every input that can come from someone else:
    - 28 URL parameters plus the hash, on 21 pages in en, de and ar;
    - every Lotwise `localStorage` key, including `__proto__` / `constructor` keys (prototype pollution);
    - a restored backup;
    - imported journal, account and backup files;
    - a student's result file and result code opened by a teacher.
  - It fails if the payload becomes an HTML element, runs, adds a `javascript:` link or pollutes `Object.prototype`.
  - A control check proves that the payload really reaches the pages, where it is shown as text.

## Security contact file and dependency updates

- `/.well-known/security.txt` (RFC 9116) points to the private reporting link above. Its `Expires` date must be renewed before it passes, at least once a year.
- `.github/dependabot.yml` opens weekly update pull requests for the pinned GitHub Actions and for the npm dev dependency.
