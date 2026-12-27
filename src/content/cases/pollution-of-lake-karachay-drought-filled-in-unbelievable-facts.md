---
title: "'[sources:wikipedia, dailymail]': How Sister Page Lake Karachay Echoed Through Unbelievable Facts Onto Pollution of Lake Karachay"
subtitle: "Ninety-three days after an unsourced 'now appears to have been completely filled in' update on Lake Karachay, Unbelievable Facts copied Wikipedia's paragraph with an explicit '[sources:wikipedia]' tag—only to be cited back onto sister article Pollution of Lake Karachay in June 2019"
caseId: "CASE-0157"
citoId: "CITO-10379"
ledgerSlug: "pollution-of-lake-karachay-drought-filled-in-unbelievable-facts"
wikipediaArticle: "Pollution of Lake Karachay"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 0.25
pubDate: "2026-12-26"
author: "Anticitogenesis Forensic Pipeline (Wave 26)"
summary: "On August 20, 2016, an editor appended an unsourced sentence to Lake Karachay observing that 'In more recent satellite images, the lake now appears to have been completely filled in,' directly following Wikipedia's summary of the drought, windborne radioactive dust, and 10,000 hollow concrete blocks. Ninety-three days later, on November 21, 2016, Unbelievable Facts copied that entire paragraph and appended the explicit credit '[sources:wikipedia, dailymail]'. On June 22, 2019, an editor cited Unbelievable Facts onto sister article Pollution of Lake Karachay, where it still anchors the infilling decision sentence at HEAD."
---

## Forensic Overview

Cross-page (*sister-article*) circular reporting occurs when a parent Wikipedia article (`Lake Karachay`) is scraped by a viral listicle site that openly prints `[sources:wikipedia]` at the bottom of its paragraph (`T0` → `T1`), and a Wikipedia editor working on a spin-off sub-article (`Pollution of Lake Karachay`) cites that viral post as an independent external reference (`T2`).

On sister article `Lake Karachay` (`pageid=3532030`), an editor added an unsourced status sentence on August 20, 2016 (`T0`) stating that `"the lake now appears to have been completely filled in"`, immediately following the article's account of a regional drought, wind-dispersed radioactive dust, and `10,000 hollow concrete blocks`. Ninety-three days later, on November 21, 2016 (`T1`), *Unbelievable Facts* published `"Lake Karachay, The most polluted spot on Earth,"` lifting every clause in sequence (`0.5` to `0.15 square km by the end of 1993` → `In 1968, the area experienced a drought` → `185 PBq` → `half a million people` → `1978 and 1986` → `10,000 hollow concrete blocks to prevent the sediments from shifting` → `The lake now looks completely filled in`) and closing with the literal bracketed tag **`[sources:wikipedia, dailymail]`**. On June 22, 2019 (`T2`, **CASE-0157**), an editor added a drought-and-infilling summary to `Pollution of Lake Karachay` (`pageid=41240661`) citing *Unbelievable Facts*, where it remains live at `HEAD` ([oldid=1354475370](https://en.wikipedia.org/w/index.php?oldid=1354475370)).

## Sister-Article Origin on `Lake Karachay` (`August`–`November 2016`)

MediaWiki revision diffs on `Lake Karachay` document the exact source text copied at `T1`:

1. **August 20, 2016 (`T0` on `Lake Karachay`)** ([diff=735443820](https://en.wikipedia.org/w/index.php?diff=735443820&oldid=723209731), edit summary: `Updated the status of the lake, which now appears to have been completely filled in.`): Appended unsourced at the end of the drought/concrete-block paragraph:
   > *"In 1968, following a drought in the region, the wind carried 185 PBq (5 MCi) of radioactive dust away from the dried area of the lake, irradiating half a million people. Between 1978 and 1986, the lake was filled with almost 10,000 hollow concrete blocks to prevent sediments from shifting. In more recent satellite images, the lake now appears to have been completely filled in."*
2. **November 9, 2016 (`T1-1d` on `Lake Karachay`)** ([oldid=748599494](https://en.wikipedia.org/w/index.php?oldid=748599494)): Twelve days before `T1`, reading `"In some recent satellite images, the lake appears to have been completely filled in, with no visible water remaining"` (backed only by a raw Google Maps coordinate pin).

## Explicit `[sources:wikipedia]` Credit in *Unbelievable Facts* (`T1`) and Cross-Page Return (`T2`)

On November 21, 2016 (`datePublished: 2016-11-21T18:41:57+00:00`), [Lake Karachay, The most polluted spot on Earth](https://www.unbelievable-facts.com/2016/11/lake-karachay.html) on *Unbelievable Facts* reproduced `Lake Karachay`'s paragraph—including Wikipedia's `"1968"` drought year (primary nuclear literature dates the Mayak drought to spring **1967**)—and explicitly credited Wikipedia inline:

> *"In 1968, the area experienced a drought, which caused the dust from the dried lake with 185 PBq to be carried by the wind affecting half a million people. So, between 1978 and 1986, Russian engineers have gradually filled the lake with concrete blocks to prevent airborne contamination. They used over 10,000 hollow concrete blocks to prevent the sediments from shifting. The lake now looks completely filled in with concrete, though still hazardous. [sources:wikipedia, dailymail]"*

On June 22, 2019 ([diff=902918553](https://en.wikipedia.org/w/index.php?diff=902918553&oldid=902358316), edit summary: `/* History */`), an editor introduced the drought-to-infilling sentence onto `Pollution of Lake Karachay` citing *Unbelievable Facts* as its sole reference.

## Blind Red-Team Audit & Live Status

Primary nuclear-safety assessments—including Thomas B. Cochran and Robert S. Norris's reporting summarized in the Institute for Energy and Environmental Research monograph [Plutonium: Deadly Gold of the Nuclear Age](https://ieer.org/wp/wp-content/uploads/1992/06/PlutoniumDeadlyGold.pdf) (June 1992) and Russian Mayak Production Association engineering reports—document the **1967** drought dispersion event and the multi-decade concrete-block capping completed in November 2015 (`CIRCULAR_TEXTUAL_ECHO`). Because *Unbelievable Facts* explicitly acknowledges `wikipedia` as its source and remains live on `Pollution of Lake Karachay` at `HEAD` ([oldid=1354475370](https://en.wikipedia.org/w/index.php?oldid=1354475370)), editors should replace *Unbelievable Facts* with Cochran & Norris (1992) and peer-reviewed Mayak remediation studies.
