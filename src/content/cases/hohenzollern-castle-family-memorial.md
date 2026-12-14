---
title: "Hohenzollern Castle: The Self-Tagged 'Family Memorial' Lead Echo"
subtitle: "How a lead phrase tagged [citation needed] at the moment of its 2015 creation was copied verbatim by All That's Interesting and cited back seven years later"
caseId: "CASE-0016"
citoId: "CITO-10033"
ledgerSlug: "hohenzollern-castle-family-memorial"
wikipediaArticle: "Hohenzollern Castle"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 5.73
pubDate: 2026-12-14
author: "Joshua Callahan"
summary: "On June 28, 2015, a Wikipedia copyeditor merged an unsourced 2007 body phrase into the lead of Hohenzollern Castle—writing 'was built between 1846 and 1867 as a family memorial{{cn}}' alongside 'Hohenzollern scion.' In March 2021 All That's Interesting copied both phrases verbatim (despite linking to the castle's official site, which dates construction to 1850 and uses neither term), and in August 2022 Wikipedia cited All That's Interesting to delete the seven-year-old tag."
---

## Forensic Overview

**CASE-0016 (`Hohenzollern Castle`)** demonstrates how external travel listicles cite primary institutional websites as window dressing while copying their actual wording and dates from an English Wikipedia sentence visibly carrying `{{citation needed}}`.

## Step-by-Step Chain of Custody

1. **June 28, 2015 (`T0`, `oldid=669027278`, building on an unsourced body sentence from February 18, 2007, `oldid=109033336`, and `oldid=669024559` 38 minutes earlier)**: Tightening the lead of `Hohenzollern Castle`, an editor fused two sentences and immediately flagged their own wording with `{{cn}}`:
   > *"The final castle was built between 1846 and 1867 as a family memorial{{cn}} by King Frederick William IV of Prussia."*
   By `T1-1d` (`oldid=1002103047`), the lead read: *"The third, and current, castle was built between 1846 and 1867 as a family memorial{{citation needed|date=June 2015}} by Hohenzollern scion King Frederick William IV of Prussia."*
2. **March 22, 2021 (`T1`, 5.73 years after `T0`)**: *All That's Interesting* published an illustrated feature on Hohenzollern Castle. Even though the author hyperlinked `burg-hohenzollern.com/castle-history.html` (which dates construction `1850–1867` and calls the castle `Stammsitz` / `"ancestral seat"`, never `"family memorial"` or `"scion"`), the article copied Wikipedia's exact nine-word `{{citation needed}}` sequence in its photo caption, lifted `"Hohenzollern scion"`, and paraphrased ten consecutive historical beats from `oldid=1002103047`:
   > *"The present structure was built between 1846 and 1867 as a family memorial. ... Then, Hohenzollern scion Crown-Prince Frederick William IV of Prussia built the castle that currently stands on Hohenzollern Burg."*
3. **August 8, 2022 (`T2`, `oldid=1103220362`, +504 days)**: An editor deleted `{{citation needed|date=June 2015}}` and pasted *All That's Interesting* in its place (`oldid=1390137522`).

## Red-Team Prior-Art Verification

German architectural histories and *ADAC* guidebooks independently describe Frederick William IV's neo-Gothic reconstruction (planned by Friedrich August Stüler from 1846, cornerstone laid 1850, completed 1867; cf. Herbert Gers, *Hohenzollern Castle*, 5th ed., 1984) as a dynastic *Familiendenkmal* rather than a royal residence—making the underlying concept authentic (`CIRCULAR_TEXTUAL_ECHO`) while *All That's Interesting* is a pure textual echo of `en.wikipedia`.
