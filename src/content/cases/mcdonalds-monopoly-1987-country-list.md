---
title: "Monopoly (game): The Anachronistic 1987 McDonald's Country-List Launder"
subtitle: "How The Daily Meal misread Wikipedia's unsourced hybrid-sorted country list as a 1987 Cold War launch lineup and cleared a five-year [citation needed] tag"
caseId: "CASE-0053"
citoId: "CITO-10092"
ledgerSlug: "mcdonalds-monopoly-1987-country-list"
wikipediaArticle: "Monopoly (game)"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 1.12
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "Wikipedia's unsourced McDonald's Monopoly country list (in a diagnostic 'United States, Canada,' + A-to-U sequence tagged [citation needed] in April 2013) was copied by The Daily Meal in September 2014 as an impossible 1987 launch lineup and cited back in August 2018."
---

## Forensic Overview

Beginning in April 2008 (`revid 203123013`), editors on English Wikipedia's `Monopoly (game)` article incrementally appended countries where McDonald's had run localized *McDonald's Monopoly* promotions (for example, Romania added unsourced on June 16, 2009 at `revid 296773555`, and Singapore added unsourced on November 29, 2009 at `revid 328565425` with the edit summary *"It was introduced about two weeks ago"*). On April 7, 2013 (`revid 549184194`), the growing list was flagged with `{{citation needed|reason=need verifiable data on McDonald's Monopoly promotions in Germany, Spain, Austria, and elsewhere|date=April 2013}}`.

On July 28, 2013 (`T0`, [diff 566194887](https://en.wikipedia.org/w/index.php?diff=566194887&oldid=566040708)), an unsourced edit reorganized the list into an unmistakable **hybrid ordering**: placing `the United States, Canada,` out of alphabetical order at the front, followed by strict `A-to-U` alphabetical sorting for all remaining countries (with `the Netherlands` alphabetized under `N`). On the companion `McDonald's Monopoly` article (`revid 576503462` -> `revid 614127980`, June 23, 2014), that identical hybrid string was formatted with a trailing temporal modifier: *"The promotion has been offered in the United States, Canada, Australia, Austria, France, Germany, Hong Kong, the Netherlands, New Zealand, Poland, Portugal, Romania, Russia, Singapore, South Africa, Spain, Switzerland, Taiwan, and United Kingdom since 1987. Argentina and Brazil were included in 2013."*

