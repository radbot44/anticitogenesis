---
title: "Reni, Pete Townshend, and 'Pictures of Lily': How a 2009 NME Gallery Copied 19 Words Verbatim from Wikipedia and Mutated a Solo Benefit Jam into 'Rehearsing with The Who'"
subtitle: "An unsourced two-sentence 2006–2007 Wikipedia anecdote was pasted word-for-word into an NME photo slideshow—typos and band-history distortion included—and wired back onto Reni's biography eight months later"
caseId: "CASE-0118"
citoId: "CITO-10237"
ledgerSlug: "reni-pete-townshend-pictures-of-lily-nme"
wikipediaArticle: "Reni (musician)"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 2.14
pubDate: "2026-12-21"
author: "Anticitogenesis Forensic Pipeline (Wave 16)"
summary: "Across two unsourced edits in January 2006 and February 2007, Wikipedia's Reni (musician) biography assembled a two-sentence account of Pete Townshend witnessing 'an early gig by a young Stone Roses,' calling Alan 'Reni' Wren 'the most naturally gifted drummer he had seen since Keith Moon,' and borrowing him for performances of 'Pictures of Lily.' On April 15, 2009, NME copied 19 words of that passage verbatim into a Stone Roses trivia gallery—garbling the 1984 solo charity jam into 'once rehearsed with The Who'—and on December 13, 2009 Wikipedia cited that NME slide back onto the sentence."
---

## Forensic Overview

One of the sharpest forensic signatures of circular reporting occurs when an external magazine lifts a **composite multi-edit Wikipedia passage** assembled over more than a year by separate Wikipedia contributors, introduces a factual distortion while paraphrasing half of it, and then gets cited back to authenticate the original Wikipedia text (**CASE-0118**).

In October 1984—two years after The Who's 1982 farewell tour—Pete Townshend hosted a solo anti-heroin benefit concert at Kensington Town Hall in London where the nascent Stone Roses played their first London gig and Townshend jammed with 20-year-old drummer Alan `"Reni"` Wren on `"Pictures of Lily"`. On English Wikipedia's `Reni (musician)` article (`pageid=361572`), that episode was built unsourced across two separate edits:
1. On January 10, 2006 ([diff=34572628](https://en.wikipedia.org/w/index.php?diff=34572628&oldid=28472920)), an editor added: `"When Pete Townshend of The Who witnessed an early gig by a young Stone Roses, he commented that Reni was the most naturally gifted drummer he had seen since Keith Moon."`
2. On February 23, 2007 ([diff=110427945](https://en.wikipedia.org/w/index.php?diff=110427945&oldid=108709825)), a second edit appended: `"This unusual encounter concluded with The Who star asking the band whether he could use their drummer, which led to performances of Pictures of Lily, amongst others with the 20 year old."`

On April 15, 2009, **NME** published `"25 things you didn't know about The Stone Roses"` (Slide 5), copying Wikipedia's clause `"Pete Townshend witnessed an early gig by a young Stone Roses, and [commented → remarked] that Reni was the most naturally gifted drummer he had seen since Keith Moon"` word-for-word while misreading `"The Who star asking the band whether he could use their drummer"` as `"once rehearsed with The Who, filling Keith Moon's vacant dum [sic] stool"`. Eight months later, on December 13, 2009 (`revid=331487804`), an editor attached that *NME* slide (now `HTTP 404` live) as `<ref name="nme_townsend">`, where it remains live on the `"Pictures of Lily"` sentence at `HEAD` (`oldid=1371664250`).

## Revision Bisection & Chronology (`T0 < T1 <= T2`)

- **`T0` — Composite Unsourced Passage (`2006-01-10T03:38:14Z` / `2007-02-23T21:42:24Z`)**: Townshend/Keith Moon clause added unsourced in [diff=34572628](https://en.wikipedia.org/w/index.php?diff=34572628&oldid=28472920); `"asking the band whether he could use their drummer, which led to performances of Pictures of Lily"` completed unsourced in [diff=110427945](https://en.wikipedia.org/w/index.php?diff=110427945&oldid=108709825).
- **`T1 - 1d` — Pre-Publication Snapshot (`2009-02-14T08:35:53Z`)**: Both unsourced sentences verified two months before `T1` in [oldid=270626446](https://en.wikipedia.org/w/index.php?oldid=270626446).
- **`T1` — Verbatim NME Gallery Lift (`2009-04-15`)**: Archived at [Wayback Machine capture 20090527024959](https://web.archive.org/web/20090527024959/http://www.nme.com:80/photos/25-things-you-didn-t-know-about-the-stone-roses/124337/5/1) (`Added: Apr 15, 2009`):
  > `Stone Roses drummer Alan 'Reni' Wren once rehearsed with The Who, filling Keith Moon's vacant dum stool on tracks such as 'Pictures Of Lily'. The extraodinary collaboration came about after Pete Townshend witnessed an early gig by a young Stone Roses, and remarked that Reni was the most naturally gifted drummer he had seen since Keith Moon.`
- **`T2` — Circular Footnote Attachment (`2009-12-13T20:37:44Z`)**: Attached in [diff=331487804](https://en.wikipedia.org/w/index.php?diff=331487804&oldid=325455728) (`cite for townsend`) and still live at `HEAD` ([oldid=1371664250](https://en.wikipedia.org/w/index.php?oldid=1371664250)).

## Blind Red-Team Rock-Biography Audit & Talk-Page Remediation Slip

Blind Red-Team checks confirmed that the underlying October 1984 Kensington Town Hall anti-heroin gig—where Townshend jammed with Reni on `"Substitute"` and `"Pictures of Lily"`—is genuinely documented in Mick Middles's 1999 biography *Breaking Into Heaven: The Rise and Fall of The Stone Roses* and Simon Spence's 2012 biography *The Stone Roses: War and Peace* (already quoted in the very next paragraph of `Reni (musician)`!). By contrast, zero pre-2006 sources contained the 13-word `"was the most naturally gifted drummer he had seen since Keith Moon"` phrasing, proving that *NME*'s 2009 gallery lifted its text directly from Wikipedia (`CIRCULAR_TEXTUAL_ECHO`).

**Suggested `Talk:Reni (musician)` Remediation Note**:
> In `Early career`, `<ref name="nme_townsend">` (`nme.com/photos/25-things-you-didn-t-know-about-the-stone-roses/124337/5/1`, `15 April 2009`, now `HTTP 404`, added on 13 December 2009 in `Special:Diff/331487804`) is circular (`WP:CIRCULAR`): it copied 19 words verbatim from the unsourced 2006–2007 Wikipedia text (`Special:Diff/34572628` and `Special:Diff/110427945`) while erroneously claiming Reni `"once rehearsed with The Who"`. Since the adjacent paragraph already cites Simon Spence's *The Stone Roses: War and Peace* (2012)—and Mick Middles's *Breaking Into Heaven* (1999) also documents the October 1984 Kensington Town Hall `"Pictures of Lily"` jam—the dead circular *NME* slideshow citation should be replaced with Spence (2012) or Middles (1999).
