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
   - The catalog counts individual evidence records. The homepage counts a reviewed multi-page loop once. The loop count includes only `CERTIFIED_CITOGENESIS` and `CIRCULAR_TEXTUAL_ECHO`. The log also preserves open echoes, partial or mismatched references, inconclusive cases and excluded leads. See [the initial reconciliation](docs/stage-3-review.md) and [the targeted follow-up](docs/stage-5-review.md).

## Editing the reader edition

The [investigation browser](/src/pages/cases/index.astro) and [audit log](/src/pages/packs/index.astro) use the same filters and shareable URLs. The investigation browser lists published monographs. The audit log includes every pack entry, including excluded leads and checks with no monograph.

- Add one entry per permanent case ID in [src/editorial](src/editorial). Use plain text for `headline` (up to 85 characters) and `teaser` (up to 210). Choose a `subject`, a `pattern` and optional `collections` from the lists in [editorial.mjs](src/utils/editorial.mjs).
- A new import immediately uses its Markdown title and summary until edited. The homepage, case pages, RSS and JSON feeds share the same display copy. Editing this copy leaves the research fingerprint and observation history intact.
- Nominate with `suggestFeature`. Editors pair a selected case ID with its current verdict in `selections` in [editorial.mjs](src/utils/editorial.mjs). An exceptional circular echo can qualify when distinctive evidence makes the transmission clear, even if the underlying fact is older. Certification and echo remain distinct. Changing the verdict or removing the display copy retires the slot and its discovery boost. The starting story is randomized on each visit.
- Run `npm run build` to validate the copy and compile the site, then `python scripts/check_rendered.py` to check the published evidence trails and prior sources.

### Reading and discovery

The homepage, investigation browser, case pages and My reading use the same canonical case IDs. The browser keeps bookmarks, reading position, read status and visit timestamps in local storage under `anticitogenesis.reader.v1`. After 30 minutes away, the next visit shows additions since the previous one. Clearing reading history keeps bookmarks. New cases enter discovery automatically. Add specific connections between primary case numbers to [connections.json](src/reading/connections.json) when appropriate. Recommendations also consider shared publishers, subjects and patterns.

### Optional reader stories

A case opens directly on the monograph until a separate story exists. A reader story lives in `src/stories/CASE-XXXX.json` under the primary ID. For new citopacks, use `stories/<slug>.json` and let the importer assign that ID. The original monograph remains available at `#investigation`. A replay cannot overwrite an existing story.

```json
{
  "byline": "Anticitogenesis",
  "paragraphs": [
    {"text": "The clue was in an earlier edit.", "links": [{"phrase": "an earlier edit", "step": "origin"}]}
  ]
}
```

Use plain text. A paragraph can include a `heading` and a list of `links` in reading order. Each phrase matches the exact words in that paragraph. Include at least one evidence step in the story. The build resolves `origin`, `snapshot`, `source`, `return` when present, and numbered bridges such as `bridge-0` from the ledger. To reference a merged page, supply its `slug` on the link. No external URL, raw markup or case number belongs in the prose. Both ingestion and the site build reject unresolvable links.

For a supporting source outside the timeline, use the unique label of a simple inline HTTPS link already in the case monograph. For example, `{"phrase":"page 84","reference":"Paul Grein reported the plan in *Billboard*"}` links directly to the same report. A missing or repeated label fails validation. Timeline links retain evidence previews.

### Investigation artwork

Use the [artwork guide](artwork/README.md) for authentic source images, team ownership, visual checks and release. Run `npm run art:desk` for the local review page and copyable [team handoffs](artwork/HANDOFFS.md). Source images retain their individual rights and credits. Unreleased drafts stay in ignored scratch storage. An approved bundle under `public/artwork/<primary-case-id>/` supplies the homepage cards, investigation index, related cards and case page. The interactive evidence diagram remains available on the case page.

