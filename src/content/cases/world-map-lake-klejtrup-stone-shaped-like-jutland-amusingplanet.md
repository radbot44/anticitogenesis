---
title: "'Sources: Wikipedia via Atlas Obscura': How Amusing Planet Copied World Map at Lake Klejtrup's 2005 Founding Sentence and Has Anchored It for Ten Years"
subtitle: "Translated unsourced at article creation in November 2005, Wikipedia's 'stone shaped like Jutland... create a small world of his own' prose was echoed verbatim by Amusing Planet in 2015 and wired back in September 2016"
caseId: "CASE-0147"
citoId: "CITO-10353"
ledgerSlug: "world-map-lake-klejtrup-stone-shaped-like-jutland-amusingplanet"
wikipediaArticle: "World Map at Lake Klejtrup"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 9.98
pubDate: "2026-12-25"
author: "Anticitogenesis Forensic Pipeline (Wave 24)"
summary: "When World Map at Lake Klejtrup was created on English Wikipedia without citations on November 28, 2005, it described Danish farmer Søren Poulsen draining surrounding meadows in 1943, finding 'a stone, shaped like Jutland,' and being inspired 'to create a small world of his own.' Ten years later, on November 21, 2015, Amusing Planet echoed that two-sentence passage nearly word-for-word and explicitly printed 'Sources: Wikipedia via Atlas Obscura' in its footer—yet on September 9, 2016 an editor cited Amusing Planet directly onto the 2005 Wikipedia passage, where it remains live ten years later."
---

## Forensic Overview

Even when a travel writer conscientiously prints **`Sources: Wikipedia via Atlas Obscura`** at the bottom of a blog post—with `"Wikipedia"` directly hyperlinked back to the exact English Wikipedia article—later editors scanning Google for a quick footnote routinely paste the blog URL back onto the very sentence it copied.

On `World Map at Lake Klejtrup` (`pageid=3262732`), the English prose recounting how Danish farmer Søren Poulsen unearthed a Jutland-shaped stone while draining his meadows in 1943 (`"which inspired him to create a small world of his own"`) was written without a single inline citation at the article's birth on November 28, 2005 (`T0`). Nearly ten years later, on November 21, 2015 (`T1`), *Amusing Planet* combined those two unsourced Wikipedia sentences almost word-for-word and credited `Wikipedia` in its footer. Nine months later, on September 9, 2016 (`T2`), an editor wired that *Amusing Planet* post directly onto Wikipedia's 2005 sentences (**CASE-0147**), where it has remained live for over ten years at `HEAD` ([oldid=1361441420](https://en.wikipedia.org/w/index.php?oldid=1361441420)).

## Ten Years Unsourced on Wikipedia (`2005`–`2015`)

MediaWiki revision history documents the unsourced origin and pre-`T1` wording:

1. **November 28, 2005 (`T0`, article creation)** ([oldid=29471315](https://en.wikipedia.org/w/index.php?oldid=29471315)): Created with zero references:
   > *"In 1943, in connection with the drainage of the surrounding meadows, the finding of a stone, shaped like Jutland, inspired Søren Poulsen to create a small world of his own."*
2. **June 10, 2013 (`T1-1d`)** ([oldid=559187420](https://en.wikipedia.org/w/index.php?oldid=559187420)): Carrying the smoothed January 2006 phrasing ([diff=34537413](https://en.wikipedia.org/w/index.php?diff=34537413&oldid=34234945)), still completely unsourced prior to `T1`:
   > *"In 1943, [[Søren Poulsen]], the creator of the World Map, was working on the drainage of the surrounding meadows. He found a stone shaped like [[Jutland]], which inspired him to create a small world of his own."*

## Explicit Wikipedia Footer in *Amusing Planet* (`T1`) and Attachment (`T2`)

On November 21, 2015 (`datePublished: 2015-11-21T16:19:00+05:30`), Kaushik Patowary's [The World Map at Lake Klejtrup](https://www.amusingplanet.com/2015/11/the-world-map-at-lake-klejtrup.html) echoed both clauses verbatim and linked [en.wikipedia.org/wiki/World_Map_at_Lake_Klejtrup](https://en.wikipedia.org/wiki/World_Map_at_Lake_Klejtrup) in its `Sources` line:

> *"In 1943, Søren Poulsen was working on the drainage of the surrounding meadows when he found a stone shaped like Jutland, inspiring him to create a small world of his own. ... Sources: Wikipedia via Atlas Obscura"*

On September 9, 2016 ([diff=738566594](https://en.wikipedia.org/w/index.php?diff=738566594&oldid=692693858)), an editor attached that *Amusing Planet* URL directly to the end of `"inspired him to create a small world of his own."`

## Blind Red-Team Audit & Live Status

Because Søren Poulsen's discovery of a Jutland-shaped stone during 1943 meadow drainage is attested in Danish park literature for *Verdenskortet ved Klejtrup Sø* (built 1944–1969), this 10-year loop is classified as `CIRCULAR_TEXTUAL_ECHO`. Nonetheless, *Amusing Planet* openly discloses that its text came from English Wikipedia, making its continued presence at `HEAD` ([oldid=1361441420](https://en.wikipedia.org/w/index.php?oldid=1361441420)) a textbook `WP:CIRCULAR` violation. Editors should replace *Amusing Planet* with Danish heritage publications or official *Verdenskortet ved Klejtrup Sø* historical documentation.
