---
title: "'Sources: Wikipedia, Various Articles, Pulled 2/28/13': How Wikipedia Ended Up Citing a Blog That Explicitly Credits Wikipedia"
subtitle: "Six years after Historic Mysteries pulled English Wikipedia's Andrew Carnegie Whitfield article on February 28, 2013, Wikipedia wired that very blog post back as an inline reference"
caseId: "CASE-0125"
citoId: "CITO-10280"
ledgerSlug: "andrew-carnegie-whitfield-plane-wreckage-historicmysteries"
wikipediaArticle: "Andrew Carnegie Whitfield"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 6.28
pubDate: "2026-12-22"
author: "Anticitogenesis Forensic Pipeline (Wave 19)"
summary: "Created on November 19, 2006 without a single inline footnote, English Wikipedia's biography of missing aviator Andrew Carnegie Whitfield stood largely unsourced in February 2013 when Historic Mysteries compiled 'Five Aerial Disappearances Shrouded in Mystery'—explicitly listing 'Wikipedia, various articles, pulled 2/28/13' and a 2011 Listverse derivative in its Sources block. On August 24, 2019, a Wikipedia editor attached that Historic Mysteries page directly onto the article's unsourced search-and-wreckage conclusion, where it remains live today."
---

## Forensic Overview

Most circular-reporting loops conceal their dependence on Wikipedia behind unattributed paraphrase. Occasionally, however, the external `T1` publisher openly prints `"Wikipedia"` in its bibliography—and still gets cited back onto English Wikipedia years later (`WP:CIRCULAR`). On `Andrew Carnegie Whitfield` (`pageid=8010084`), a March 1, 2013 *Historic Mysteries* roundup whose own footer declares **`Sources: “Top 10 People who have Vanished in Airplanes,” Listverse website, pulled 2/28/13; Wikipedia, various articles, pulled 2/28/13`** was attached as an inline reference on August 24, 2019 (**CASE-0125**) and remains live at `HEAD` ([oldid=1381828196](https://en.wikipedia.org/w/index.php?oldid=1381828196)).

## Unsourced Article Genesis (`T0` → `T1-1d`)

While Andrew Carnegie Whitfield's April 17, 1938 disappearance on a short flight from Roosevelt Field to Brentwood, Long Island was contemporaneously reported in *Time* (May 2, 1938) and *The New York Times*, the English Wikipedia article was launched on November 19, 2006 ([oldid=88743455](https://en.wikipedia.org/w/index.php?oldid=88743455)) with **zero inline `<ref>` citations** (linking only an external missing-persons page at the bottom). Its unsourced closing narrative included:

> *"A thorough search of the ocean surrounding Long Island was conducted; it turned up no signs of plane wreckage."*

By February 25, 2013—three days before *Historic Mysteries* pulled its sources ([oldid=540227699](https://en.wikipedia.org/w/index.php?oldid=540227699))—the sentence had been lightly copyedited but still carried zero inline references:

> *"Although a thorough search of the coastal areas surrounding [[Long Island]] was conducted, no plane wreckage was ever discovered."*

## Explicit Wikipedia Attribution in `T1` and Circular Re-Import (`T2`)

On March 1, 2013 (`datePublished: 2013-03-01T21:44:39+00:00`, confirmed by Wayback Machine capture `20130316143200` fifteen days later), Doug MacGowan published [Five Aerial Disappearances Shrouded in Mystery](https://www.historicmysteries.com/aerial-disappearances/) on *Historic Mysteries*. After summarizing Whitfield's 15-minute flight, Long Island hotel stay under an assumed name, abandoned belongings, and cryptic telephone call—mirroring Wikipedia's 2006 narrative structure and an intermediate March 14, 2011 *Listverse* compilation that had itself copied Wikipedia's Princeton/executive phrasing—MacGowan appended an explicit disclosure at the bottom of the article:

> *"Sources:*
> *“Top 10 People who have Vanished in Airplanes,” Listverse website, pulled 2/28/13*
> *Wikipedia, various articles, pulled 2/28/13"*

Six and a half years later, on August 24, 2019 ([diff=912284415](https://en.wikipedia.org/w/index.php?diff=912284415&oldid=912284224)), a Wikipedia editor attached [Historic Mysteries: Five Aerial Disappearances](https://www.historicmysteries.com/aerial-disappearances/) directly to `"no plane wreckage was ever discovered"`—additionally introducing a subtle partial-support defect, as the *Historic Mysteries* blurb omits the coastal plane-wreckage search detail from its Whitfield paragraphs while explicitly naming Wikipedia as its source.

## Blind Red-Team Audit & Live Status

Because [Historic Mysteries: Five Aerial Disappearances](https://www.historicmysteries.com/aerial-disappearances/) explicitly cites Wikipedia (pulled February 28, 2013) as its underlying source and remains active in live English Wikipedia `HEAD` ([oldid=1381828196](https://en.wikipedia.org/w/index.php?oldid=1381828196)), it violates `WP:CIRCULAR` on its face and should be replaced with contemporary April–May 1938 *New York Times* or *Time* search reports.
