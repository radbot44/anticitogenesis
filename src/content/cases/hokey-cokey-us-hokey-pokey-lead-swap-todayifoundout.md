---
title: "Swapping Out BBC America for a Wikipedia-Derived Explainer: How Today I Found Out Entered the Opening Sentence of Hokey Cokey"
subtitle: "Three days after an unsourced January 2014 revision of Hokey Cokey, Today I Found Out cited en.wikipedia.org/wiki/Hokey_cokey in 'Expand for References'—and in October 2025 an editor replaced an independent BBC America footnote with it"
caseId: "CASE-0166"
citoId: "CITO-10403"
ledgerSlug: "hokey-cokey-us-hokey-pokey-lead-swap-todayifoundout"
wikipediaArticle: "Hokey Cokey"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 10.13
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 28)"
summary: "Created unsourced on November 24, 2003, Wikipedia's Hokey Cokey article contrasted UK 'hokey cokey' with US 'hokey pokey' beneath a {{more references|date=December 2013}} banner on January 7, 2014. Three days later (January 10, 2014), Kathy Padden's Today I Found Out article 'The Origin of the Hokey Pokey' echoed the article's naming contrast and origin sequence while explicitly linking en.wikipedia.org/wiki/Hokey_cokey under 'Expand for References'. On October 7, 2025, an editor inverted the opening sentence and replaced an independent BBC America citation with Today I Found Out, where it remains live at HEAD."
---

## Forensic Overview

Circular reporting does not only fill empty `[citation needed]` tags; in **source-degradation swaps**, an editor rewriting a lead sentence deletes a valid, pre-existing non-circular secondary reference and replaces it with a trivia blog (`T2`) that explicitly used the same Wikipedia article as its source (`T1`).

`Hokey Cokey` (`pageid=377646`) began as an unsourced stub about the American `"Hokey Pokey"` on November 24, 2003 (`T0`) and by January 7, 2014 (`T1-1d`) carried a `{{more references|date=December 2013}}` banner over its UK/US lead sentence (`"The '''hokey cokey''' ([[United Kingdom]]), '''hokey pokey''' ([[United States]]...)"`) and its multi-theory origin narrative (`Hinkum-Booby`, `Al Tabor`, `Jimmy Kennedy`, and Scranton musicians `Robert Degen` and `Joe Brier`). Three days later, on January 10, 2014 (`T1`), *Today I Found Out* writer Kathy Padden published `"The Origin of the Hokey Pokey,"` mirroring that exact sequence and explicitly linking `en.wikipedia.org/wiki/Hokey_cokey` inside its collapsed `Expand for References` block. Eleven years later, on October 7, 2025 (`T2`, **CASE-0166**), an editor rewording the opening lead sentence stripped out a non-circular 2012 *BBC America* footnote and replaced it with *Today I Found Out*, leaving the circular reference live on the very first sentence at `HEAD` ([oldid=1391962740](https://en.wikipedia.org/w/index.php?oldid=1391962740)).

## From Unsourced 2003 Stub to January 2014 Snapshot (`2003`–`2014`)

MediaWiki revision history documents the article three days before `T1`:

1. **November 24, 2003 (`T0`)** ([oldid=1808339](https://en.wikipedia.org/w/index.php?oldid=1808339), edit summary: `First stab at an article about the HP. That's what its all about!`): Created the article completely unsourced:
   > *"The **Hokey Pokey** is a `[[Novelty/Fad dance|novelty dance]]` that became popular in the `[[USA]]` in the `[[1950s]]`."*
2. **January 7, 2014 (`T1-1d`)** ([oldid=589567828](https://en.wikipedia.org/w/index.php?oldid=589567828)): Seventy-two hours before `T1`, carrying `{{more references|date=December 2013}}`, the lead read:
   > *"The **hokey cokey** (`[[United Kingdom]]`), **hokey pokey** (`[[United States]]`, `[[Canada]]`, `[[Ireland]]`, `[[Australia]]`, `[[New Zealand]]`), also known as **okey cokey**, or **cokey cokey**, is a `[[participation dance]]` with a distinctive accompanying tune and lyric structure."*

## Explicit Wikipedia Attribution in *Today I Found Out* (`T1`) and Lead Swap (`T2`)

On January 10, 2014 (`article:published_time: 2014-01-10T08:05:42+00:00`), Kathy Padden published [The Origin of the Hokey Pokey](https://www.todayifoundout.com/index.php/2014/01/hokey-pokey/) on *Today I Found Out*, echoing the UK/US title split and origin theories:

> *"There's no one definitive answer to where the Hokey Pokey (or Hokey Cokey) ultimately derives from. ... after all, it's called 'Hokey Cokey' in the UK. ... Across the pond, supposedly independent of Tabor's or Kennedy's work, in 1944, two musicians from Scranton PA named Robert Degan and Joe Brier made a record of a song called – wait for it – 'The Hokey Pokey Dance.'"*

Inside the collapsed `Expand for References` block at the bottom of the HTML, *Today I Found Out* explicitly lists and links `Hokey cokey` (`en.wikipedia.org/wiki/Hokey_cokey`). On October 7, 2025 (`T2`, [diff=1315645235](https://en.wikipedia.org/w/index.php?diff=1315645235&oldid=1312947743), edit summary: `Inverting first statement to be generic first and UK specific second.`), an editor rewrote the opening sentence—and subsequently after partial reversion retained *Today I Found Out* in place of the earlier Fraser McAlpine (*BBC America*) citation.

## Blind Red-Team Audit & Live Status

Both the British `"Cokey Cokey"` / `"Hokey Cokey"` (1942 Jimmy Kennedy sheet music) and the American `"Hokey Pokey"` (1944 copyright `"The Hokey Pokey Dance"` by Robert Degen and Joseph P. Brier, documented in *The New York Times*'s December 3, 2009 obituary of Robert Degen) are thoroughly attested in pre-2003 sources (`CIRCULAR_TEXTUAL_ECHO`). Because *Today I Found Out* explicitly cites `en.wikipedia.org/wiki/Hokey_cokey` and displaced an independent *BBC America* source at `HEAD` ([oldid=1391962740](https://en.wikipedia.org/w/index.php?oldid=1391962740)), editors should remove *Today I Found Out* (`WP:CIRCULAR`) and cite Margalit Fox's December 3, 2009 *New York Times* obituary of Robert Degen or restore the 2012 *BBC America* reference.
