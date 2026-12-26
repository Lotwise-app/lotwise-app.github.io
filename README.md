# Lotwise

Kostenloser Positionsgrößen-Rechner und Paper-Trading für Crypto-Futures (GitHub Pages).

## Bearbeiten

- **`src/`** – hier wird der lesbare Quellcode bearbeitet.
- Die gebauten Dateien im Repo-Root (`index.html`, `engine.js`, `paper.js`, `trade/…`) **niemals direkt ändern**. Nach jeder Änderung an `src/` neu bauen.

## Befehle

```bash
npm install
npm run build          # src/ → Repo-Root (Safari 11 / iOS 11+)
npm test               # Build + Paper-Engine-Tests + Syntax-/Determinismus-Checks
npm run test:browser   # optional: Playwright mit simulierten Börsendaten
```

Der Build wandelt modernes JavaScript (`??`, `?.`, …) mit esbuild um, damit die Seite auf alten iPhones (iOS 11+) läuft. `google39e7b221d6f55c40.html` und `tiktokdnAssxr9xSpWBuvABTFap1mxGAnRfgej.txt` (Verifizierungsdateien) werden vom Build nicht angefasst – niemals löschen oder verschieben.
