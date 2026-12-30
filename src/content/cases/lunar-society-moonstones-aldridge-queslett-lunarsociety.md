---
title: "The Lunar Society Moonstones and nineteen links back to Wikipedia"
subtitle: "Four hours after an editor proved the Society’s webpage echoed Wikipedia, another edit cited it"
caseId: "CASE-0189"
citoId: "CITO-10477"
ledgerSlug: "lunar-society-moonstones-aldridge-queslett-lunarsociety"
wikipediaArticle: "Lunar Society Moonstones"
verdict: "CIRCULAR_TEXTUAL_ECHO"
pubDate: "2026-12-30"
author: "Anticitogenesis Forensic Pipeline (Wave 33)"
summary: "In July 2016 the Lunar Society’s website reproduced Wikipedia’s uncited Moonstones article, retaining 19 embedded Wikipedia hyperlinks and the misspelling “Michael Scheurmann” (carved “M. Scheuermann” on the monument). Wikipedia cited that page back on May 2, 2023."
---

## Eight members, nine bullets and a missing *e*

When [the October 17, 2003 founding revision](https://en.wikipedia.org/w/index.php?oldid=1786344) created *Lunar Society Moonstones* without references, it walked readers clockwise around the Asda supermarket grounds in Great Barr, Birmingham: “Working from Aldridge Road round to Queslet Road, these depict eight members of the Lunar Society:” Immediately below that sentence sat nine bulleted members—Josiah Wedgwood, Erasmus Darwin, Samuel Galton, William Murdock, Matthew Boulton, James Watt, Joseph Priestley, James Keir and William Withering—followed by a credit naming designer Steve Field and stonemasons “Malcolm Sier and Michael Scheurmann.”

Three later uncited edits brought the sentence into its modern form: [the January 2007 spelling fix](https://en.wikipedia.org/w/index.php?diff=99769020&oldid=99768438) corrected “Queslet” to “Queslett,” [the June 2009 wording edit](https://en.wikipedia.org/w/index.php?diff=297167249&oldid=255217881) added “and attributes connected with their work,” and [the September 2013 count fix](https://en.wikipedia.org/w/index.php?diff=571391595&oldid=571390846) changed “eight members” to “nine members.” All of those details—together with the spelling “Michael Scheurmann”—remained uncited in [the April 9, 2016 snapshot](https://en.wikipedia.org/w/index.php?oldid=714327679).

## What the Lunar Society’s HTML preserved

In [the archived Lunar Society webpage](https://web.archive.org/web/20230502040122/https://lunarsociety.org.uk/the-moonstones/) (`lunarsociety.org.uk/the-moonstones/`, now returning HTTP 404 live; earliest Wayback capture [August 15, 2017](https://web.archive.org/web/20170815183409/http://www.lunarsociety.org.uk:80/the-moonstones/)), embedded Schema.org JSON-LD metadata records a `datePublished` timestamp of `2016-07-14T17:32:43+00:00`.

The page reproduces Wikipedia’s April 2016 prose, all nine bulleted descriptions and the spelling “Michael Scheurmann” without mentioning Wikipedia in visible text. In the underlying HTML markup, however, nineteen inline anchor tags still point directly to `https://en.wikipedia.org/wiki/...` targets—from `Josiah_Wedgwood`, `Jasperware` and `Samuel_Galton,_Jr.` through `Traction_engine#Road_locomotive`, `Full_moon` and `Steve_Field_%28sculptor%29`—matching the exact wikilinks of the April 2016 Wikipedia revision.

## Four hours apart on May 2, 2023

On May 2, 2023, the uncited article entered a deletion discussion and drew a flurry of maintenance tags. At 04:07:04 UTC, [the close-paraphrasing warning](https://en.wikipedia.org/w/index.php?diff=1152760312&oldid=1152756978) flagged the article against `lunarsociety.org.uk/the-moonstones/`. At 08:00:26 UTC, [the chronology revert](https://en.wikipedia.org/w/index.php?diff=1152779462&oldid=1152760312) removed that warning after checking that the Wikipedia article predated the external page.

Four hours and fourteen minutes later, at 12:14:39 UTC, [the May 2 return citation](https://en.wikipedia.org/w/index.php?diff=1152804285&oldid=1152803390) attached `lunarsociety.org.uk/the-moonstones/` directly to “They depict nine members of the Society and attributes connected with their work, in order from Aldridge Road round to Queslett Road:” On May 10, [the May 10 citation expansion](https://en.wikipedia.org/w/index.php?diff=1154198974&oldid=1152822873) formatted the Lunar Society reference while adding citations to the *Birmingham Evening Mail* (April 2, 1999, p. 31) and George T. Noszlopy and Fiona Waterhouse’s *Public Sculpture of Staffordshire and the Black Country* (2005, p. 294)—and corrected “Scheurmann” to “Scheuermann.” The next day, [the May 11 circular-reference tag](https://en.wikipedia.org/w/index.php?diff=1154310961&oldid=1154305755) flagged the Lunar Society footnote, which remains live in [the audited revision](https://en.wikipedia.org/w/index.php?oldid=1308057242).

## What the sandstone itself says

While the 1999 *Birmingham Evening Mail* clipping and the 2005 Liverpool University Press volume were verified only through bibliographic records rather than full page scans, the monument’s own inscription can be read firsthand. In [Andy Mabbett’s photograph of the Watt stone’s rear panel](https://commons.wikimedia.org/wiki/File:Lunar_Society_Moonstones_13.JPG), the carved sandstone capitals read `DESIGNED BY S. FIELD`, `CARVED BY M. SCHEUERMANN AND M. SIER`, and `UNVEILED 31ST MARCH 1999`—confirming both the monument’s pre-Wikipedia origin and the extra *E* omitted on Wikipedia in 2003 and echoed on the Society’s webpage nearly thirteen years later.
