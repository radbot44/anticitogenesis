---
title: "Mel Brooks and the 'Melvin James Kaminsky' Middle-Name Loop"
subtitle: "How an unsourced 2012 infobox edit invented a middle name for Mel Brooks, laundered via The Independent and still live in 2026"
caseId: "CASE-0080"
citoId: "CITO-10159"
ledgerSlug: "mel-brooks-melvin-james-kaminsky-middle-name"
wikipediaArticle: "Mel Brooks"
verdict: "CERTIFIED_CITOGENESIS"
lagYears: 3.19
pubDate: "2026-12-19"
author: "Anticitogenesis Forensic Pipeline (Wave 12)"
summary: "An unsourced September 2012 edit inserting 'James' into Mel Brooks's birth name ('Melvin James Kaminsky') was echoed by The Independent in December 2015 and cited back in September 2022 to restore the middle name, remaining live in December 2026."
---

## Forensic Overview

For the first decade of English Wikipedia's **Mel Brooks** biography (`2002`–`2012`), the comedian and filmmaker's birth name was accurately recorded as **Melvin Kaminsky**. On September 24, 2012 (`revid=514240193`), an anonymous edit inserted the middle name **James** into the infobox (`| birth_name = Melvin James Kaminsky`) without any source—immediately after a prior attempt had been reverted two days earlier (`revid=513962739`) with the edit summary *"needs a source"*.

Three years later, on December 4, 2015, *The Independent* published a feature profile by Gill Pringle stating: *"He was born Melvin James Kaminsky into a Jewish family in Brooklyn in 1928"* (simultaneously misstating Brooks's 1926 birth year). When a Wikipedia cleanup finally stripped the unsupported middle name in September 2022 (`revid=1112988071`), another edit (`revid=1112996378`, less than two hours later) restored `Melvin James Kaminsky` and attached *The Independent* as inline proof. As of December 2026 (`revid=1391673823`), the circularly sourced middle name remains live in the article's lead, infobox, and Early life prose.

## Chronology (T0 -> T1 -> T2)

- **T0 (2012-09-24, `revid=514240193`)**: Unsourced insertion of `| birth_name = Melvin James Kaminsky` (absent in parent `revid=513962739` and across all 2002–2012 revisions).
- **T1-1d (2015-12-03, `revid=693583391`)**: `Melvin James Kaminsky` remains live in the infobox without any citation verifying the middle name `James`.
- **T1 (2015-12-04)**: Gill Pringle's profile in [*The Independent*](https://www.the-independent.com/arts-entertainment/theatre-dance/mel-brooks-the-comic-genius-and-risktaking-director-on-how-retirement-is-not-an-option-and-faking-happiness-woody-allen-a6759956.html) echoes `"He was born Melvin James Kaminsky"`.
- **T2 (2022-09-29, `revid=1112996378`)**: Re-inserts `James` into `| birth_name = Melvin James Kaminsky` and attaches *The Independent* (`a6759956`) directly as an inline `<ref>`.

## Blind Red-Team Verification

- **Pre-T0 Archival Sweep**: Yearly MediaWiki snapshots (`2002`–`2012`) and pre-2012 print reference works (including the *Dictionary of International Biography* cited adjacent to the claim) record only **Melvin Kaminsky**. An archival thread in `Talk:Mel Brooks/Archive 2` independently traced `"James"` to the September 24, 2012 unsourced diff (`514240193`), though the article body was never cleaned up after the 2022 re-citation.
- **Trap Clearance**: Passes `Trap C1` (`2015-12-04` JSON-LD `datePublished` precedes `2022-09-29` `T2` by 6.8 years; Note that an undated Freedom From Religion Foundation bio carrying a `"June 28, 1980"` series label is a continuously edited web page echoing post-2012 Wikipedia text), `Trap E`, and `Trap F`.
