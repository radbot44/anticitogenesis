---
title: "Reference #1 Is 'en.wikipedia.org/wiki/165_University_Avenue': How a 2011 Today I Found Out Post Anchored Palo Alto's 'Lucky Building' Tenant Roster—Including Post-2011 Startups"
subtitle: "Seven weeks after an uncited March 2011 snapshot of 165 University Avenue, Today I Found Out copied its 'Located near Stanford University... Logitech, Google, PayPal, Danger, Inc, Milo.com' lead while listing Wikipedia as Reference #1—and since December 2014 has anchored the entire tenant sentence"
caseId: "CASE-0171"
citoId: "CITO-10418"
ledgerSlug: "165-university-avenue-startup-incubator-tenant-roster-todayifoundout"
wikipediaArticle: "165 University Avenue"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 6.72
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 29)"
summary: "Created without inline footnotes on August 16, 2004, Wikipedia's 165 University Avenue article opened its second sentence on March 16, 2011 with 'Located near Stanford University, the building has served as an incubator for several noted Silicon Valley companies, including Logitech, Google, PayPal, Danger, Inc, Milo.com, eye IO and Yummly.' Seven weeks later (May 5, 2011), Today I Found Out published 'The \"Luckiest\" Building in Silicon Valley,' reproducing 'Located near Stanford University' and that exact five-company sequence while listing en.wikipedia.org/wiki/165_University_Avenue as its very first reference under 'Expand for References' (plus Danger_(company) and List_of_acquisitions_by_eBay). On December 2, 2014, an editor attached Today I Found Out to the tenant-roster sentence, where it remains live at HEAD—even after post-2011 startups and Whirlpool's 2017 buyout of Yummly were interpolated ahead of the 2011 footnote."
---

## Forensic Overview

Circular footnotes on living company-roster sentences compound over time in two ways: first, the external blog (`T1`) copies Wikipedia's uncited opening phrasing and ordered list while listing the same Wikipedia article as its `#1` reference; second, after the blog is wired onto the end of the roster (`T2`), years of subsequent edits insert newer companies and post-`T1` acquisitions *inside* the sentence ahead of the old footnote.

`165 University Avenue` (`pageid=904615`) was created on August 16, 2004 (`T0`) with zero inline `<ref>` tags (`Logitech`, `Google`, `PayPal`, `Danger`). By March 16, 2011 (`T1-1d`), still carrying zero inline `<ref>` citations, its second sentence read: `"Located near [[Stanford University]], the building has served as an [[Business incubator|incubator]] for several noted [[Silicon Valley]] companies, including [[Logitech]], [[Google]], [[PayPal]], [[Danger (company)|Danger, Inc]], [[Milo.com]], [[eye IO]] and [[Yummly]]."` Seven weeks later, on May 5, 2011 (`T1`), *Today I Found Out* published `"The 'Luckiest' Building in Silicon Valley,"` opening its second sentence with `"Located near Stanford University, 165 University Avenue..."` followed by `Logitech`, `Google`, `PayPal`, `Danger Inc.` (`acquired by Microsoft`), and `Milo.com` (`acquired by eBay`)—explicitly listing `en.wikipedia.org/wiki/165_University_Avenue` as the very first link in `Expand for References` alongside `en.wikipedia.org/wiki/Danger_(company)` and `List_of_acquisitions_by_eBay`. On December 2, 2014 (`T2`, **CASE-0171**), beneath `{{refimprove|date=June 2012}}`, an editor attached *Today I Found Out* to the tenant-roster sentence (simultaneously importing `(bought by Microsoft)` and `(bought by eBay)`), where it remains the sole end-of-sentence citation at `HEAD` ([November 2026 tenant list](https://en.wikipedia.org/w/index.php?oldid=1383599524)).

## Seven Years Without Inline Footnotes (`2004`–`2011`)

MediaWiki revision history shows the exact pre-`T1` lead:

1. **August 16, 2004 (`T0`)** ([oldid=5242350](https://en.wikipedia.org/w/index.php?oldid=5242350)): Created `165 University Avenue` with zero inline footnotes:
   > *"Located not far from `[[Stanford University]]` along a shopping corridor, the address 165 University Ave. in `[[Palo Alto, California]]` is an office that has been home to several successful startup companies during their formative years, including `[[Logitech]]`, `[[Google]]`, `[[PayPal]]`, and Danger (makers of the `[[Danger Hiptop]]`)."*
2. **March 16, 2011 (`T1-1d`)** ([oldid=419194589](https://en.wikipedia.org/w/index.php?oldid=419194589)): Seven weeks before `T1`, still carrying zero inline `<ref>` citations:
   > *"Located near `[[Stanford University]]`, the building has served as an `[[Business incubator|incubator]]` for several noted `[[Silicon Valley]]` companies, including `[[Logitech]]`, `[[Google]]`, `[[PayPal]]`, `[[Danger (company)|Danger, Inc]]`, `[[Milo.com]]`, `[[eye IO]]` and `[[Yummly]]`."*

## Three Wikipedia Links in *Today I Found Out* (`T1`) and 2014 Lead Footnote (`T2`)

On May 5, 2011 (`article:published_time: 2011-05-05T14:00:53+00:00`), *Today I Found Out* published [The "Luckiest" Building in Silicon Valley](https://www.todayifoundout.com/index.php/2011/05/the-luckiest-building-in-silicon-valley/):

> *"Located near Stanford University, 165 University Avenue has seen a surprising number of highly successful startups come through its doors in very recent history. The first famous tenant was Logitech, a now world famous producer of computer input devices. Then one after another came Google, PayPal, the mobile phones developer Danger Inc., and the shopping service Milo.com. ... Danger Inc. was acquired by Microsoft in 2008 for a rumored half a billion dollars and Milo.com was acquired by eBay in 2010 for a cool $75 million."*

In the HTML's `Expand for References` block, link `#1` is `en.wikipedia.org/wiki/165_University_Avenue`, link `#4` is `en.wikipedia.org/wiki/Danger_(company)`, and link `#5` is `en.wikipedia.org/wiki/List_of_acquisitions_by_eBay`. On December 2, 2014 (`T2`, [diff=636280848](https://en.wikipedia.org/w/index.php?diff=636280848&oldid=615437330), edit summary: `clean up`), an editor wired *Today I Found Out* onto the tenant list while importing `(bought by Microsoft)` and `(bought by eBay)`. Over the ensuing decade, editors interpolated `BridgeBio Pharma` (founded 2015), `BetterWorks` (founded 2013), and `Yummly (bought by Whirlpool)` (acquired May 2017) ahead of that same May 2011 *Today I Found Out* citation.

## Blind Red-Team Audit & Live Status

Early tenants of 165 University Avenue (`Logitech`, `Google`, `PayPal`, `Danger`, and `Milo.com`) were independently profiled in Stefanie Olsen's October 4, 2002 *CNET News.com* feature, Miguel Helft's September 14, 2007 *New York Times* article (`"Rental Building's Good Karma Nurtures Success"`), and *BBC News*'s August 12, 2010 profile (`CIRCULAR_TEXTUAL_ECHO`). Because *Today I Found Out* explicitly cites `en.wikipedia.org/wiki/165_University_Avenue` as its primary reference—and cannot possibly verify post-2011 tenants or Whirlpool's 2017 acquisition of Yummly at `HEAD` ([oldid=1383599524](https://en.wikipedia.org/w/index.php?oldid=1383599524))—editors should remove *Today I Found Out* (`WP:CIRCULAR`) and cite Helft's 2007 *New York Times* report alongside dedicated post-2015 sources for BridgeBio Pharma, BetterWorks, and Yummly.