On September 10, 2014 (`T1`), [The Daily Meal](https://www.thedailymeal.com/6-things-you-didnt-know-about-mcdonalds-monopoly/) copied all 19+2 countries in **exact non-alphabetical hybrid sequence**—and misread Wikipedia's dangling *"since 1987"* modifier as meaning all 19 territories participated in the inaugural 1987 rollout: *"The sweepstakes launched in 1987 with United States, Canada, Australia, Austria, France, Germany, Hong Kong, the Netherlands, New Zealand, Poland, Portugal, Romania, Russia, Singapore, South Africa, Spain, Switzerland, Taiwan, and the United Kingdom on board. Argentina and Brazil were added in 2013."* That misreading produced a glaring Cold War impossibility: McDonald's did not open its first restaurant in the Soviet Union/Russia until **January 1990**, Portugal until **1991**, Poland until **1992**, or Romania and South Africa until **1995**. Nearly four years later, on August 14, 2018 (`T2`, [diff 854902260](https://en.wikipedia.org/w/index.php?diff=854902260&oldid=854901290)), an editor deleted the five-year-old `{{citation needed|date=April 2013}}` tag on `Monopoly (game)` by citing *The Daily Meal*—which simultaneously sheltered `Ireland` (interpolated unsourced on August 22, 2016 at `revid 735737051` and absent from *The Daily Meal*).

## Chronological Audit Trail

1. **Accretion & Tagging (`revid 203123013` -> `revid 549184194`, 2008-04-03 to 2013-04-07)**: Unsourced country additions accumulate on `Monopoly (game)` and receive `{{citation needed|date=April 2013}}`.
2. **T0 Origin (`revid 566194887`, 2013-07-28T20:48:41Z)**: Establishes the `United States, Canada, [A-to-U]` hybrid sequence ([diff](https://en.wikipedia.org/w/index.php?diff=566194887&oldid=566040708)), synchronized onto `McDonald's Monopoly` (`revid 614127980`, 2014-06-23) with `since 1987. Argentina and Brazil were included in 2013.`
3. **T1-1d Snapshot (`revid 624040905`, 2014-09-03T17:44:04Z)**: Retains the 21-country hybrid sequence and explicit `{{citation needed|date=April 2013}}` banner seven days before `T1`.
4. **T1 External Echo (2014-09-10)**: [The Daily Meal](https://www.thedailymeal.com/6-things-you-didnt-know-about-mcdonalds-monopoly/) lifts the exact 19-country sequence + 2013 Argentina/Brazil addendum while mutating `offered in ... since 1987` into `launched in 1987 with ... on board`.
5. **T2 Launder Attachment (`revid 854902260`, 2018-08-14T15:45:52Z)**: Cites *The Daily Meal* to strip the `April 2013` `[citation needed]` tag ([diff](https://en.wikipedia.org/w/index.php?diff=854902260&oldid=854901290)); remains live at `2026-12-16` HEAD (`revid 1391830820`).

## Side-by-Side Lexical & Structural Comparison

| Segment | Wikipedia Pre-T1 (`Monopoly (game)` `624040905` / `McDonald's Monopoly` `614127980`) | The Daily Meal T1 (2014-09-10) |
| :--- | :--- | :--- |
| **Non-Alphabetical Lead Pair** | `offered in the United States, Canada,` | `launched in 1987 with United States, Canada,` |
| **A–U Sequence (17 items)** | `Australia, Austria, France, Germany, Hong Kong, the Netherlands, New Zealand, Poland, Portugal, Romania, Russia, Singapore, South Africa, Spain, Switzerland, Taiwan, and United Kingdom` | `Australia, Austria, France, Germany, Hong Kong, the Netherlands, New Zealand, Poland, Portugal, Romania, Russia, Singapore, South Africa, Spain, Switzerland, Taiwan, and the United Kingdom` |
| **Temporal Suffix** | `since 1987. Argentina and Brazil were included in 2013.` | `on board. Argentina and Brazil were added in 2013.` |

## Blind Red-Team Prior-Art Audit

While McDonald's ran real *Monopoly* sweepstakes in each listed country across various years between 1987 and 2013, the probability of an independent journalist assembling the exact 19-territory subset in non-alphabetical `United States, Canada,` + `A-to-U` (`the Netherlands` under `N`) order—and simultaneously asserting that Soviet Russia, Poland, and Romania participated in **1987**—is effectively zero.

## Wikipedia Talk-Page Remediation Slip

```wikitext
== Circular Daily Meal citation on McDonald's Monopoly country list ==
In the McDonald's Monopoly paragraph, the 22-country list is currently sourced to a 10 September 2014 listicle in ''The Daily Meal'' ("6 Things You Didn't Know About McDonald's Monopoly"). Revision history shows this cleared an April 2013 <code><nowiki>{{citation needed}}</nowiki></code> tag via circular reporting:
* Countries were added incrementally without sources between 2008 and 2014 on ''Monopoly (game)'' and ''McDonald's Monopoly'', sorted in a distinctive non-alphabetical hybrid sequence ("United States, Canada," first, followed by A–U order with "the Netherlands" under N) ending "since 1987. Argentina and Brazil were included in 2013" ([[Special:Diff/566194887]]; ''McDonald's Monopoly'' [[Special:Permalink/614127980]]).
* ''The Daily Meal'' (10 September 2014) copied that exact 19-country sequence verbatim while misreading "since 1987" as "launched in 1987 with [all 19 countries, including Russia, Poland, Romania, Portugal, and South Africa—none of which had McDonald's restaurants in 1987] on board. Argentina and Brazil were added in 2013."
* On 14 August 2018 ([[Special:Diff/854902260]]), ''The Daily Meal'' was cited here to delete <code><nowiki>{{citation needed|date=April 2013}}</nowiki></code> (also leaving "Ireland", added unsourced in [[Special:Diff/735737051]], unmentioned by the source).

Recommend removing ''The Daily Meal'' and summarizing verifiable international rollouts from primary business/press reporting rather than an unverified listicle mirror.
```
