---
title: "Road Rules: Mary-Ellis Bunim's Death & the Three-Year Hiatus"
subtitle: "How an unsourced 2007 Wikipedia lead synthesis migrated through a LiquiSearch mirror into Looper and returned as a live footnote"
caseId: "CASE-0058"
citoId: "CITO-10104"
ledgerSlug: "road-rules-bunim-three-year-hiatus"
wikipediaArticle: "Road Rules"
verdict: "CERTIFIED_CITOGENESIS"
lagYears: 9.37
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "Unsourced 2007 Wikipedia synthesis fusing co-creator Mary-Ellis Bunim's January 2004 death with Road Rules' three-year hiatus was echoed by Looper in 2016 (which linked directly to a LiquiSearch Wikipedia mirror) and cited back onto Wikipedia in 2019."
---

## Forensic Overview

On **January 27, 2007** (`T0`, revision `103693678`), an edit to the lead of English Wikipedia's *Road Rules* article fused two separate facts from the parent revision (`103693285`) into a single unsourced causal sequence: *"After Bunim lost her battle with cancer in early 2004, the show went on hiatus for three years."* In reality, co-creator Mary-Ellis Bunim died of breast cancer on January 29, 2004, months **before** Season 13 (*Road Rules: X-Treme*) aired from June to September 2004, after which MTV shelved the show during renewal negotiations.

## Timeline Reconstruction

- **T0 (Origin — 2007-01-27)**: Revision [103693678](https://en.wikipedia.org/w/index.php?title=Road_Rules&diff=103693678&oldid=103693285) introduced the unsourced sentence fusing Bunim's early-2004 death with a three-year hiatus.
- **T1-1d (Pre-Echo Snapshot — 2016-04-27)**: Revision `717333517` preserved the sentence completely unsourced (`"After Bunim died of cancer in early 2004, the show went into hiatus for three years."`) for **9.37 years** while the article carried a `{{Refimprove}}` banner and an adjacent `{{Citation needed}}` tag.
- **T1 (External Echo — 2016-06-10)**: Ryan McKee's [Looper retrospective](https://www.looper.com/15787/untold-truth-road-rules/) (*The Untold Truth Of Road Rules*) elevated Wikipedia's unsourced phrasing into a dedicated subheading—*"After one of the show creators passed away, the show went on a three-year hiatus"*—and escalated it into *"Road Rules' production team put the show on hiatus and resumed again in 2007."* Smoking-gun HTML provenance: in the immediately preceding section of the same article, Looper explicitly hyperlinked `"got the idea"` to the `liquisearch.com/road_rules` verbatim Wikipedia mirror.
- **T2 (Circular Attachment — 2019-07-26)**: Revision [908022877](https://en.wikipedia.org/w/index.php?title=Road_Rules&diff=908022877&oldid=903308936) attached Looper (`<ref name=untold/>`) directly onto the Bunim-hiatus sentence while clearing the adjacent `{{Citation needed|date=January 2009}}` sentence. The circular citation remains live in HEAD (`revid 1391700785`, December 15, 2026).

## Red-Team Audit & Remediation

An independent Blind Red-Team sweep of 2004–2007 obituaries and television trade coverage found zero pre-2007 sources attributing *Road Rules*' hiatus to Bunim's death. Recommended Talk-page remediation: remove the circular `Looper` citation under `WP:CIRCULAR`, separate Bunim's January 2004 death from the post-Season 13 hiatus, and cite contemporary 2004–2007 MTV or trade-press coverage.
