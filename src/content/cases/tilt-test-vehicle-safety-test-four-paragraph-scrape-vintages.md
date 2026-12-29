---
title: "149 Matching 10-Grams: How Vintage Everyday Scraped Wikipedia's Entire 196-Word Tilt-Test Stub and Returned as Its Opening Reference"
subtitle: "Fifteen years after Tilt test (vehicle safety test) launched with three unsourced definition paragraphs, Vintage Everyday pasted the entire 196-word Wikipedia article above archival bus photos—and in November 2025 Wikipedia cited Vintage Everyday back onto its own lead"
caseId: "CASE-0179"
citoId: "CITO-10443"
ledgerSlug: "tilt-test-vehicle-safety-test-four-paragraph-scrape-vintages"
wikipediaArticle: "Tilt test (vehicle safety test)"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 15.54
pubDate: "2026-12-29"
author: "Anticitogenesis Forensic Pipeline (Wave 31)"
summary: "Created on December 10, 2007, Wikipedia's Tilt test (vehicle safety test) stub contained three unsourced paragraphs defining government vehicle tilt testing, centre-of-gravity assessment, and movable tilt platforms (tagged {refimprove|date=July 2018}). On June 24, 2023, Vintage Everyday copied all four paragraphs of the 196-word Wikipedia article verbatim (153 matching 6-grams / 149 matching 10-grams). On November 24, 2025, an editor attached Vintage Everyday back onto the article (<ref name=':0'>), where it now backs both the unsourced-at-birth opening sentence and the UK double-decker bus section at HEAD."
---

## Forensic Overview

Short technical stubs on Wikipedia (`< 250` words) are uniquely vulnerable to full-article mirror citogenesis: an aggregator blog searching for caption background copies the entire stub from first word to last (`T1`), achieving near-total n-gram identity with Wikipedia's unreferenced prose (`T0`), and years later a well-meaning editor clearing a `{refimprove}` banner cites the blog because every technical clause in the stub appears "confirmed" in one place (`T2`).

On `Tilt test (vehicle safety test)` (`pageid=14642717`), the December 10, 2007 founding revision (`T0`) introduced three completely unsourced paragraphs defining vehicle certification tilt testing (`"certain government vehicle certification bodies require new vehicle designs to pass..."`, `"laden or unladen state, i.e. with or without passengers or freight"`, `"notional direction of the side of the vehicle, on a movable platform"`), followed by a fourth paragraph citing a 1990 UK Parliament *Hansard* entry on 28-degree double-decker bus tests. By June 2022 (`T1-1d`), the 196-word stub carried `{refimprove|date=July 2018}` with its first three paragraphs still completely unsourced. On June 24, 2023 (`T1`), *Vintage Everyday* (`vintag.es`) pasted all four paragraphs of `oldid=1094295023` word-for-word (**153 matching 6-grams / 149 matching 10-grams**). On November 24, 2025 (`T2`, **CASE-0179**), an editor wired *Vintage Everyday* onto the article as `<ref name=":0">`, and subsequent edits reused `<ref name=":0" />` directly on the unsourced-at-birth opening sentence, where both footnotes remain live at `HEAD` ([oldid=1383574843](https://en.wikipedia.org/w/index.php?oldid=1383574843)).

## Fifteen Years of Unreferenced Technical Prose (`2007`–`2022`)

MediaWiki revision snapshots confirm that paragraphs 1–3 originated unsourced on Wikipedia:

1. **December 10, 2007 (`T0`)** ([oldid=176980272](https://en.wikipedia.org/w/index.php?oldid=176980272), edit summary: `new article`): Created with zero footnotes on its first three paragraphs:
   > *"The '''Tilt test''' is a type of safety test that certain government vehicle certification bodies require new vehicle designs to pass before being allowed on the road. The test is an assessment of the [[weight distribution]] and hence the position of the [[centre of gravity]] of the vehicle, and can be carried out in a laden or unladen state, i.e. with or without passengers or freight."*
2. **June 21, 2022 (`T1-1d`)** ([oldid=1094295023](https://en.wikipedia.org/w/index.php?oldid=1094295023)): Tagged `{refimprove|date=July 2018}`, reading `"before being allowed on the road or rail track"`—an exact three-word addition (`"or rail track"`) later reproduced verbatim by *Vintage Everyday*.

## 153-Six-Gram Verbatim Copy on *Vintage Everyday* (`T1`) and Dual Footnote Reuse (`T2`)

On June 24, 2023, *Vintage Everyday* published [These Amazing "Tilt Test" Photos From the Past Prove That Double-Decker Buses Were Safe and Not a Tipping Hazard](https://www.vintag.es/2023/06/double-decker-tilt-test.html), pasting all four paragraphs of `oldid=1094295023` verbatim:

> *"The tilt test is a type of safety test that certain government vehicle certification bodies require new vehicle designs to pass before being allowed on the road or rail track. The test is an assessment of the weight distribution and hence the position of the centre of gravity of the vehicle, and can be carried out in a laden or unladen state, i.e. with or without passengers or freight."*

On November 24, 2025 ([diff=1323954005](https://en.wikipedia.org/w/index.php?diff=1323954005&oldid=1094295023), edit summary: `Edited text and added source.`), an editor introduced `<ref name=":0">` pointing to *Vintage Everyday*, which was then reused (`<ref name=":0" />`) on the lead definition sentence alongside a Formula SAE rulebook link.

## Blind Red-Team Audit & Remediation

While UK double-decker bus stability tests at 28 degrees from vertical are well-attested in UK Parliamentary *Hansard* (June 5, 1990) and [London Bus Museum archival bulletins](https://www.londonbusmuseum.com/wp-content/uploads/2021/12/Issue-10-Autumn-1995.pdf) (`CIRCULAR_TEXTUAL_ECHO`), *Vintage Everyday*'s text is a 100% derivative copy of Wikipedia's 2022 revision. Editors on `Tilt test (vehicle safety test)` should delete `<ref name=":0">` from both the lead and UK sections and cite UNECE Regulation No. 107 / UK Public Service Vehicles (Conditions of Fitness) Regulations directly.
