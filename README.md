# Multiverse Citizenship Bureau

A tongue-in-cheek, entirely static interdimensional citizenship portal. Includes 18 assessment questions, 32 fictional universe profiles, a deterministic six-trait matching engine, searchable registry, anonymous or named PNG certificates, and portable result links.

## Run locally

Open `dist/index.html` directly, or run `python3 -m http.server 8080 --directory dist` and visit http://localhost:8080. Modern browsers only; no install, backend, account, paid API, or build is required.

## Deploy freely with GitHub Pages

1. Create a new **public** GitHub repository and upload these files (including the hidden `.github` directory) to its main branch. Do not copy the ChatGPT-specific `.openai` directory.
2. In Settings → Pages, select GitHub Actions as the source. The included workflow publishes `dist/` on each push to main.
3. Open the Pages URL reported by GitHub after the workflow completes. All links and assets are relative; the site works under a repository subpath.
4. Optional: add a custom domain using GitHub Pages' domain settings.

## Privacy and methodology

Data remains in localStorage on the visitor's device; the host may maintain ordinary access logs. Each question awards two points to one trait and one to another. The 54-point trait distribution is normalized; the lowest L1 distance from the normalized editorial universe profiles wins, with universe ID breaking ties. Affinity is one minus half the distance; it is not a probability or psychometric measure. IDs include a world code and a random 64-bit suffix, not a centralized registration. Share URLs include only universe code, ID, affinity, and issue date; anyone can fabricate these fictional records. No actual governmental or authentication service exists.

## Test

Run `node tests.js` from the repository root. Browser support includes Canvas PNG download and Clipboard API (with text fallback).

## Roadmap

- More universe profiles, translations and alternate assessment sets.
- Optional printable passport booklet and accessible print certificate.
- A newsletter or opt-in visitor feedback.
- Public registry contribution workflow with editorial moderation.

## Monetization experiments

Keep the core citizenship experience free. Consider optional physical novelty passports, poster prints, fictional universe guidebooks, a small sponsor slot, or a paid collection of expanded fictional lore. Do not sell assessment results; no tracking or monetization is installed.

## License

MIT. See LICENSE. All worlds are fictional, and all certificates are explicitly non-governmental novelty documents.
