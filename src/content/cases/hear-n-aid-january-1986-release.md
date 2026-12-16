---
title: "Hear 'n Aid: The 'January 1, 1986' Placeholder-Date Double Loop"
subtitle: "How a 2007 unsourced YYYY-01-01 date on Ronnie James Dio's charity LP migrated into Ultimate Classic Rock and overwrote the real May 1986 release date in 2026"
caseId: "CASE-0051"
citoId: "CITO-10090"
ledgerSlug: "hear-n-aid-january-1986-release"
wikipediaArticle: "Hear 'n Aid"
verdict: "CERTIFIED_CITOGENESIS"
lagYears: 7.48
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "An unsourced November 2007 edit on Hear 'n Aid invented a 'January 1, 1986' release date for the May 1986 charity album; Ultimate Classic Rock echoed 'January 1986' in May 2015, was cited back in July 2024, and caused a 2026 revert back to 'New Year's Day 1986'."
---

## Forensic Overview

Recorded on May 20–21, 1985 at A&M Records Studios in Hollywood under the direction of Ronnie James Dio, Vivian Campbell, and Jimmy Bain, the heavy-metal famine-relief project *Hear 'n Aid* experienced genuine multi-label clearance delays before reaching record stores in **spring 1986**: the *"Stars"* single debuted in **April 1986** (peaking at No. 26 on the UK Singles Chart that month), the US compilation LP (*Hear 'n Aid (An All-Star Album For Famine Relief)*, Mercury `826 044-1`) shipped in **May 1986** (UNT Music Library Special Collections, Richard Hogan Collection 00021, Box 2, Folder 134), and the UK LP (Vertigo `VERH 35`) followed in **June 1986**.

