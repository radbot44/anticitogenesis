---
title: "The Seven-Country Fingerprint: Proving Far Out Magazine Scraped Wikipedia's 'Live Aid' Article Before Getting Cited Back"
subtitle: "From 'Soviet Union, Canada, Japan, Yugoslavia, Austria, Australia and West Germany' to an unsourced 2004 Bowie-Jagger duet sentence, a 2020 blog scrape became Live Aid's inline citation in 2021"
caseId: "CASE-0128"
citoId: "CITO-10283"
ledgerSlug: "live-aid-bowie-jagger-transatlantic-duet-faroutmagazine"
wikipediaArticle: "Live Aid"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 16.26
pubDate: "2026-12-22"
author: "Anticitogenesis Forensic Pipeline (Wave 19)"
summary: "When an external music blog paraphrases a well-known historical anecdote—such as David Bowie and Mick Jagger's abandoned 1985 plan to sing a live London-to-Philadelphia satellite duet at Live Aid—proving Wikipedia dependence requires inspecting the surrounding paragraphs. In June 2020, Far Out Magazine preceded its Bowie/Jagger duet summary by pasting over 70 words from English Wikipedia's Live Aid lead verbatim, preserving an idiosyncratic seven-nation list order ('Soviet Union, Canada, Japan, Yugoslavia, Austria, Australia and West Germany'); thirteen months later, Wikipedia cited that Far Out Magazine post back onto the sixteen-year-old unsourced duet sentence."
---

## Forensic Overview

When an underlying historical event actually happened—such as David Bowie and Mick Jagger abandoning plans for a live satellite-linked duet at the July 13, 1985 *Live Aid* concert due to audio-video transmission latency—how can a forensic audit prove beyond doubt that a modern magazine citation (`T1`) was scraped from Wikipedia rather than independently researched? By examining **combinatorial structural fingerprints** in the surrounding paragraphs of `T1`. On June 24, 2020, *Far Out Magazine* preceded its paraphrase of Wikipedia's sixteen-year-old unsourced Bowie/Jagger duet passage by copying more than 70 consecutive words from `Live Aid`'s Wikipedia lead—including an arbitrary, non-alphabetical seven-country list (`"Soviet Union, Canada, Japan, Yugoslavia, Austria, Australia and West Germany"`). Thirteen months later, on July 14, 2021, a Wikipedia editor attached that *Far Out Magazine* post back onto `Live Aid` (`pageid=143446`) as `<ref name="Duet">` (**CASE-0128**), where it remains live at `HEAD` ([oldid=1392537610](https://en.wikipedia.org/w/index.php?oldid=1392537610)).

## Sixteen Years Unsourced on Wikipedia (`2004`–`2020`)

MediaWiki revision bisection across `Live Aid`'s 2001–2008 history locates the exact unsourced birth and refinement of the transatlantic duet passage:

1. **March 20, 2004 (`T0`)** ([diff=2840224](https://en.wikipedia.org/w/index.php?diff=2840224&oldid=2840209), edit summary: `more information on the concert`): An editor added the duet narrative without citation:
   > *"It was the original intention for [[Mick Jagger]] to perform an intercontinental duet from the U.S. with [[David Bowie]] in London, but techincal problems made it impossible--as it turned out, Jagger and Bowie created a video clip for the song they would have performed, a cover of ''Dancing In The Street''."*
2. **September 14, 2008** ([diff=238431290](https://en.wikipedia.org/w/index.php?diff=238431290&oldid=238430657)): A copyedit recast the clause into `"with Bowie in London and Jagger in Philadelphia"`, which stood unsourced two days before `T1` at `T1-1d` ([oldid=963937887](https://en.wikipedia.org/w/index.php?oldid=963937887), June 22, 2020):
   > *"It was the original intention for [[Mick Jagger]] and [[David Bowie]] to perform an intercontinental duet, with Bowie in London and Jagger in Philadelphia, until synchronisation problems made it impossible."*

## The Seven-Nation Scrape in *Far Out Magazine* (`T1`) and Circular Citation (`T2`)

On June 24, 2020 (`datePublished: 2020-06-24T16:00:00+01:00`, confirmed by Wayback Machine snapshot `20200729030909`), Joe Taysom published [Watch David Bowie's iconic performance of 'Heroes' at 'Live Aid' in 1985](https://faroutmagazine.co.uk/david-bowie-heroes-live-aid/) on *Far Out Magazine*. Its second paragraph lifted `Live Aid`'s Wikipedia lead almost word-for-word—reproducing `"global jukebox"`, `"72,000"` and `"100,000"`, the exact non-alphabetical seven-country ordering (`"Soviet Union, Canada, Japan, Yugoslavia, Austria, Australia and West Germany"`), and `"an estimated audience of 1.9 billion, across 150 nations, watching the live broadcast, nearly 40% of the world’s population"`—before immediately paraphrasing Wikipedia's unsourced duet sentence:

> *"Before the show, Bowie had originally hatched a plan to duet with Mick Jagger on ‘Dancing In The Street’. The plan was to link up Bowie’s London show with Jagger who was stationed at Philadelphia’s JFK Stadium. Sadly, the ambitious idea was impossible to execute due to the time lag..."*

On July 14, 2021 ([diff=1033562118](https://en.wikipedia.org/w/index.php?diff=1033562118&oldid=1033561373)), a Wikipedia editor attached `<ref name="Duet">` pointing to Taysom's *Far Out Magazine* post directly onto the Bowie-in-London / Jagger-in-Philadelphia sentence.

## Blind Red-Team Audit & Live Status

Because the seven-country sequence (`7! = 5,040` permutations, plus selection out of all participating broadcast countries) and surrounding 70-word statistics block prove `T1` was compiled directly from `Live Aid`'s June 2020 Wikipedia text, `<ref name="Duet">` at `HEAD` ([oldid=1392537610](https://en.wikipedia.org/w/index.php?oldid=1392537610)) is a live circular reference and should be replaced with primary 1985 *Live Aid* production accounts (such as Bob Geldof's *Is That It?* or contemporary broadcast engineering reports explaining the half-second geostationary satellite delay).
