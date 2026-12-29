---
title: "Little Wizards: From Polish Machine Translation to 'Check Menville' Back-Propagation"
subtitle: "A 2013 Google-Translated stub from pl:Mali czarodzieje echoed by CBR in 2017 and returned to Wikipedia with a creator name typo"
caseId: "CASE-0046"
citoId: "CITO-10079"
ledgerSlug: "little-wizards-polish-translation-check-menville"
wikipediaArticle: "Little Wizards"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 3.66
pubDate: 2026-12-15
author: "Joshua Callahan"
summary: "A 2013 Google-Translated stub on Little Wizards lifted from Polish Wikipedia (pl:Mali czarodzieje, introducing Polish spelling 'Renvick' and tense-clashing clause 'whose father, the former king is dead') was echoed by CBR in May 2017; citing CBR back in February 2018 source-laundered the plot and copied CBR's creator typo 'Check Menville' onto English Wikipedia."
---

## Forensic Overview

English Wikipedia's `Little Wizards` article originated in September 2013 as an unreferenced machine translation of Polish Wikipedia's `pl:Mali czarodzieje`, importing Polish dubbing orthography (`Renvick` for English `Renwick`) and broken syntax later smoothed into `'a young prince without a crown, whose father, the former king is dead'`. In May 2017, *Comic Book Resources (CBR)* lifted that synopsis while introducing a misspelling of co-creator Chuck Menville (`'Check Menville'`); nine months later, an edit citing *CBR* six times laundered the translated synopsis and copied `'Check Menville'` directly back into English Wikipedia.

## Chronological Bisection (`T0 -> T1 -> T2`)

- **`T0` (Unsourced Wikipedia Origin)**: Created unsourced at revision `571801151` (`2013-09-06T16:47:00Z`, https://en.wikipedia.org/w/index.php?oldid=571801151) with raw Polish-to-English machine-translation scars (`'whose King-Father is dead'`, `'He ordered her servants'`, `'explosion referring to life three monsters'`, `'Renvick'`), smoothed unsourced at `revid=681474562` (`2015-09-17`) into `'whose father, the former king is dead'` and still completely uncited at `T1-1d` (`revid=777791529`, `2017-04-29T08:22:49Z`).
- **`T1` (External Publication Echo)**: Published six days after `T1-1d` on `2017-05-05` by *CBR* in *'15 CLASSIC Cartoons Marvel SECRETLY Produced'* (https://www.cbr.com/15-cartoons-you-didnt-know-marvel-produced/), writing `'The show followed Dexter, a young prince whose father, the former King, is dead. When the evil Wizard Renvick stole the throne and proclaimed himself King...'` and crediting `'Len Janson and Check Menville'`.
- **`T2` (Circular Citation Attachment)**: [Revision 826056684](https://en.wikipedia.org/w/index.php?diff=826056684&oldid=prev) introduced the CBR reference and the spelling “Check Menville.” [Revision 826068113](https://en.wikipedia.org/w/index.php?diff=826068113&oldid=826056684) extended its use 93 minutes later, including the plot passage under investigation.

## Smoking-Gun Circular Tracer

The loop leaves an unmistakable bidirectional fingerprint: upstream, *CBR* shifted Wikipedia's synopsis into past tense (`followed`) while forgetting to shift Wikipedia's relative clause (`whose father, the former King, **is** dead`) and preserving Polish `Renvick`; downstream, `T2` copied *CBR*'s `'Check Menville'` typo straight back into `== Production ==` right underneath `'Chuck Menville'` in the lead.

## Blind Red-Team Archival Falsification

While *Little Wizards* (ABC, 1987–1988) is attested in 1987 *Washington Post* and *Los Angeles Times* television columns and a 2003 Big Cartoon DataBase entry (which spells the villain `Renwick`), line-by-line comparison with `pl:Mali czarodzieje` (`revid=35900834`, `2013-03-28`) proves `T0` translated `'ojciec-król umarł'` (`King-Father is dead`) and `'powołując do życia'` (`referring to life`) directly from Polish Wikipedia.

## Wikipedia Remediation Note

Correct `'Check Menville'` to `'Chuck Menville'` in `Little Wizards#Production` (`HEAD` `revid=1387231443`), replace the circular `<ref name='cbr0'/>` plot/production citations with contemporary 1987 *Los Angeles Times* / *Washington Post* coverage and Hal Erickson's *Television Cartoon Shows*, and verify antagonist spelling (`Renwick` vs. `Renvick`) against broadcast credits.