On November 27, 2007 (`T0`, [diff 174089612](https://en.wikipedia.org/w/index.php?diff=174089612&oldid=167838587)), an unsourced edit expanded `Hear 'n Aid` using a classic `YYYY-01-01` catalog placeholder date (`January 1, 1986`—New Year's Day, a federal holiday on which major US record distributors do not issue commercial LPs): *"[[Ronnie James Dio]] had intended for the song and album to be released shortly after its recording, but contractual issues with the different artists' record labels delayed the release until January 1, 1986, somewhat diminishing the impact of its release."*

That sentence remained unsourced on Wikipedia for 7.48 years through `T1-1d` (`revid 662596929`, May 16, 2015). Four days later, on May 20, 2015 (`T1`), [Ultimate Classic Rock](https://ultimateclassicrock.com/hear-n-aid-stars/) published a 30th-anniversary retrospective repeating both Wikipedia's bogus January 1986 month and its impact clause: *"The Hear 'n Aid compilation LP finally arrived in stores in January 1986... And while some of those involved feared that the legal delays had diminished Hear 'n Aid's impact..."* Tellingly, the immediately following paragraph of the Ultimate Classic Rock article betrays the chronological graft by stating *"By then, 'Stars' had also been made available as a single... peaking at No. 26 in the U.K."*—an event that did not happen until **April 1986**.

## Second-Order Re-Corruption Loop (2024 -> 2026)

On July 28, 2024 (`T2`, [diff 1237172519](https://en.wikipedia.org/w/index.php?diff=1237172519&oldid=1237029429)), an editor attached Ultimate Classic Rock to the delay sentence (whose date had previously been corrected in prose to `26 May 1986`). Because the newly attached footnote actually read `January 1986`, a subsequent editor auditing source fidelity on October 6, 2026 (`revid 1378886442`) reverted the corrected May 1986 date in both the infobox (`January 1, 1986`) and body prose (`delayed the release until New Year's Day 1986`) to match the circularly poisoned citation—leaving the false New Year's Day release date active at `2026-12-16` HEAD (`revid 1383818119`).

## Chronological Audit Trail

1. **Pre-T0 Baseline (`revid 6262628` -> `revid 167838587`, 2004-09-30 to 2007-10-29)**: Across all 100 revisions prior to `T0`, the article contains zero mention of `January 1, 1986`, `January 1986`, `contractual issues`, or `diminishing the impact`.
2. **T0 Origin (`revid 174089612`, 2007-11-27T07:13:28Z)**: Introduces the unsourced `January 1, 1986` delay and `diminishing the impact` sentence ([diff](https://en.wikipedia.org/w/index.php?diff=174089612&oldid=167838587)).
3. **T1-1d Snapshot (`revid 662596929`, 2015-05-16T14:43:43Z)**: Preserves the unsourced sentence verbatim four days before the 30th-anniversary retrospective.
4. **T1 External Echo (2015-05-20)**: [Ultimate Classic Rock](https://ultimateclassicrock.com/hear-n-aid-stars/) echoes `arrived in stores in January 1986` and `legal delays had diminished Hear 'n Aid's impact`.
5. **T2 Launder Attachment (`revid 1237172519`, 2024-07-28T13:40:35Z)**: Attaches Ultimate Classic Rock inline ([diff](https://en.wikipedia.org/w/index.php?diff=1237172519&oldid=1237029429)), triggering the October 2026 (`revid 1378886442`) revert back to `New Year's Day 1986`.

## Side-by-Side Lexical & Structural Comparison

| Feature | 1986 Historical Record | Wikipedia T0 / T1-1d (`revid 662596929`) | Ultimate Classic Rock T1 (2015-05-20) |
| :--- | :--- | :--- | :--- |
| **Release Date** | Single: April 1986; US LP: May 1986; UK LP: June 1986 | `delayed the release until January 1, 1986` | `compilation LP finally arrived in stores in January 1986` |
| **Causal Framing** | Multi-label artist clearances | `contractual issues with the different artists' record labels delayed the release` | `obtaining legal clearance for so many artists signed to so many different record labels... delay the music's release` |
| **Impact Clause** | Absent in 1986 press kits | `somewhat diminishing the impact of its release` | `feared that the legal delays had diminished Hear 'n Aid's impact` |

## Blind Red-Team Prior-Art Audit

Searches across *Billboard* (May–July 1986), *Kerrang!* (April–June 1986), *British Hit Singles & Albums* (19th ed., 2006, p. 248), and PolyGram/Mercury publicity files in the University of North Texas Music Library Richard Hogan Collection (Collection 00021, Box 2, Folder 134) (`Biography: Hear 'N Aid, 1986 May`) confirm that no *Hear 'n Aid* record was released in January 1986; `1986-01-01` is an unmistakable database default for a year-only `1986` release metadata field.

## Wikipedia Talk-Page Remediation Slip

```wikitext
== Circular "January 1, 1986 / New Year's Day 1986" release date via Ultimate Classic Rock ==
Both the infobox (<code>January 1, 1986</code>) and the Background section ("delayed the release until New Year's Day 1986") currently rely on Eduardo Rivadavia's 20 May 2015 ''Ultimate Classic Rock'' retrospective. Revision bisection reveals a double-loop citogenesis error:
* Neither the "Stars" single nor the ''Hear 'n Aid'' LP was released in January 1986: the "Stars" single entered the UK Singles Chart in April 1986 (peaking at No. 26), while Mercury/PolyGram issued the US LP (Mercury 826 044-1) in May 1986 and Vertigo (VERH 35) issued the UK LP in June 1986.
* On 27 November 2007 ([[Special:Diff/174089612]]), an unsourced edit inserted a <code>YYYY-01-01</code> placeholder date: "delayed the release until January 1, 1986, somewhat diminishing the impact of its release."
* Four days after [[Special:Permalink/662596929]] (16 May 2015), ''Ultimate Classic Rock'' (20 May 2015) repeated "finally arrived in stores in January 1986" and "diminished Hear 'n Aid's impact" (contradicting its own next paragraph stating "By then, 'Stars' had also been made available... peaking at No. 26 in the U.K.", which happened in April 1986).
* After ''Ultimate Classic Rock'' was cited in [[Special:Diff/1237172519]] (28 July 2024), [[Special:Diff/1378886442]] (6 October 2026) overwrote the corrected May 1986 release date back to "New Year's Day 1986" to match UCR.

Recommend restoring the verified April 1986 single / May 1986 LP release dates using contemporary chart and label records (e.g., ''British Hit Singles & Albums'', 19th ed., p. 248; Mercury Records May 1986 publicity dossier, UNT Music Library Special Collections).
```
