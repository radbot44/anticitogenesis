---
title: "Leaking an Infobox Pipe-Link Label ('[[Habana del Este|Eastern Havana]]'): How NME's Camila Cabello Listicle Replaced a Primary Source on Wikipedia"
subtitle: "Five months after an editor piped [[Habana del Este]] to display as 'Eastern Havana' on Camila Cabello, NME copied the rendered string 'Cojimar, Eastern Havana, Cuba' verbatim—and in February 2019 Wikipedia replaced Cabello's own birthday tweet with NME as a 'better source'"
caseId: "CASE-0162"
citoId: "CITO-10392"
ledgerSlug: "camila-cabello-cojimar-eastern-havana-pipe-link-nme"
wikipediaArticle: "Camila Cabello"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 0.40
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 27)"
summary: "On October 11, 2017, an editor modified Camila Cabello's Wikipedia infobox from '[[Cojimar]], [[Habana del Este]], Cuba' to '[[Cojimar]], [[Habana del Este|Eastern Havana]], Cuba,' introducing the unsourced English display label 'Eastern Havana.' Two days after that exact display string appeared in both the infobox and Early life section on March 4, 2018, NME published '21 geeky facts about Camila Cabello' (March 6, 2018) opening with 'Cabello was born in Cojimar, Eastern Havana, Cuba on March 3 1997.' On February 6, 2019 (edit summary: 'Replaced with better source'), an editor replaced Cabello's primary birthday tweet with NME, where it remains live at HEAD."
---

## Forensic Overview

Custom MediaWiki pipe-link aliases (`[[Target article|Custom display label]]`) act as high-precision watermarks for circular reporting: when an editor translates a proper municipal name (`Habana del Este`) into an ad-hoc English display label (`Eastern Havana`) without citing any source (`T0`), a journalist copying the rendered HTML page sees only `"Cojimar, Eastern Havana, Cuba"` (`T1`)—and a later Wikipedia editor eager to replace a primary social-media link swaps in the prestigious music magazine (`"Replaced with better source"`, `T2`).

On `Camila Cabello` (`pageid=37607535`), an editor piped `[[Habana del Este]]` to display as `Eastern Havana` on October 11, 2017 (`T0`), a rendering that subsequently spread into the `Early life` body text (`T1-1d` on March 4, 2018). Two days later, on March 6, 2018 (`T1`)—just twelve days after writing the *Smashing Pumpkins* listicle documented in **CASE-0161**—*NME*'s Ella Braidwood published `"21 geeky facts about Camila Cabello,"` reproducing the exact rendered string `"Cabello was born in Cojimar, Eastern Havana, Cuba on March 3 1997"` along with Wikipedia's immediately following sentence (`"moved back and forth between Havana and Mexico City... aged five"`), `Greensboro, North Carolina`, and `Billboard` chart counts. On February 6, 2019 (`T2`, **CASE-0162**), an editor deleted Cabello's primary March 3, 2015 `"I AM 18"` tweet and replaced it with *NME* under the edit summary `Replaced with better source`, leaving *NME* wired onto her birth sentence at `HEAD` ([oldid=1393276887](https://en.wikipedia.org/w/index.php?oldid=1393276887)).

## Five Months of the `"Eastern Havana"` Pipe-Link (`2017`–`2018`)

MediaWiki revision diffs pinpoint the unsourced display-label mutation:

1. **October 11, 2017 (`T0`)** ([diff=804925533](https://en.wikipedia.org/w/index.php?diff=804925533&oldid=804748968)): Changed `[[Cojimar]], [[Habana del Este]], Cuba` in the infobox without citation to:
   > *"`| birth_place = [[Cojimar]], [[Habana del Este|Eastern Havana]], Cuba`"*
2. **March 4, 2018 (`T1-1d`)** ([oldid=828712334](https://en.wikipedia.org/w/index.php?oldid=828712334)): Forty-eight hours before `T1`, displaying `"Cojímar, Eastern Havana, Cuba"` in both the infobox and `==Early life==`, followed immediately by `"For most of her early life, Cabello and her family moved back and forth between Havana and Mexico City... before relocating to Miami, Florida, at age five."`

## Rendered-HTML Echo in *NME* (`T1`) and `"Better Source"` Swap (`T2`)

On March 6, 2018 (`datePublished: 2018-03-06T11:52:22+00:00`), Ella Braidwood's [21 geeky facts about Camila Cabello](https://www.nme.com/blogs/camila-cabello-facts-2252388) opened Item 1 by fusing Wikipedia's rendered infobox/lead birthplace string with its second `Early life` sentence:

> *"1. She was brought up in Cuba and Mexico — Cabello was born in Cojimar, Eastern Havana, Cuba on March 3 1997. As a small child, she moved back and forth between Havana and Mexico City with her family before they settled in Miami, Florida, when she was aged five."*

On February 6, 2019 ([diff=882069877](https://en.wikipedia.org/w/index.php?diff=882069877&oldid=881797749), edit summary: `Replaced with better source`), an editor replaced Cabello's primary birthday tweet with *NME*, which was later consolidated onto the opening sentence of `==Early life and education==` alongside *PopSugar* and *AllMusic*.

## Blind Red-Team Audit & Live Status

Cabello's March 3, 1997 birth in Cojímar (a fishing village in Havana's Habana del Este municipality) is independently attested in pre-`T0` biographical profiles such as [Fandango](https://www.fandango.com/people/camila-cabello-843023/biography), Neil Z. Yeung's *AllMusic* biography, and Cabello's October 2016 *PopSugar Latina* essay (`CIRCULAR_TEXTUAL_ECHO`)—which remain co-cited on the sentence at `HEAD` ([oldid=1393276887](https://en.wikipedia.org/w/index.php?oldid=1393276887)) and cover her parents' names (`Alejandro Cabello` and `Sinuhe Estrabao`, whom *NME* never mentions). Because *NME*'s listicle is a derivative scrape of Wikipedia's March 2018 revision, editors should simply remove the redundant *NME* citation and retain the pre-existing *AllMusic* and *PopSugar* references.
