# Anticitogenesis

**Autonomous forensic detection, MediaWiki revision-history bisection, and adversarial Red-Team ledgers for Wikipedia circular reporting (*citogenesis*).**

- **Live Observatory:** [https://atcg.callahan.here](https://atcg.callahan.here)
- **Licensing:** Software, Astro components, validators & Python forensics scripts are licensed under **GPL-3.0-only** (`LICENSE`); original forensic prose and structured JSON ledgers/packs (`src/content/**`, `public/ledgers/**`, `public/packs/**`) are licensed under **CC BY 4.0** (with brief Wikipedia `oldid` revision excerpts attributed under CC BY-SA 4.0).

Modeled after **DRAgNEt**, Anticitogenesis pairs a deterministic Python MediaWiki revision-bisection engine (`research-system/anticitogenesis_harness.py`) with blind Red-Team archival verification, dual-tier static Astro ledgers (`src/content/cases/` monographs + block-sharded `public/packs/pack-XXXXX.json` ledgers), one-click Wikipedia Talk-page proof slips (`?view=talk-slip`), and a zero-touch Google Drive `.citopack.zip` outbox workflow.

## Dual-Tier Architecture

1. **Tier 1 — Forensic Case Monographs (`/cases/<slug>/`)**:
   - Markdown monographs (`src/content/cases/<slug>.md`) paired 1-to-1 with machine-validated JSON chain-of-custody ledgers (`public/ledgers/<slug>.json`).
   - Renders the complete `T0 -> T1 -> T2` diff timeline, side-by-side lexical echo comparison (`T1-1d` Wikipedia snapshot vs. `T1` external quote), Red-Team prior-art sweeps, and `?view=talk-slip` Talk-page remediation wikitext.
2. **Tier 2 — Block-Sharded Packs (`/packs/`, `10000+` Namespace)**:
   - Stores up to 100 audited entries per `public/packs/pack-XXXXX.json` shard (compiled into `public/packs/catalog.min.json` by `scripts/validate-packs.mjs --write-catalog`).
   - Tracks both positive findings (`CERTIFIED_CITOGENESIS`, `CIRCULAR_TEXTUAL_ECHO`, `STAGE_1_OPEN_ECHO`, `TRAP_F_PARTIAL_OR_DRIFTED_REF`) and audited negative controls (`TRAP_A_ANACHRONISTIC_CITE`, `TRAP_C1..C3`, `TRAP_E`) so automated harvesters never re-audit already-falsified claims.

## Public feeds

- [RSS](https://atcg.callahan.here/rss.xml) lists published case files.
- [Stats JSON](https://atcg.callahan.here/stats.json) is a compact, public, cross-origin endpoint for website widgets. Version 1 returns `schemaVersion`, the homepage's `stats`, and up to three `latestCases` with `title` (full case title), `label` (Wikipedia article title), `summary`, canonical `url`, and `publishedAt` (UTC date). Cases posted on the same day are ordered by descending case ID. The endpoint updates with each site build.
- [Cases index JSON](https://atcg.callahan.here/cases-index.json) lists every published case as `{ schemaVersion: 1, cases }`. Each row has `label` (Wikipedia article title), `title` (full case title), `url` (canonical case page), and `publishedAt` (UTC date), without the case summary. Newest cases come first, with descending case ID as the same-day tiebreaker. This public, cross-origin file updates with each site build.

## Quickstart

```bash
npm ci                   # (or npm install on first clone)
npm run harness:test     # Run Python MediaWiki forensics harness unit & trap self-tests
npm run validate:py      # Check ledger JSON integrity & zero-PII hygiene
npm run build:packs      # Stamp SHA-256 fingerprints & compile public/packs/catalog.min.json
npm test                 # Run Node.js validator & temporal-invariant test suite
npm run build            # Run pre-build Astro schema gate & compile static site to ./dist
```

## Zero-Touch Google Drive Outbox Setup (`.citopack.zip`)

`.github/workflows/anticitogenesis-drive-outbox.yml` polls the Google Drive `anticitogenesis/outbox` folder every 5 minutes for `*.citopack.zip` bundles, validates schemas/fingerprints/zero-PII invariants, commits directly to `main` (triggering Cloudflare Workers Builds onto `atcg.callahan.here`), and moves bundles into `processed/` (or `failed/`).

To activate unattended auto-publishing:
1. Share the `anticitogenesis` Google Drive workspace folder as **Editor** with your service account (`dragnet-gemini@dragnet-etymology.iam.gserviceaccount.com`).
2. Add **`GOOGLE_SERVICE_ACCOUNT_JSON`** in GitHub (**Settings -> Secrets and variables -> Actions**). Canonical folder IDs for `outbox`, `processed`, and `failed` are pre-configured with optional secret overrides (`ANTICITOGENESIS_OUTBOX_FOLDER_ID`, `ANTICITOGENESIS_PROCESSED_FOLDER_ID`, `ANTICITOGENESIS_FAILED_FOLDER_ID`).
