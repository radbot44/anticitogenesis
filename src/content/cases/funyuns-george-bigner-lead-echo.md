---
title: "Funyuns: The 'Invented by Frito-Lay Employee' Slot-Swap Echo"
subtitle: "How an unsourced name swap in Wikipedia's lead paragraph was recast by The Daily Meal with the invention and launch clauses reversed and cited back to clear an {{Unreferenced}} banner"
caseId: "CASE-0054"
citoId: "CITO-10093"
ledgerSlug: "funyuns-george-bigner-lead-echo"
wikipediaArticle: "Funyuns"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 1.34
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "Seven days after George Wade Bigner's January 2015 family obituary, an unsourced edit swapped 'George Bigner' into Funyuns's pre-existing 'invented by Frito-Lay employee [X]' lead sentence; The Daily Meal echoed that lead in June 2016 and was cited back in November 2016."
---

## Forensic Overview

For nearly two years prior to February 2015, the unsourced lead sentence of English Wikipedia's `Funyuns` article (`revid 640893342`, `T0.parent`) read: *"'''Funyuns''' is the [[brand name]] of an [[onion]]-flavored [[maize|corn]] snack introduced in the [[United States]] in 1969 and invented by [[Frito-Lay]] employee Ray Trinidad of [[Arlington, Texas]]."*

On January 26, 2015, retired food scientist George Wade Bigner (1940–2015) died in Folsom, Louisiana; his family obituary in *The New Orleans Advocate* (January 28–30, 2015) noted that *"He worked at Frito Lay in both Irving and Houston, where he created Funyuns."* Seven days later, on February 4, 2015 (`T0`, [diff 645668991](https://en.wikipedia.org/w/index.php?diff=645668991&oldid=640893342)), an unsourced edit deleted `Ray Trinidad of Arlington, Texas` and dropped `George Bigner` (without his middle name `Wade` or any citation) directly into Wikipedia's pre-existing `invented by [[Frito-Lay]] employee [X]` syntactic slot.

Sixteen months later, on June 9, 2016 (`T1`), [The Daily Meal](https://www.thedailymeal.com/eat/what-exactly-are-funyuns-anyway/) published *"What Exactly Are Funyuns, Anyway?"*, illustrating the piece with Wikipedia's own lead photo and inverting Wikipedia's unsourced two-sentence lead clause-for-clause: *"Invented by Frito-Lay employee George Bigner and introduced to the public in 1969, Funyuns are basically just made of fried cornmeal... pushing cornmeal dough through a specially-shaped extruder."* Crucially, *The Daily Meal* reproduced every detail present on Wikipedia (`Frito-Lay employee George Bigner`, omission of `Wade`, `1969`, `cornmeal`, and `extruder`) while including **zero** biographical details from the 2015 obituary (`Wade`, LSU, Irving/Houston, H-E-B, Ro-Tel). Five months later, on November 13, 2016 (`T2`, [diff 749196481](https://en.wikipedia.org/w/index.php?diff=749196481&oldid=747980877)), an editor attached *The Daily Meal* to that sentence to remove the article's `{{Unreferenced}}` tag—and a later unsourced edit interpolated `Wade` (`George Wade Bigner`) underneath *The Daily Meal* footnote, even though *The Daily Meal* never mentions `Wade`.

## Chronological Audit Trail

1. **Pre-T0 Template (`revid 640893342`, 2015-01-04T04:11:02Z)**: Carries the unsourced syntactic frame `introduced in the [[United States]] in 1969 and invented by [[Frito-Lay]] employee Ray Trinidad of [[Arlington, Texas]].`
2. **T0 Origin (`revid 645668991`, 2015-02-04T22:49:53Z)**: Swaps `Ray Trinidad of [[Arlington, Texas]]` to `George Bigner` without a source ([diff](https://en.wikipedia.org/w/index.php?diff=645668991&oldid=640893342)).
3. **T1-1d Snapshot (`revid 719372359`, 2016-05-09T08:46:53Z)**: Totally unreferenced article preserving the two-sentence `1969` + `invented by [[Frito-Lay]] employee George Bigner` + `cornmeal` + `extrusion` lead.
4. **T1 External Echo (2016-06-09)**: [The Daily Meal](https://www.thedailymeal.com/eat/what-exactly-are-funyuns-anyway/) lifts the exact two-sentence Wikipedia lead structure.
5. **T2 Launder Attachment (`revid 749196481`, 2016-11-13T00:35:18Z)**: Cites *The Daily Meal* to downgrade `{{Unreferenced}}` to `{{Refimprove}}` ([diff](https://en.wikipedia.org/w/index.php?diff=749196481&oldid=747980877)); remains the sole inline citation on `George Wade Bigner` at `2026-12-16` HEAD (`revid 1384822933`).

## Side-by-Side Lexical & Structural Comparison

| Feature | Jan. 28, 2015 Obituary | Wikipedia T1-1d (`revid 719372359`) | The Daily Meal T1 (2016-06-09) |
| :--- | :--- | :--- | :--- |
| **Name Form** | `George Wade Bigner` | `George Bigner` (no `Wade`) | `George Bigner` (no `Wade`) |
| **Attribution Syntax** | `worked at Frito Lay... where he created Funyuns` | `introduced in the United States in 1969 and invented by Frito-Lay employee George Bigner` | `Invented by Frito-Lay employee George Bigner and introduced to the public in 1969` |
| **Process Clause** | Absent | `consist primarily of cornmeal, ring-shaped using an extrusion process` | `basically just made of fried cornmeal... pushing cornmeal dough through a specially-shaped extruder` |

## Blind Red-Team Prior-Art Audit

Blind Red-Team patent and archival sweeps across USPTO filings (1967–1975) and pre-2015 newspapers/books found zero pre-2015 published credits or patents for George W. Bigner on Funyuns (contemporary extruded onion-ring snack patents such as US3540890A and US3653916A were filed by General Mills researchers), while uncovering the January 28, 2015 *New Orleans Advocate* family obituary. We also tested and falsified a Trap C1 date illusion on `SnackHistory.com` (whose Google snippet displays `Jan 19, 2012`, whereas Wayback CDX proves first publication in December 2022 copying `George Wade Bigner` from post-2016 Wikipedia).

## Wikipedia Talk-Page Remediation Slip

```wikitext
== Circular Daily Meal citation on George Wade Bigner in lead ==
The lead sentence ("introduced in the United States in 1969, and invented by Frito-Lay employee George Wade Bigner") is currently cited solely to Dan Myers's 9 June 2016 ''The Daily Meal'' article ("What Exactly Are Funyuns, Anyway?"). Revision history shows a circular loop:
* Prior to February 2015 ([[Special:Permalink/640893342]]), the unsourced lead sentence had the identical template naming a different person ("introduced in the United States in 1969 and invented by Frito-Lay employee Ray Trinidad of Arlington, Texas").
* On 4 February 2015 ([[Special:Diff/645668991]], one week after George Wade Bigner's 28 January 2015 family obituary in ''The New Orleans Advocate''), an unsourced edit swapped the name slot to "George Bigner".
* On 9 June 2016, ''The Daily Meal'' copied Wikipedia's unsourced lead paragraph ("Invented by Frito-Lay employee George Bigner and introduced to the public in 1969, Funyuns are basically just made of fried cornmeal..."), omitting "Wade" and containing no independent primary sourcing.
* On 13 November 2016 ([[Special:Diff/749196481]]), ''The Daily Meal'' was cited here to remove <code><nowiki>{{Unreferenced}}</nowiki></code>, and a later edit inserted "Wade" even though ''The Daily Meal'' does not contain his middle name.

Recommend removing the circular ''The Daily Meal'' reference on the inventor attribution (or explicitly attributing the claim to Bigner's January 2015 ''New Orleans Advocate'' obituary if retained per WP:RS consensus).
```
