---
title: "Double-Laundered in Ninety Seconds: How Two Pop-History Blogs Echoed Wikipedia's 2010 'Ella Harper' Lead Into Back-to-Back Citations"
subtitle: "Coined unsourced when Ella Harper's Wikipedia article was created in April 2010, her 'rare orthopedic condition that caused her knees to bend backwards' sentence was echoed by Historic Mysteries and All That's Interesting—and double-cited in July 2026"
caseId: "CASE-0134"
citoId: "CITO-10311"
ledgerSlug: "ella-harper-orthopedic-condition-knees-bend-backwards-allthatsinteresting"
wikipediaArticle: "Ella Harper"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 12.5
pubDate: "2026-12-24"
author: "Anticitogenesis Forensic Pipeline (Wave 21)"
summary: "When Ella Harper's Wikipedia biography was created in April 2010, its opening sentences described her unsourced as having been 'born with an orthopedic condition that caused her knees to bend backwards, called congenital genu recurvatum' and noted 'her preference to walk on all fours.' Over a decade later, both Historic Mysteries (2021) and All That's Interesting (2022—under an erroneous '1932: Ella Harper Dies' subheading, eleven years off her actual 1921 death) copied that phrasing, and on July 7, 2026 an editor wired both blogs onto Wikipedia's 2010 sentence ninety seconds apart."
---

## Forensic Overview

Double citation laundering occurs when two separate content farms scrape the same long-standing unsourced Wikipedia lead sentence in consecutive years and a later Wikipedia editor attaches *both* scraped articles side-by-side (`<ref name="A"/><ref name="B"/>`), creating the illusion of independent multi-source corroboration (`WP:CIRCULAR`).

When English Wikipedia's biography of nineteenth-century sideshow performer `Ella Harper` (`pageid=27092703`, known professionally in 1886 as *"The Camel Girl"*) was created on April 24, 2010 (`T0`), its author drafted an unsourced medical gloss explaining that she `"was born with an orthopedic condition that caused her knees to bend backwards, called congenital genu recurvatum"` alongside `"her preference to walk on all fours."` That exact wording sat unsourced in the article's lead for sixteen years—long enough to be paraphrased by *Historic Mysteries* in September 2021 and lifted almost word-for-word by *All That's Interesting* on October 24, 2022 (`T1`). On July 7, 2026 (`T2`), an editor attached *All That's Interesting* and *Historic Mysteries* onto Wikipedia's 2010 sentence ninety seconds apart (**CASE-0134**), where both circular footnotes remain live at `HEAD` ([oldid=1381188809](https://en.wikipedia.org/w/index.php?oldid=1381188809)).

## Sixteen Years Unsourced From Article Creation (`2010`–`2026`)

MediaWiki revision inspection traces the continuous unsourced phrasing from `revid=358079821` through July 2026:

1. **April 24, 2010 (`T0`, article creation)** ([oldid=358079821](https://en.wikipedia.org/w/index.php?oldid=358079821), edit summary: `Created new article on Ella Harper "Camel Girl"`): While citing a 2006 *Human Marvels* post for her birth year and quoting her 1886 pitch card, the creator wrote the medical definition without an inline source:
   > *"She was born with an orthopedic condition that caused her knees to bend backwards, called congenital genu recurvatum. This deformity is very rare and relatively unknown. Her preference to walk on all fours resulted in her nickname "Camel Girl"."*
2. **March 22, 2022 (`T1-1d`)** ([oldid=1078599377](https://en.wikipedia.org/w/index.php?oldid=1078599377), active immediately prior to October 24, 2022):
   > *"...was born with an extremely rare [[Musculoskeletal disorder|orthopedic condition]] that caused her knees to bend backwards, called ''congenital [[genu recurvatum]]''. Her preference to walk on all fours resulted in her nickname "Camel Girl"."*

## Dual Blog Echoes (`2021`–`2022`) and Back-to-Back Attachment (`2026`)

First, on September 21, 2021, Bipin Dimri published [Who Was The Camel Girl? Ella Harper, The Tragic Teen Sensation](https://web.archive.org/web/20261204032300/https://www.historicmysteries.com/history/camel-girl/21649/) on *Historic Mysteries* (`"Ella Harper was born with a rare medical condition known as congenital genu recurvatum, that made her knees bend backward..."`). Next, on October 24, 2022 (`datePublished: 2022-10-24T10:17:48-04:00`), *All That's Interesting* published its [December 19 Today in History](https://allthatsinteresting.com/today-in-history/december-19) capsule—misdating her December 19, 1921 death under the heading **`1932: Ella Harper Dies`** while lifting Wikipedia's lead sentence almost word-for-word:

> *"Born in 1870 with a rare orthopedic condition called genu recurvatum that caused her knees to bend backward, Harper had risen to fame as a circus attraction due to her preference for walking on all fours."*

On July 7, 2026, two edits spaced ninety seconds apart—[diff=1362925279](https://en.wikipedia.org/w/index.php?diff=1362925279&oldid=1356037574) (`00:57:18Z`, adding `<ref name="ATI">`) and [diff=1362925497](https://en.wikipedia.org/w/index.php?diff=1362925497&oldid=1362925279) (`00:58:48Z`, adding `<ref name="HistoricMysteries">`)—wired both derivative pages onto the end of `called ''congenital [[genu recurvatum]]''.`

## Blind Red-Team Audit & Live Status

Pre-`2010` searches across medical literature and sideshow histories returned zero pre-`T0` occurrences of `"Ella Harper"` paired with `"orthopedic condition that caused her knees to bend backwards"` or `"congenital genu recurvatum"` (confirming the clinical label was retroactively applied in early internet/Wikipedia synthesis of her 1886 photographs, and demonstrating why *All That's Interesting*—which misstates her death year by eleven years—is not an authoritative medical or genealogical source). Both `<ref name="ATI">` and `<ref name="HistoricMysteries">` remain live at `HEAD` ([oldid=1381188809](https://en.wikipedia.org/w/index.php?oldid=1381188809)) and should be replaced with peer-reviewed orthopedic descriptions of *congenital genu recurvatum* and primary archival records of Harper's career.
