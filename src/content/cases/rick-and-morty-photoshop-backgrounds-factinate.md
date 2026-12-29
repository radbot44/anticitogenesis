---
title: "Rick and Morty: The 8-Year Factinate Listicle Loop Still Propping Up the Production Section"
subtitle: "How a June 2017 trivia listicle copied an unsourced Wikipedia sentence while leaving out the citation request and cleared that exact tag 62 days later"
caseId: "CASE-0099"
citoId: "CITO-10189"
ledgerSlug: "rick-and-morty-photoshop-backgrounds-factinate"
wikipediaArticle: "Rick and Morty"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 1.73
pubDate: "2026-12-20"
author: "Anticitogenesis Forensic Pipeline (Wave 14)"
summary: "An unsourced September 2015 edit to Rick and Morty specifying that 'background art for the show is done in Adobe Photoshop' alongside Toon Boom Harmony and After Effects was tagged {{citation needed}} in March 2017, copied near-verbatim by Factinate on June 7, 2017, and cited back on August 8, 2017 to remove the tag—remaining live and unflagged today."
---

## Forensic Overview

High-traffic pop-culture articles are particularly vulnerable to rapid `[citation needed]` listicle laundering: a trivia site scrapes an article's production section while a `{{citation needed}}` banner is actively displayed, and a well-meaning cleanup editor finds the fresh listicle via web search weeks later and uses it to remove the banner.

On September 13, 2015 (`oldid=680845071`), an editor expanded an unsourced software note in **Rick and Morty**'s Production section (which had previously echoed an August 2015 forum post mentioning Toon Boom Harmony and After Effects) by adding:

> *"The animation is done using [[Toon Boom Animation|Toon Boom Harmony]] with post production work done in [[Adobe After Effects]]. The background art for the show is done in [[Adobe Photoshop]]."*

In March 2017, Wikipedia editors flagged the unsourced paragraph with `{{citation needed|date=March 2017}}` (`oldid=781489809`). Less than three months later, on June 7, 2017, trivia site **Factinate** published *"Rickdiculous Rick and Morty facts"*, copying the Bardel Entertainment and three-software paragraph almost word-for-word—even introducing a clumsy splice typo (`"is of the show is done"`):

> *"The animation is of the show is done using Toon Boom Harmony, while background art for the show is done in Adobe Photoshop. Post production is done in Adobe After Effects."*

Sixty-two days later, on August 8, 2017 (`oldid=794475168`), an editor reordered the paragraph, attached Factinate's URL, and deleted `{{citation needed|date=March 2017}}`. More than eight years later, the circular Factinate reference remains live and completely untagged on **Rick and Morty** (`oldid=1392420467`).

## Chronology (T0 -> T1-1d -> T1 -> T2)

- **T0 (2015-09-13, `oldid=680845071`)**: Adds unsourced *"with post production work done in [[Adobe After Effects]]. The background art for the show is done in [[Adobe Photoshop]]."*
- **T1-1d (2017-05-21, `oldid=781489809`)**: Carries active `{{citation needed|date=March 2017}}` on the exact three-tool sentence.
- **T1 (2017-06-07, +1.73 yrs)**: [*Factinate* (*"Rickdiculous Rick and Morty facts."*)](https://www.factinate.com/shareable/36-rickdiculous-rick-morty-fact-3/) reproduces the Bardel + Harmony + Photoshop + After Effects clauses near-verbatim.
- **T2 (2017-08-08, `oldid=794475168`, +62 days)**: Attaches Factinate to delete `{{citation needed|date=March 2017}}`; still live and untagged at `HEAD` (`oldid=1392420467`).

## Blind Red-Team Verification

- **Pre-T0 Practitioner Context (`CIRCULAR_TEXTUAL_ECHO`)**: August 2015 animation-forum notes predating `T0` already described Bardel Entertainment's Harmony/After Effects/Photoshop workflow, so the software stack itself is plausible industry fact rather than an invented hoax. Nonetheless, Factinate copied Wikipedia's exact unsourced wording and constitutes a circular trivia source under `WP:CIRCULAR`.
