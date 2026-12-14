# Anticitogenesis

**Autonomous forensic detection, MediaWiki revision-history bisection, and adversarial Red-Team ledgers for Wikipedia circular reporting (*citogenesis*).**

Modeled after **DRAgNEt**, Anticitogenesis pairs a deterministic Python MediaWiki revision-bisection engine (`research-system/anticitogenesis_harness.py`) with blind Red-Team archival verification, dual-tier static Astro ledgers (`src/content/cases/` monographs + block-sharded `public/packs/pack-XXXXX.json` ledgers), one-click Wikipedia Talk-page proof slips (`?view=talk-slip`), and a zero-touch Google Drive `.citopack.zip` outbox workflow.

## Dual-Tier Architecture

1. **Tier 1 — Forensic Case Monographs (`/cases/<slug>/`)**:
   - Markdown monographs (`src/content/cases/<slug>.md`) paired 1-to-1 with machine-validated JSON chain-of-custody ledgers (`public/ledgers/<slug>.json`).
   - Renders the complete `T0 -> T1 -> T2` diff timeline, side-by-side lexical echo comparison (`T1-1d` Wikipedia snapshot vs. `T1` external quote), Red-Team prior-art sweeps, and `?view=talk-slip` Talk-page remediation wikitext.
2. **Tier 2 — Block-Sharded Packs (`/packs/`, `10000+` Namespace)**:
   - Stores up to 100 audited entries per `public/packs/pack-XXXXX.json` shard (compiled into `public/packs/catalog.min.json` by `scripts/validate-packs.mjs --write-catalog`).
   - Tracks both positive findings (`CERTIFIED_CITOGENESIS`, `CIRCULAR_TEXTUAL_ECHO`, `STAGE_1_OPEN_ECHO`, `TRAP_F_PARTIAL_OR_DRIFTED_REF`) and audited negative controls (`TRAP_A_ANACHRONISTIC_CITE`, `TRAP_C1..C3`) so automated harvesters never re-audit already-falsified claims.

## Quickstart

```bash
npm install
npm run harness:test     # Run Python MediaWiki forensics harness unit & trap self-tests
npm run validate:py      # Check ledger JSON integrity & zero-PII hygiene
npm run build:packs      # Stamp SHA-256 fingerprints & compile public/packs/catalog.min.json
npm test                 # Run Node.js validator & temporal-invariant test suite
npm run build            # Run pre-build Astro schema gate & compile static site to ./dist
```

## Zero-Touch Google Drive Outbox Setup (`.citopack.zip`)

`.github/workflows/anticitogenesis-drive-outbox.yml` polls your Google Drive `outbox` folder every 5 minutes for `*.citopack.zip` bundles (and exits cleanly with status `0` if repository secrets are not yet configured). To enable unattended auto-publishing, add these repository secrets in GitHub (**Settings -> Secrets and variables -> Actions**):

- `GOOGLE_SERVICE_ACCOUNT_JSON`: Service account JSON key granted Editor access to the `anticitogenesis/outbox` Drive folder (`1StiPozAgHvYKwevKVWxan9ClYeuL-8ID`).
- `ANTICITOGENESIS_OUTBOX_FOLDER_ID`: `1StiPozAgHvYKwevKVWxan9ClYeuL-8ID`
- `ANTICITOGENESIS_PROCESSED_FOLDER_ID`: *(optional)* Drive folder ID for ingested bundles.
- `ANTICITOGENESIS_FAILED_FOLDER_ID`: *(optional)* Drive folder ID for quarantined bundles failing schema gates.

## Deployment (Cloudflare Workers Static Assets)

Connect `radbot44/anticitogenesis` to Cloudflare Workers Builds (`Build command: npm run build`, `Deploy command: npx wrangler deploy`), or deploy manually with `npm run deploy`.
