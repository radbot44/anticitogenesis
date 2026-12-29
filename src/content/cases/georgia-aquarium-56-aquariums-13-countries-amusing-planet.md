---
title: "Clearing [citation needed] With 'Sources: Wikipedia': How Amusing Planet Laundering Authenticated Georgia Aquarium's Founding Tour"
subtitle: "Ten days after Wikipedia's March 2013 revision read 'After visiting 56 aquariums in 13 countries with his wife Billi, he donated $250 million toward what was to become Georgia Aquarium', Amusing Planet echoed the exact phrase and credited 'Sources: Wikipedia'—only to be cited back in 2019 to clear a citation-needed tag"
caseId: "CASE-0178"
citoId: "CITO-10442"
ledgerSlug: "georgia-aquarium-56-aquariums-13-countries-amusing-planet"
wikipediaArticle: "Georgia Aquarium"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 6.04
pubDate: "2026-12-29"
author: "Anticitogenesis Forensic Pipeline (Wave 31)"
summary: "On February 25, 2007, an editor added an unsourced claim to Georgia Aquarium stating that Bernard and Billi Marcus visited '56 aquariums in 13 countries' before donating $250 million. On March 11, 2013, Amusing Planet echoed Wikipedia's exact wording ('donated $250 million toward what was to become Georgia Aquarium') and included an explicit footer hyperlink reading 'Sources: Wikipedia.' After another Wikipedian flagged the '56 aquariums in 13 countries' clause with {citation needed|date=September 2018}, an editor on December 12, 2019 cleared the tag by citing Amusing Planet, where the circular footnote remains live at HEAD."
---

## Forensic Overview

Vector A `[citation needed]` laundering reaches peak transparency when the external blog post attached to clear a skepticism tag literally prints `Sources: Wikipedia` at the bottom of the page—linking directly back to the exact URL of the Wikipedia article being edited (`T1` → `T2`).

On `Georgia Aquarium` (`pageid=695644`), an unsourced sentence added in February 2007 (`T0`) stated that Home Depot co-founder Bernard Marcus and his wife Billi visited `"56 aquariums in 13 countries"` before donating \$250 million. By March 1, 2013 (`T1-1d`), copyedits had shaped the sentence into `"After visiting 56 aquariums in 13 countries with his wife Billi, he donated $250 million toward what was to become Georgia Aquarium."` Ten days later, on March 11, 2013 (`T1`), Kaushik Patowary's *Amusing Planet* feature reproduced that exact wording and hyperlinked `en.wikipedia.org/wiki/Georgia_Aquarium` in its `Sources:` footer. Six years later, after an editor flagged the `"56 aquariums in 13 countries"` clause with `{citation needed|date=September 2018|reason=Previous statements not sourced}`, revision `930453212` (`T2`, **CASE-0178**, December 12, 2019) replaced the tag with *Amusing Planet*, where it remains live at `HEAD` ([oldid=1390415383](https://en.wikipedia.org/w/index.php?oldid=1390415383)).

## Six Years of Unsourced Evolution on *Georgia Aquarium* (`2007`–`2013`)

MediaWiki revision diffs trace the exact lexical fingerprint:

1. **February 25, 2007 (`T0`)** ([diff=110946529](https://en.wikipedia.org/w/index.php?diff=110946529&oldid=110903755)): Inserted without citation into `==History==`:
   > *"Marcus and his wife, Billi visited 56 aquariums in 13 countries to research and design a structure and finally, donated $250 million toward Georgia Aquarium’s construction."*
2. **March 1, 2013 (`T1-1d`)** ([oldid=541578127](https://en.wikipedia.org/w/index.php?oldid=541578127)): Ten days before `T1`, carrying no inline source on the `56 aquariums in 13 countries` clause and concluding with the distinctive verb phrase `"toward what was to become Georgia Aquarium"`:
   > *"After visiting 56 aquariums in 13 countries with his wife Billi, he donated $250 million toward what was to become Georgia Aquarium."*

## Explicit `Sources: Wikipedia` Footer on *Amusing Planet* (`T1`) and Tag Clearance (`T2`)

On March 11, 2013, Kaushik Patowary published [Georgia Aquarium: The Largest Aquarium in the World](https://www.amusingplanet.com/2013/03/georgia-aquarium-largest-aquarium-in.html) on *Amusing Planet*, echoing `541578127` almost word-for-word:

> *"Marcus was so inspired by aquariums that after visiting 56 of them in 13 countries with his wife, he donated $250 million toward what was to become Georgia Aquarium. Additional $40 million came in as corporate donations."*

At the bottom of the post body, the raw HTML explicitly declares its upstream source:
- `Sources:` `<a href='https://en.wikipedia.org/wiki/Georgia_Aquarium'>Wikipedia</a>`

In September 2018, a Wikipedia reviewer tagged the `"After visiting 56 aquariums in 13 countries with his wife, Billi Marcus"` clause with `{citation needed|date=September 2018|reason=Previous statements not sourced}`. On December 12, 2019 ([diff=930453212](https://en.wikipedia.org/w/index.php?diff=930453212&oldid=925672279), edit summary: `/* History */ Added citation`), an editor deleted the `[citation needed]` tag and substituted Patowary's *Amusing Planet* post.

## Blind Red-Team Audit & Remediation

Because *Amusing Planet* explicitly cites `en.wikipedia.org/wiki/Georgia_Aquarium` (alongside *HowStuffWorks*) and copies Wikipedia's exact `"toward what was to become Georgia Aquarium"` phrasing (`CIRCULAR_TEXTUAL_ECHO`), it fails `WP:CIRCULAR` regardless of opening-era Georgia Aquarium press materials. Editors on `Georgia Aquarium` should remove the *Amusing Planet* footnote and cite an independent pre-2007 *Atlanta Journal-Constitution* or official Georgia Aquarium founding history directly.
