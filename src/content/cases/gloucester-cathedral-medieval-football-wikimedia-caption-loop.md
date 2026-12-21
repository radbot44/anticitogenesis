---
title: "Gloucester Cathedral's 'Medieval Football' Misericord: Wikipedia Citing a Listicle Caption Credited to Wikimedia Commons"
subtitle: "History Collection's only mention of Gloucester Cathedral is an image caption ending in 'Wikimedia Commons'—and Wikipedia's footnote quotes that exact caption while trimming off the last two words"
caseId: "CASE-0111"
citoId: "CITO-10221"
ledgerSlug: "gloucester-cathedral-medieval-football-wikimedia-caption-loop"
wikipediaArticle: "Gloucester Cathedral"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 12.75
pubDate: "2026-12-20"
author: "Anticitogenesis Forensic Pipeline (Wave 15)"
summary: "On February 14, 2007, an unsourced claim entered English Wikipedia's Gloucester Cathedral article describing a 14th-century choir-stall misericord of two youths playing a ball game as 'one of the earliest images of football' (re-linked in February 2019 to 'medieval football'). Nine months later, on November 14, 2019, History Collection illustrated a listicle slide with a Wikimedia Commons photograph captioned 'A game of medieval football was depicted on a misericord at Gloucester Cathedral, England, c.1350. Wikimedia Commons.' On July 8, 2021, an editor cited History Collection back onto Gloucester Cathedral—quoting the caption verbatim minus 'Wikimedia Commons.'"
---

## Forensic Overview

Sister-project caption laundering is a subtle cousin of standard text citogenesis: an external listicle pulls a Wikimedia Commons image and caption derived from Wikipedia, and a Wikipedia editor later cites that listicle's caption as independent scholarly verification. **CASE-0111 (`Gloucester Cathedral`)** is an open-and-shut live specimen.

On February 14, 2007 (`revid=108044725`), an unsourced sentence was appended to `Gloucester Cathedral` noting `"a carved image of people playing a ball game, believed by some to be one of the earliest images of [[football]]."` Twelve years later, on February 5, 2019 (`revid=881892966`), the wikilink was updated to `[[medieval football]]`. On November 14, 2019, **History Collection** published `"40 Unusual Laws in History"` (page 18, covering Edward II's 1314 London football ban). The body text of page 18 never mentions Gloucester Cathedral once; its **only** reference to Gloucester Cathedral is an embedded `<figcaption>` that explicitly credits Wikimedia:

> `A game of medieval football was depicted on a misericord at Gloucester Cathedral, England, c.1350. Wikimedia Commons`

Even the underlying WordPress asset filename on `cdn.historycollection.com` ends in `...-wikimedia-commons.jpg`. Yet on July 8, 2021 (`revid=1032605316`), an editor inserted a `{{Cite web}}` footnote to `historycollection.com/40-unusual-laws-in-history/18/` on `Gloucester Cathedral`, pasting the caption into `|quote=` while truncating the final two words (`"Wikimedia Commons"`). Both the claim and the circular caption citation remain live at `HEAD` (`oldid=1391415824`).

## Revision Bisection & Chronology (`T0 < T1 <= T2`)

- **`T0` — Unsourced Claim Birth (`2007-02-14T10:19:53Z`)**: Added without citations in [diff=108044725](https://en.wikipedia.org/w/index.php?diff=108044725&oldid=107799363):
  > `There is also a carved image of people playing a ball game, believed by some to be one of the earliest images of [[football]].`
- **`T1 - 1d` — Pre-Publication Snapshot (`2019-02-05T14:01:05Z`)**: Verified in [oldid=881892966](https://en.wikipedia.org/w/index.php?title=Gloucester_Cathedral&oldid=881892966), still unsourced after `[[football]]` was changed to `[[medieval football]]`.
- **`T1` — Wikimedia-Attributed Listicle Caption (`2019-11-14`)**: Live on [History Collection](https://historycollection.com/40-unusual-laws-in-history/18/), where Gloucester Cathedral appears solely inside `<figcaption class='wp-element-caption'>`:
  > `A game of medieval football was depicted on a misericord at Gloucester Cathedral, England, c.1350. Wikimedia Commons`
- **`T2` — Circular Caption Citation (`2021-07-08T13:45:45Z`)**: Attached in [diff=1032605316](https://en.wikipedia.org/w/index.php?diff=1032605316&oldid=1024566290) and still live at `HEAD` ([oldid=1391415824](https://en.wikipedia.org/w/index.php?title=Gloucester_Cathedral&oldid=1391415824)).

## Suggested `Talk:Gloucester Cathedral` Remediation Note

> Regarding the 14th-century choir-stall misericords, the *History Collection* reference (`40-unusual-laws-in-history/18/`, 14 November 2019) added on 8 July 2021 (`Special:Diff/1032605316`) is circular (`WP:CIRCULAR`): *History Collection*'s body text never mentions Gloucester Cathedral, and the sentence quoted in `|quote=` is an image caption on that page ending with the credit `"Wikimedia Commons"` (echoing text unsourced in this article since `Special:Diff/108044725` on 14 February 2007). It should be replaced with published art-historical or sport-history scholarship (such as G. L. Remnant's *A Catalogue of Misericords in Great Britain* or Francis Peabody Magoun's *History of Football from the Beginnings to 1871*).
