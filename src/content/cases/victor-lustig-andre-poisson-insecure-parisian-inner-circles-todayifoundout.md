---
title: "'Victor Lustig – Wikipedia' in the Collapsed Footer: How a 2002 Unsourced Creation Sentence Acquired a 2015 Today I Found Out Citation Sixteen Years Later"
subtitle: "Created unsourced in April 2002, Victor Lustig's portrait of Eiffel Tower con victim André Poisson ('an insecure man... inner circles of the Parisian business community') was cited to Today I Found Out in May 2018—despite Today I Found Out explicitly listing 'Victor Lustig – Wikipedia' in its references"
caseId: "CASE-0167"
citoId: "CITO-10414"
ledgerSlug: "victor-lustig-andre-poisson-insecure-parisian-inner-circles-todayifoundout"
wikipediaArticle: "Victor Lustig"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 12.76
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 29)"
summary: "When Wikipedia's Victor Lustig article was created without references on April 11, 2002, it described 1925 Eiffel Tower scrap-metal con victim André Poisson as 'insecure, feeling he was not in the inner circles of the Parisian business community.' Nearly thirteen years later, on January 14, 2015, Today I Found Out published 'The Man Who Sold the Eiffel Tower,' paraphrasing Poisson's outsider status while explicitly listing 'Victor Lustig – Wikipedia' (en.wikipedia.org/wiki/Victor_Lustig) inside its collapsed 'Expand for References' list. On May 2, 2018, an editor attached Today I Found Out directly onto Wikipedia's 2002 sentence, where it remains live at HEAD."
---

## Forensic Overview

Early-2002 Wikipedia stubs (`oldid` in the six-digit range) almost never carried inline footnotes; when their distinctive narrative characterizations survive untouched for over a decade (`T0` → `T1-1d`), web explainers routinely absorb them and list the Wikipedia article inside a collapsed bibliography (`T1`), setting up a sixteen-year delayed circular attachment when a later editor adds citations section by section (`T2`).

When `Victor Lustig` (`pageid=48656`) was created on April 11, 2002 (`T0`), its completely unsourced text portrayed 1925 Eiffel Tower scam target André Poisson as `"insecure, feeling he was not in the inner circles of the Parisian business community."` That exact wording remained uncited in `revid=635665925` on November 27, 2014 (`T1-1d`). Seven weeks later, on January 14, 2015 (`T1`), *Today I Found Out* author Matt Blitz published `"The Man Who Sold the Eiffel Tower,"` echoing Lustig's pre-selection of Poisson as a newcomer eager to establish himself in the Parisian business community and explicitly listing `Victor Lustig – Wikipedia` (`en.wikipedia.org/wiki/Victor_Lustig`) under `Expand for References`. On May 2, 2018 (`T2`, **CASE-0167**), an editor tightening and referencing the section wired *Today I Found Out* directly onto the `"insecure man who wished to rise up amongst the inner circles of the Parisian business community"` sentence, where it remains the sole citation at `HEAD` ([oldid=1382456092](https://en.wikipedia.org/w/index.php?oldid=1382456092)).

## Nearly Thirteen Years of Unsourced Creation Prose (`2002`–`2015`)

MediaWiki revision diffs confirm the continuity of the April 2002 creation prose:

1. **April 11, 2002 (`T0`)** ([oldid=110450](https://en.wikipedia.org/w/index.php?oldid=110450)): Created `Victor Lustig` with zero citations:
   > *"In reality, Lustig already knew he would accept the bid from one dealer, Andre Poisson. Poisson was insecure, feeling he was not in the inner circles of the Parisian business community, and thought that obtaining the Eiffel Tower deal would put him in the big league."*
2. **November 27, 2014 (`T1-1d`)** ([oldid=635665925](https://en.wikipedia.org/w/index.php?oldid=635665925)): Seven weeks before `T1`, that identical sentence remained unsourced in `==Eiffel Tower scam==`.

## Explicit `"Victor Lustig – Wikipedia"` Credit (`T1`) and 2018 Footnote (`T2`)

On January 14, 2015 (`article:published_time: 2015-01-14T08:05:47+00:00`), Matt Blitz published [The Man Who Sold the Eiffel Tower](https://www.todayifoundout.com/index.php/2015/01/man-sold-eiffel-tower-twice/) on *Today I Found Out*:

> *"Despite the interest of the six Parisian scrap metal business, Lustig had already identified his mark – Andre Poisson. As mentioned, Poisson was new to the business community and was wanting to make a splash. ... It was a lot of money, but to Poisson, who was new in town and wanted to establish a reputation, it was worth the huge contract."*

Inside the collapsed `Expand for References` block at the bottom of the HTML, *Today I Found Out* explicitly links `Victor Lustig – Wikipedia` (`en.wikipedia.org/wiki/Victor_Lustig`) alongside `Eiffel Tower – Wikipedia`. On May 2, 2018 (`T2`, [diff=839273212](https://en.wikipedia.org/w/index.php?diff=839273212&oldid=839193584), edit summary: `Updating, amending, and providing citations for a specific section`), an editor compressed the 2002 sentence and attached `<ref name="Lus Pois">` pointing to *Today I Found Out*.

## Blind Red-Team Audit & Live Status

The literary account of Victor Lustig's 1925 Eiffel Tower con and provincial scrap-metal dealer André Poisson traces to former Secret Service agent James F. Johnson and Floyd Miller's 1961 biography *The Man Who Sold the Eiffel Tower* (Doubleday, 1961), as no contemporaneous 1925 Parisian police complaint was ever filed (`CIRCULAR_TEXTUAL_ECHO`). Because *Today I Found Out* explicitly lists `Victor Lustig – Wikipedia` as a source and remains the sole footnote on the Poisson characterization at `HEAD` ([oldid=1382456092](https://en.wikipedia.org/w/index.php?oldid=1382456092)), editors should replace *Today I Found Out* (`WP:CIRCULAR`) with Johnson and Miller (1961) or Christopher Sandford's *Victor Lustig: The Man Who Conned the World* (2024).
