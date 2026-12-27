---
title: "Clicking [[Marvin Benard]] and Skimming the Subheadings: How a 'Three MLB Teams' Misread Proves Maurice Benard's TVOvermind Citation Came From Wikipedia"
subtitle: "Unsourced on Maurice Benard from February 2006 to May 2019, the 'His cousin, Marvin Benard, played professional baseball' sentence was copied by TVOvermind—complete with a false Blue Jays / White Sox MLB claim misread from Marvin Benard's Wikipedia headings—and cited back 44 days later"
caseId: "CASE-0160"
citoId: "CITO-10390"
ledgerSlug: "maurice-benard-cousin-marvin-benard-three-mlb-teams-tvovermind"
wikipediaArticle: "Maurice Benard"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 13.24
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 27)"
summary: "On February 12, 2006, an editor added the unsourced sentence 'His cousin, [[Marvin Benard]], plays professional baseball' to Maurice Benard. Thirteen years later, on May 12, 2019, TVOvermind copied that sentence and followed the [[Marvin Benard]] wikilink—misreading Marvin Benard's three Wikipedia section headings (San Francisco Giants plus minor-league/spring-training stints with the Chicago White Sox and Toronto Blue Jays) as 'played major league baseball for three teams: the Blue Jays, the White Sox, and the Giants.' Forty-four days later, on June 25, 2019, an editor attached TVOvermind back onto Maurice Benard, where it remains live at HEAD."
---

## Forensic Overview

When an unsourced Wikipedia sentence is only seven words long (`"His cousin, Marvin Benard, played professional baseball"`), proving circularity beyond coincidence often hinges on a **hyperlink-traversal scar**: the external listicle writer clicks the blue wikilink inside Wikipedia's sentence (`[[Marvin Benard]]`), skims the linked Wikipedia page's table of contents without reading the body prose, and bakes a factual error from those section headings into `T1`—right before Wikipedia cites `T1` back onto the original biography (`T2`).

On `Maurice Benard` (`pageid=762651`), an editor added `"His cousin, [[Marvin Benard]], plays professional baseball"` without citation on February 12, 2006 (`T0`). After sitting unsourced for over thirteen years (`T1-1d` on May 7, 2019), *TVOvermind* published a five-fact listicle on May 12, 2019 (`T1`, at a URL misspelling *General Hospital* as `general-hopsitals`) stating: *"His cousin, Marvin Benard, played major league baseball for three teams: the Blue Jays, the White Sox, and the Giants."* In fact, Marvin Benard played **every single game** of his nine-year Major League Baseball career for the San Francisco Giants (`1995–2003`)—but on May 7, 2019 ([oldid=894532810](https://en.wikipedia.org/w/index.php?oldid=894532810)), Wikipedia's `Marvin Benard` biography divided his `Professional career` section into three subheadings (`San Francisco Giants (1995–2003)`, `Chicago White Sox` [released in spring training], and `Toronto Blue Jays` [Triple-A Syracuse]). Forty-four days later, on June 25, 2019 (`T2`, **CASE-0160**), an editor wired *TVOvermind* onto `Maurice Benard`'s cousin sentence, where it remains live at `HEAD` ([oldid=1363132426](https://en.wikipedia.org/w/index.php?oldid=1363132426)).

## Thirteen Years Unsourced on Wikipedia (`2006`–`2019`)

MediaWiki revision history documents the unsourced seven-word sentence from `T0` to `T1-1d`:

1. **February 12, 2006 (`T0`)** ([diff=39306386](https://en.wikipedia.org/w/index.php?diff=39306386&oldid=38271078)): Added unsourced under `==Personal life==`:
   > *"His cousin, Marvin Benard, plays professional baseball."*
2. **May 7, 2019 (`T1-1d`)** ([oldid=895886454](https://en.wikipedia.org/w/index.php?oldid=895886454)): Five days before `T1`, updated only in verb tense and still completely unsourced:
   > *"His cousin, Marvin Benard, played professional baseball."*

## Subheading-Skim Error in *TVOvermind* (`T1`) and 44-Day Return (`T2`)

On May 12, 2019 (`datePublished: 2019-05-12T11:00:11-04:00`), Tiffany Raiford published [Maurice Benard: 5 Fascinating Facts About the Emmy-Winning General Hospital Star](https://www.tvovermind.com/fun-facts-about-general-hopsitals-emmy-winning-maurice-benard/), copying `Maurice Benard`'s opening clause and misreading `Marvin Benard`'s three Wikipedia subheadings ([oldid=894532810](https://en.wikipedia.org/w/index.php?oldid=894532810)) as Major League rosters:

> *"His cousin, Marvin Benard, played major league baseball for three teams: the Blue Jays, the White Sox, and the Giants."*

On June 25, 2019 ([diff=903370926](https://en.wikipedia.org/w/index.php?diff=903370926&oldid=903370872)), an editor attached *TVOvermind* directly to `"His cousin, Marvin Benard, played professional baseball."`

## Blind Red-Team Audit & Live Status

Pre-`2006` sports reporting independently confirms that actor Maurice Benard and Giants outfielder Marvin Benard are genuine cousins (`CIRCULAR_TEXTUAL_ECHO`): Henry Schulman's November 23, 2003 *San Francisco Chronicle* (*SFGate*) report on shortstop Rich Aurilia's *General Hospital* cameo explicitly notes, *"The Emmy-award winning actor who plays Sonny Corinthos is Maurice Benard, cousin of Aurilia's former teammate Marvin."* Because *TVOvermind* is a Wikipedia-derived listicle carrying a false MLB team count and remains live at `HEAD` ([oldid=1363132426](https://en.wikipedia.org/w/index.php?oldid=1363132426)), editors should replace *TVOvermind* with the November 23, 2003 *San Francisco Chronicle* article.
