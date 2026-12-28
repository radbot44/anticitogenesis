---
title: "Resurrecting a Deleted [citation needed] Sentence via the Blog Post Built From It: Olympic Symbols and Today I Found Out"
subtitle: "During the 2012 London Olympics, Today I Found Out built a headline directly out of an Olympic symbols sentence tagged {{Citation needed|date=July 2011}}—and five years later Wikipedia re-inserted the sentence using Today I Found Out as its sole source"
caseId: "CASE-0168"
citoId: "CITO-10415"
ledgerSlug: "olympic-symbols-olympic-salute-post-wwii-nazi-salute-todayifoundout"
wikipediaArticle: "Olympic symbols"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 4.76
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 29)"
summary: "On November 3, 2007, an editor added an unsourced claim to Olympic symbols stating that the Olympic salute ceased after World War II due to its Nazi reference despite no official IOC statement. By August 7, 2012, the sentence carried {{Citation needed|date=July 2011}} ('Since the Second World War the greeting has fallen out of use because of the possibility of it being mistaken for the Nazi salute, although no official stance has been taken on the matter by the IOC'). Twenty-six hours later (August 8, 2012), Today I Found Out published a post built directly around that tagged claim while linking en.wikipedia.org/wiki/Olympic_symbols in 'Expand for References'. After editors deleted the uncited claim on Wikipedia, revid 800670556 (September 14, 2017) resurrected it citing Today I Found Out, where it remains live at HEAD."
---

## Forensic Overview

Deleting an unsourced `[citation needed]` sentence from Wikipedia does not break a circular loop if a high-ranking trivia site has already turned that exact tagged sentence into a standalone article (`T1`): years later, a new reader encounters the trivia article, notices the fact is missing from Wikipedia, and re-adds it with a seemingly complete citation (`T2`).

On November 3, 2007 (`T0`), an editor created the `==Olympic salute==` section on `Olympic symbols` (`pageid=731192`), concluding with the unsourced claim that since the Second World War the salute had ceased because of the Nazi reference, `"although no official statement on this is known."` By August 7, 2012 (`T1-1d`, during the final week of the 2012 London Summer Olympics), that sentence read `"Since the Second World War the greeting has fallen out of use because of the possibility of it being mistaken for the [[Nazi salute]], although no official stance has been taken on the matter by the IOC.{{Citation needed|date=July 2011}}"` Twenty-six hours later, on August 8, 2012 (`T1`), *Today I Found Out* founder Daven Hiskey published `"The Official Olympic Salute Stopped Being Popularly Used After WWII Due to Strongly Resembling the 'Heil Hitler' Salute,"` mirroring both clauses and explicitly linking `en.wikipedia.org/wiki/Olympic_symbols` (plus four sister Wikipedia articles) under `Expand for References`. After patrollers eventually removed the uncited sentence from `Olympic symbols`, an editor re-inserted `"has fallen out of use after [[World War II]]"` on September 14, 2017 (`T2`, **CASE-0168**) citing *Today I Found Out*, where it remains live at `HEAD` ([oldid=1389002327](https://en.wikipedia.org/w/index.php?oldid=1389002327)).

## Five Years From Unsourced Section Addition to `[citation needed]` (`2007`–`2012`)

MediaWiki revision diffs capture the exact state of `Olympic symbols` twenty-six hours before `T1`:

1. **November 3, 2007 (`T0`)** ([diff=168944474](https://en.wikipedia.org/w/index.php?diff=168944474&oldid=167854311), edit summary: `Olympic salute`): Added an unsourced concluding claim:
   > *"Since the seconsd world war the greeting has been banned because of the Nazi-reference, although no official statement on this is known."*
2. **August 7, 2012 (`T1-1d`)** ([oldid=506178823](https://en.wikipedia.org/w/index.php?oldid=506178823)): Carrying a year-old `{{Citation needed|date=July 2011}}` tag:
   > *"Since the Second World War the greeting has fallen out of use because of the possibility of it being mistaken for the `[[Nazi salute]]`, although no official stance has been taken on the matter by the IOC.`{{Citation needed|date=July 2011}}`"*

## Five Wikipedia Links in *Today I Found Out* (`T1`) and 2017 Resurrection (`T2`)

On August 8, 2012 (`article:published_time: 2012-08-08T07:01:06+00:00`), Daven Hiskey published [The Official Olympic Salute Stopped Being Popularly Used After WWII Due to Strongly Resembling the "Heil Hitler" Salute](https://www.todayifoundout.com/index.php/2012/08/the-official-olympic-salute-stopped-being-popularly-used-after-wwii-due-to-strongly-resembling-the-heil-hitler-salute/), reproducing both the `"fallen out of use"` wording and the IOC non-replacement caveat:

> *"As you might imagine, the Olympic salute fell out of favor after WWII. Despite this, the International Olympic Committee hasn't yet replaced it with a different salute,"*

Inside its collapsed `Expand for References` block, *Today I Found Out* links five English Wikipedia pages: `Olympic_symbols`, `1936_Summer_Olympics`, `Jesse_Owens`, `Nazi_salute`, and `Roman_salute`. Five years later, on September 14, 2017 (`T2`, [diff=800670556](https://en.wikipedia.org/w/index.php?diff=800670556&oldid=799342069)), an editor restored the `"has fallen out of use"` sentence using *Today I Found Out* as its sole reference.

## Blind Red-Team Audit & Live Status

Confusion between the raised-arm Olympic salute and the Nazi salute at the 1936 Berlin Games—and the gesture's post-1945 abandonment in international sport—is documented in non-circular scholarship including Jeremy Schaap's *Triumph: The Untold Story of Jesse Owens and Hitler's Olympics* (Houghton Mifflin Harcourt, 2007, pp. 163–166) and Martin M. Winkler's *The Roman Salute: Cinema, History, Ideology* (Ohio State University Press, 2009) (`CIRCULAR_TEXTUAL_ECHO`). Because *Today I Found Out* explicitly cites `en.wikipedia.org/wiki/Olympic_symbols` and remains the sole footnote on the post-WWII abandonment sentence at `HEAD` ([oldid=1389002327](https://en.wikipedia.org/w/index.php?oldid=1389002327)), editors should replace *Today I Found Out* (`WP:CIRCULAR`) with Winkler (2009) or Karl Lennartz's *Journal of Olympic History* scholarship on the Olympic salute.