A research submission may include [optional visual leads](artwork/README.md#optional-visual-leads-in-research-submissions) under `visuals/<slug>.json`. The importer validates and pairs them with the new record without retrieving any image.

### Incoming editorial copy

A research agent can include an optional `editorial/<slug>.json` file alongside `cases/<slug>.md` and `ledgers/<slug>.json` in the same citopack. The file contains one object without a case ID. The importer assigns the permanent ID, validates the copy with the rest of the staged site and publishes it in the same transaction.

```json
{
  "headline": "How a spelling fix turned a city into a group of hunters",
  "teaser": "An edit changed Gow to Gao. A later article described the city as a group of hunters. Wikipedia then cited the article.",
  "subject": "History",
  "pattern": "Names & identities",
  "explanation": "The hunters appear in earlier accounts. The spelling change is the part of the story we can trace through the edits.",
  "suggestFeature": true
}
```

Use a concrete headline and write the teaser for a reader who has never seen the research. Keep the finding within the evidence. The optional `explanation` can expand on the finding in up to 500 characters. A boolean `suggestFeature` nominates an eligible case for the editor. Only the curated list controls the homepage. Existing bundles without the file continue to work. A conflicting replay is rejected. Submit changes to published cases as reviewed repository edits.

Run `npm run editorial:report` for missing copy, pending eligible nominations and retired homepage slots. The report also appears in GitHub Actions. Research agents can use the [submission notes](AGENTS.md).

## One investigation can cover several pages

An investigation is the reader-facing story. Each Wikipedia page keeps a separate numbered record, revision history, fingerprint and observation. For example, CASE-0175 and CASE-0176 follow one passage across *Driving Rain* and *Hidden track*. Both IDs find the same story. The audit log and dataset retain both records. The status is reported as mixed if the pages diverge.

The build and the isolated importer check for matching claims or matching quoted passages at the same source, across the catalog and within a bundle. They ignore archive wrappers, tracking parameters, fragments, punctuation and case in the wording. Source paths and meaningful query parameters remain distinct. A publication can be used for multiple different passages. The check cannot identify every paraphrase or republication. A flagged bundle is rejected before publication with the matching IDs and reason. The Drive poller moves it to the failed folder for review.

For a confirmed companion, review the evidence and make a repository change. Consolidate the primary narrative and copy, then replace the companion’s editorial row with `{"mergedInto":"CASE-0175"}` using the primary ID. This requires distinct Wikipedia pages, a shared quotation, source and date, and a consistent circular verdict. Never submit merges through the outbox. The site derives the combined timeline, status, redirects, feeds and counts from this relation. The dataset includes the same mapping. The original ledger and historical monograph remain available in the source archive.

## Discovery and reuse

- [Sources](https://atcg.callahan.here/sources/) groups published investigations by the outside publication. Add confirmed spelling variants to [the alias table](src/utils/sources.mjs). Counts reflect our selected cases and cannot measure overall publisher quality.
- [Changes](https://atcg.callahan.here/changes/) and [the changes feed](https://atcg.callahan.here/changes/rss.xml) use case publication dates, dated reviews including catalog-only records, and verified citation removals. Future checks preserve a removal across an uncertain reading. If the same evidence is subsequently present, the log links the comparison and dates the observation. The monitor makes no inference about who restored it or why. A new research fingerprint starts a new observation history.
- Use a case page to copy a citation, share a specific evidence step, print the investigation, or download a summary, BibTeX or RIS file. The build renders a social preview locally using the bundled fonts. The [sitemap](https://atcg.callahan.here/sitemap.xml) includes the investigations and publication profiles.
- [Research data](https://atcg.callahan.here/data/) offers the catalog and full ledgers in one versioned JSON file, a SHA-256 checksum and a source archive pinned to the deployed commit. The site serves the current edition. To recover a cited edition, run `node scripts/dataset.mjs` from its archived source tree. The script recreates the file and checksum in `scratch/`. The frequently changing observation snapshot is separate.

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

## Publication checks

After building, run `python scripts/check_rendered.py` to check the sitemap, feeds, internal links and fragments, sharing files, checksum, evidence records and navigation. For the interactive checks serve `dist/` on loopback with `python -m http.server 4337 --bind 127.0.0.1 --directory dist`, then run `npm run test:browser` with Chrome installed. Use `PREVIEW_URL` to select another local preview.

The [production check](.github/workflows/production.yml) compares the deployed edition with the inputs on main, tests key routes and the dataset digest, and alerts on a Wikipedia snapshot older than 48 hours. It runs on pushes and every six hours to cover bot imports. Run `npm run test:production` for an immediate check or set `CHECK_ORIGIN` to a local build. The scheduled job allows time for deployment and yields to a newer main commit.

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

- Use a root `entries.json` array or an object with an `entries` array. For each `monograph_slug` include matching `ledgers/<slug>.json` and `cases/<slug>.md`. The optional `editorial/<slug>.json`, `stories/<slug>.json` and `visuals/<slug>.json` described above may accompany them. The importer allocates permanent IDs, replaces the two Markdown ID placeholders and computes derived fields. Published schemas live in [schemas](schemas).
- Use HIGH, MEDIUM, LOW or NONE for echo strength. Preserve more precise wording in `lexical_echo_detail`. Unknown metadata in an excluded lead must be explicit. A prior source may be plain text or an object with a title and optional date, URL and note.
- Use ISO year, month or day for publication precision. The entire interval must fit the timeline. Calendar days are UTC dates and decimal years use 365.2425 days. Inexact endpoints suppress derived durations. Legacy Markdown lag fields are ignored.
- Run `python scripts/pack_citopack_outbox.py <bundle.citopack.zip>` to import locally. Each bundle is checked in isolation. Equivalent replays are safe. A conflicting slug, changed evidence under the same identity, orphan file or malformed record rejects the bundle. Submit corrections through a reviewed repository change.
- The poller starts each transaction from remote main. It verifies the published data directories against the fetched remote before archiving. Push conflicts leave the bundle queued for fresh ID allocation on retry. Validation failures go to the failed folder and fail the run after the other jobs finish.
- Version 2 fingerprints cover the complete research record in recursively sorted key order with separate case and pack domains. Derived timing, the digest itself, shard location and historical T3 are excluded. Only newly allocated records are initialized during import. For reviewed corrections use the explicit `initialize` function in [material.mjs](scripts/material.mjs) on the affected ledger and matching pack row. Inspect their diff and regenerate the catalog. Builds never regenerate or stamp data.
