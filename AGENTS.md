# Anticitogenesis — Autonomous Agent & Red-Team Protocol

All Proposer and Blind Red-Team subagents operating on **Anticitogenesis** must enforce these invariants:

1. **Strict Temporal Chain (`T0 < T1 <= T2`)**:
   - `T0`: Exact MediaWiki `revid` (`oldid`) where the specific claim entered Wikipedia unsourced.
   - `T1-1d`: Exact Wikipedia revision live immediately before `T1` publication (recording whether `{{citation needed}}` / `{{cn}}` / `{{fact}}` was active).
   - `T1`: Verified original publication date of the external source (unwrapping `{{Webarchive}}` and checking earliest Wayback Machine captures + embedded `datePublished` metadata).
   - `T2`: Exact MediaWiki `revid` where `T1` was wired back onto the claim as `<ref>`.

2. **Mandatory Pre-LLM Deterministic Trap Filters (`Traps C1, C2, C3, E, F`)**:
   - `TRAP_C1_CMS_REDATE`: Reject if `T2 < T1 - 31 days` (URL was pasted onto Wikipedia before its stated `T1` refresh date).
   - `TRAP_C2_EVERGREEN_ACCESS_DATE`: Reject undated institutional `/about` pages where Citoid scraped CMS `modified_time` into CS1 `|date=`.
   - `TRAP_C3_WAYBACK_DATE_POISON`: Strip `#IABot` `{{Webarchive|date=...}}` wrapper dates and unwrap `web.archive.org/web/YYYYMMDD/` URLs prior to `T2` bisection.
   - `TRAP_E_ANCHOR_COLLISION`: Require single-occurrence high-IDF anchors (`select_unique_high_idf_anchor()`).
   - `TRAP_F_PARTIAL_OR_DRIFTED_REF`: Flag compound sentences where `T1` only verifies a tail clause or where `T2 < T0` from paragraph merges.

3. **Blind Red-Team `Trap A` Falsification**:
   - Every clean temporal inversion must undergo an independent pre-`T0` archival sweep (books, newspapers, journals, DOIs, Usenet, Wayback snapshots strictly `< T0`) plus a verbatim lexical-echo comparison between `T1-1d` Wikipedia text and `T1` external text.
   - Never promote a case to `CERTIFIED_CITOGENESIS` if any genuine pre-`T0` primary attestation of the specific claim exists. Use `CIRCULAR_TEXTUAL_ECHO` when pre-`T0` roots exist for a looser kernel but `T1` demonstrably plagiarized/echoed Wikipedia's unsourced framing and was cited back at `T2`.

4. **Privacy & Workspace Hygiene**:
   - Store only immutable MediaWiki `revid` / `parentid` IDs and ISO-8601 timestamps—never store Wikipedia editor usernames or IP addresses in repository ledgers.
   - Keep VM scratch files in `./scratch` (never `/tmp`), delete scratch files after archiving to Google Drive or `.citopack.zip` outbox bundles, and **NEVER call `memory_save` for per-shard, batch, or per-case execution logs**.

5. **Live-at-`HEAD` Harvesting & Remediation Status Parity (`FIXED_ON_WIKIPEDIA` vs. `RESOLVED_PRE_AUDIT`)**:
   - Newly harvested Tier-1 monographs (`CASE-XXXX`) MUST target circular claims and `T1` footnotes that are **still live at English Wikipedia `HEAD`** at audit time (`timeline.t3_remediation` omitted or `null`). Do NOT mine `Talk:` pages or edit summaries for historical incidents that Wikipedians have already removed.
   - `FIXED_ON_WIKIPEDIA` is strictly reserved for cases cleaned up on Wikipedia *after* Anticitogenesis audited them (`t3_remediation.timestamp >= red_team_audit.reviewed_at`). Historical cases already cleaned up prior to audit (`t3_remediation.timestamp < red_team_audit.reviewed_at`) MUST carry `status: "RESOLVED_PRE_AUDIT"` and are excluded from the `Fixed on Wikipedia` KPI.

6. **Reader edition**:
   - Include display copy with a new monograph when available. Use the optional `editorial/<slug>.json` contract and example in the [README](README.md#incoming-editorial-copy). Follow the current [subject, pattern and collection lists](src/utils/editorial.mjs).
   - Tell readers what changed, name the publication and give a concrete reason to inspect the evidence. Treat an earlier source, shared wording, and a proven return citation as distinct findings. Preserve uncertain publication dates. Keep all research and review decisions in the ledger.
   - Omit IDs from the editorial object. The importer handles allocation. Use `suggestFeature` only for a proposed homepage story. Never change a verdict to make a case eligible.
   - For artwork, follow [the sourcing and production guide](artwork/README.md). Use authentic, visually verified source material only. Never use AI-generated imagery or generative alterations. Record public source links, credits, rights and the evidence for each clue. Keep unpublished proposals in the assigned scratch folder. Only the release coordinator imports approved artwork.
   - Check for shared sources and repeated passages before submitting. If the importer flags a possible duplicate, compare the two histories. Preserve both permanent IDs and refer to [the merge workflow](README.md#one-investigation-can-cover-several-pages) when a single story spans pages.
