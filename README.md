# Anticitogenesis

**Autonomous forensic detection, MediaWiki revision-history bisection, and adversarial Red-Team ledgers for Wikipedia circular reporting (*citogenesis*).**

- **Live Observatory:** [https://atcg.callahan.here](https://atcg.callahan.here)
- **Licensing:** Software, Astro components, validators & Python forensics scripts are licensed under **GPL-3.0-only** (`LICENSE`); original forensic prose and structured JSON ledgers/packs (`src/content/**`, `public/ledgers/**`, `public/packs/**`) are licensed under **CC BY 4.0** (with brief Wikipedia `oldid` revision excerpts attributed under CC BY-SA 4.0).

Modeled after **DRAgNEt**, Anticitogenesis pairs a deterministic Python MediaWiki revision-history engine (`research-system/anticitogenesis_harness.py`) with blind Red-Team archival verification, dual-tier static Astro ledgers (`src/content/cases/` monographs + block-sharded `public/packs/pack-XXXXX.json` ledgers), date-stamped Wikipedia observations, and a zero-touch Google Drive `.citopack.zip` outbox workflow.

## Dual-Tier Architecture

1. **Tier 1 — Forensic Case Monographs (`/cases/<slug>/`)**:
   - Markdown monographs (`src/content/cases/<slug>.md`) paired 1-to-1 with machine-validated JSON chain-of-custody ledgers (`public/ledgers/<slug>.json`).
   - Renders the available stages of the `T0 -> T1 -> T2` diff timeline, side-by-side lexical echo comparison (`T1-1d` Wikipedia snapshot vs. `T1` external quote), Red-Team prior-art sweeps, and the latest checked revision.
2. **Tier 2 — Block-Sharded Packs (`/packs/`, `10000+` Namespace)**:
   - Stores up to 100 audited entries per `public/packs/pack-XXXXX.json` shard (compiled into `public/packs/catalog.min.json` by `scripts/validate-packs.mjs --write-catalog`).
   - The loop count includes only `CERTIFIED_CITOGENESIS` and `CIRCULAR_TEXTUAL_ECHO`. The log also preserves open echoes, partial or mismatched references, inconclusive cases and excluded leads. See [the Stage 3 reconciliation](docs/stage-3-review.md).

## Editing the reader edition

The [investigation browser](/src/pages/cases/index.astro) and [audit log](/src/pages/packs/index.astro) use the same filters and shareable URLs. The investigation browser lists published monographs. The audit log includes every pack entry, including excluded leads and checks with no monograph.

- Add one entry per permanent case ID in [src/editorial](src/editorial). Use plain text for `headline` (up to 85 characters) and `teaser` (up to 210). Choose a `subject`, a `pattern` and optional `collections` from the lists in [editorial.mjs](src/utils/editorial.mjs).
- A new import immediately uses its Markdown title and summary until edited. The homepage, case pages, RSS and JSON feeds share the same display copy. Editing this copy leaves the research fingerprint and observation history intact.
- To nominate a homepage feature, add its ID to `features` in [editorial.mjs](src/utils/editorial.mjs). Each build selects only edited cases whose current verdict is `CERTIFIED_CITOGENESIS`. The starting story is randomized on each visit.
- Run `npm run build` to validate the copy and compile the site, then `python scripts/check_rendered.py` to check the published evidence trails and prior sources.

## Public feeds

- [RSS](https://atcg.callahan.here/rss.xml) lists published case files.
- [Stats JSON](https://atcg.callahan.here/stats.json) is a compact, public, cross-origin endpoint for website widgets. Version 1 returns `schemaVersion`, the homepage's `stats`, and up to three `latestCases` with `title` (display headline), `label` (Wikipedia article title), `summary`, canonical `url`, and `publishedAt` (UTC date). Cases posted on the same day are ordered by descending case ID. The endpoint updates with each site build.
- [Cases index JSON](https://atcg.callahan.here/cases-index.json) lists every published case as `{ schemaVersion: 1, cases }`. Each row has `label` (Wikipedia article title), `title` (display headline), `url` (canonical case page), and `publishedAt` (UTC date), without the case summary. Newest cases come first, with descending case ID as the same-day tiebreaker. This public, cross-origin file updates with each site build.

## Quickstart

```bash
npm ci
python -m pip install -r requirements.txt   # in an active Python 3.10+ virtual environment
npm run harness:test     # Run Python MediaWiki forensics harness unit & trap self-tests
npm run validate:py      # Check ledger JSON integrity & zero-PII hygiene
npm run build:packs      # Verify fingerprints and regenerate public/packs/catalog.min.json
npm run test:py          # Offline history, attachment and local remote integration tests
npm test                 # Run Node.js validator & temporal-invariant test suite
npm run build            # Run pre-build Astro schema gate & compile static site to ./dist
```

## Zero-Touch Google Drive Outbox Setup (`.citopack.zip`)

`.github/workflows/anticitogenesis-drive-outbox.yml` requests a poll of the Google Drive `anticitogenesis/outbox` folder every 5 minutes (actual scheduling can lag) for `*.citopack.zip` bundles, validates schemas/fingerprints/zero-PII invariants, commits directly to `main` (triggering Cloudflare Workers Builds onto `atcg.callahan.here`), and moves bundles into `processed/` (or `failed/`).

To activate unattended auto-publishing:
1. Share the `anticitogenesis` Google Drive workspace folder as **Editor** with your service account (`dragnet-gemini@dragnet-etymology.iam.gserviceaccount.com`).
2. Add **`GOOGLE_SERVICE_ACCOUNT_JSON`** in GitHub (**Settings -> Secrets and variables -> Actions**). Canonical folder IDs for `outbox`, `processed`, and `failed` are pre-configured with optional secret overrides (`ANTICITOGENESIS_OUTBOX_FOLDER_ID`, `ANTICITOGENESIS_PROCESSED_FOLDER_ID`, `ANTICITOGENESIS_FAILED_FOLDER_ID`).

## Evidence and monitoring

Research lives in the ledger and pack. Narrative edits live in Markdown. The site uses the latest complete [observation snapshot](public/observations.json) for current status. Historical T3 records remain part of the original audit. Changes to an audit, claim, source, quoted text, snapshot or finding invalidate the research fingerprint and make the old observation ineligible.

The [Wikipedia check](.github/workflows/wikipedia-status.yml) runs daily and can be started manually. It needs no Drive credentials. Run `npm run sync:fixes` for a dry run or append `-- --write` to replace the local snapshot after a complete scan. Add `--refresh` to recompute automated results after a parser change. Direct reviews expire when the checked revision or research fingerprint changes. Failed reads leave the last successful snapshot in place and fail the job. Dates on the site refer to that snapshot. A newly published case starts with no current observation.

- **Present** requires the cited URL in an inline reference at the claim's wording. The count includes tagged references. The tag filter is a subset.
- **Removed** requires a continuous revision chain from the checked version to an absent revision whose parent contains the attachment. The timestamp of this edit determines the pre-audit or post-audit count. Reappearing references are checked again.
- **Needs confirmation** includes changed wording, unresolved references, links remaining elsewhere, stale fingerprints and inconclusive searches. The default search covers up to 180 revisions per page. Use `--refresh` and increase `--history-limit` for a deeper check.
- Editors can use the source and revision links to review the evidence. The site no longer generates ready-to-post Wikipedia notices.

## Reproduce a history

```sh
python research-system/anticitogenesis_harness.py --bisect "Kfar Hounah" "according to local legend" \
  --start-id 961886597 --end-id 1237568073 \
  --reference "{{cite web|date=2021-09-07|url=https://www.the961.com/reasons-for-roadtrip-to-kfarhouna-lebanon/}}"
```

The history command follows consecutive revisions to catch deletions and returns. It reports the first observed insertion, the last version before the publication window, and the first attached source. Use `--limit` to change the default 200-edit budget and `--source-quote` to screen for a missing anchor in the published wording. A partial range cannot establish first use. A shared phrase cannot prove copying. Verify the original publication date, check the exact claim and conduct the independent earlier-source search in [AGENTS.md](AGENTS.md). Do not submit a checkpoint as T2.

## Import contract

- Use a root `entries.json` array or an object with an `entries` array. For each `monograph_slug` include matching `ledgers/<slug>.json` and `cases/<slug>.md`. No extra files. The importer allocates permanent IDs, replaces the two Markdown ID placeholders and computes derived fields. Published schemas live in [schemas](schemas).
- Use HIGH, MEDIUM, LOW or NONE for echo strength. Preserve more precise wording in `lexical_echo_detail`. Unknown metadata in an excluded lead must be explicit. A prior source may be plain text or an object with a title and optional date, URL and note.
- Use ISO year, month or day for publication precision. The entire interval must fit the timeline. Calendar days are UTC dates and decimal years use 365.2425 days. Inexact endpoints suppress derived durations. Legacy Markdown lag fields are ignored.
- Run `python scripts/pack_citopack_outbox.py <bundle.citopack.zip>` to import locally. Each bundle is checked in isolation. Equivalent replays are safe. A conflicting slug, changed evidence under the same identity, orphan file or malformed record rejects the bundle. Submit corrections through a reviewed repository change.
- The poller starts each transaction from remote main. It verifies the published data directories against the fetched remote before archiving. Push conflicts leave the bundle queued for fresh ID allocation on retry. Validation failures go to the failed folder and fail the run after the other jobs finish.
- Version 2 fingerprints cover the complete research record in recursively sorted key order with separate case and pack domains. Derived timing, the digest itself, shard location and historical T3 are excluded. Only newly allocated records are initialized during import. For reviewed corrections use the explicit `initialize` function in [material.mjs](scripts/material.mjs) on the affected ledger and matching pack row. Inspect their diff and regenerate the catalog. Builds never regenerate or stamp data.
