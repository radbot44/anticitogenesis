---
title: "Ogre Battle: The Hand-Summed '2 Million Copies' Sales Milestone"
subtitle: "How a Wikipedia editor's WP:SYNTH arithmetic tally crossed into TheGamer and returned 28 days later as its own source"
caseId: "CASE-0059"
citoId: "CITO-10105"
ledgerSlug: "ogre-battle-two-million-copies-synth"
wikipediaArticle: "Ogre Battle"
verdict: "CERTIFIED_CITOGENESIS"
lagYears: 2.65
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "Wikipedia's 2019 WP:SYNTH arithmetic sum ('over 2 million copies worldwide', totaled from 10 disparate forum rows) was copied by TheGamer in October 2021 alongside Wikipedia's Japan-vs-US table split and pasted back onto Wikipedia 28 days later."
---

## Forensic Overview

In **March 2019** (`T0`, revision `885882939`), an edit to English Wikipedia's *Ogre Battle* article bumped an unsourced hand-summed franchise sales figure from *"over 1.9 million copies"* (parent `885412714`, manually totaling `1,944,419` across 9 rows) to *"The series has sold over 2 million copies worldwide"* by revising several figures and adding a tenth row to reach `2,081,160`. No publisher announcement from Quest or Square Enix had ever announced a 2 million franchise milestone.

## Timeline Reconstruction

- **T0 (Origin — 2019-03-02)**: Revision [885882939](https://en.wikipedia.org/w/index.php?title=Ogre_Battle&diff=885882939&oldid=885412714) coined the unsourced `WP:SYNTH` headline *"The series has sold over 2 million copies worldwide"* based purely on an inline `{{efn}}` arithmetic sum of forum-sourced regional numbers.
- **T1-1d (Pre-Echo Snapshot — 2021-10-19)**: Revision `1050796610` displayed the uncited *"over 2 million copies worldwide"* sentence directly above a Japan/USA/Total wikitable showing predominantly Japanese sales and a smaller US share.
- **T1 (External Echo — 2021-10-26)**: Lu-Hai Liang's [TheGamer report](https://www.thegamer.com/eidos-montreal-final-fantasy-tactics-geforce-now-remaster-leak/) lifted Wikipedia's bespoke figure—*"has sold over two million copies worlwide"* [sic]—and even paraphrased the column distribution of Wikipedia's sales table: *"(although the bulk of those are in Japan, with a smaller number of copies sold in the United States)."*
- **T2 (Circular Attachment — 2021-11-23)**: Just **28 days** later, revision [1056646577](https://en.wikipedia.org/w/index.php?title=Ogre_Battle&diff=1056646577&oldid=1055038742) pasted TheGamer's bare URL directly after `"worldwide,"`, laundering Wikipedia's own synthesized calculation into an apparent third-party citation. It remains live in HEAD (`revid 1385918767`, November 15, 2026).

## Red-Team Audit & Remediation

An independent Blind Red-Team sweep across Square Enix press releases, Famitsu, IGN, and GameSpot prior to March 2019 found zero independent attestations of a 2 million franchise sales total. Recommended Talk-page remediation: remove the circular `TheGamer` reference under `WP:CIRCULAR` and remove or re-verify the synthesized aggregate under `WP:SYNTH`.
