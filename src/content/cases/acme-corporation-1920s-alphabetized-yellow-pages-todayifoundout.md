---
title: "Hidden Behind 'Expand for References': How Today I Found Out Cited Wikipedia's Acme Corporation Article and Became Its Own 1920s Yellow Pages Source"
subtitle: "Four years after Wikipedia added an unsourced 1920s 'alphabetized business telephone directories (such as the Yellow Pages)' paragraph, Today I Found Out linked en.wikipedia.org/wiki/Acme_Corporation in a collapsed footer—and was later wired back onto the same sentence"
caseId: "CASE-0164"
citoId: "CITO-10401"
ledgerSlug: "acme-corporation-1920s-alphabetized-yellow-pages-todayifoundout"
wikipediaArticle: "Acme Corporation"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 4.04
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 28)"
summary: "On March 12, 2009, an editor added an unsourced explanation to Acme Corporation stating that in the 1920s, categorized/alphabetized telephone directories such as the Yellow Pages popularized business names like Acme because they listed near the top and implied being the best. On March 25, 2013, Today I Found Out published 'The Origin of the Looney Tune's \"ACME\" Corporation Name,' explicitly linking en.wikipedia.org/wiki/Acme_Corporation inside its collapsed 'Expand for References' block while paraphrasing that exact 1920s Yellow Pages sentence. Wikipedia added Today I Found Out on September 21, 2020 and moved it directly onto the 1920s sentence on August 27, 2026, where it remains live at HEAD."
---

## Forensic Overview

Trivia explainers that tuck their bibliography behind a collapsed JavaScript toggle (`Expand for References`) create a recurring blind spot for Wikipedia patrollers: editors skimming the visible body copy see a confident historical narrative (`T1`), miss the hidden hyperlink pointing straight back to the same Wikipedia article, and attach the explainer as an independent secondary reference (`T2`).

On March 12, 2009 (`T0`), an editor added an unsourced paragraph to `Acme Corporation` (`pageid=51843`) attributing the proliferation of `"Acme"` company names to the 1920s rise of categorized/alphabetized telephone directories (`Yellow Pages`), noting that `"A name implying that its company was the best was so much the better."` Four years later, on March 25, 2013 (`T1`), *Today I Found Out* writer Nicola Quinn published `"The Origin of the Looney Tune's 'ACME' Corporation Name,"` paraphrasing every clause of Wikipedia's March 19, 2013 revision (`1920s` + `alphabetized phone books` + `like the Yellow Pages` + `top of the list` + `suggests superiority`) while explicitly linking `en.wikipedia.org/wiki/Acme_Corporation` inside the collapsed `Expand for References` list. On September 21, 2020 (`T2`, **CASE-0164**), an editor cited *Today I Found Out* on `Acme Corporation`, and on August 27, 2026 it was positioned directly on the `1920s` telephone-directories sentence, where it remains the sole citation at `HEAD` ([oldid=1392556742](https://en.wikipedia.org/w/index.php?oldid=1392556742)).

## Four Years of the Unsourced `1920s` Yellow Pages Explanation (`2009`–`2013`)

MediaWiki revision history traces the exact wording available six days before `T1`:

1. **March 12, 2009 (`T0`)** ([diff=276707174](https://en.wikipedia.org/w/index.php?diff=276707174&oldid=276706021)): Inserted an unsourced paragraph (twelve days before Peggy Stern's documentary *Chuck Jones: Memories of Childhood* premiered on Turner Classic Movies on March 24, 2009):
   > *"In the 1920s, when categorized business telephone directories (such as the `[[Yellow Pages]]`) began to be popular, business owners realized that businesses whose names began with 'A' would get listed at the beginnings of their categories. A name implying that its company was the best was so much the better. The result was a flood of businesses named Ace or Acme..."*
2. **March 19, 2013 (`T1-1d`)** ([oldid=545519830](https://en.wikipedia.org/w/index.php?oldid=545519830)): Six days before `T1`, tightened to:
   > *"The name Acme became popular for businesses by the 1920s, when `[[alphabetized]]` business telephone directories such as the `[[Yellow Pages]]` began to be widespread. There were a flood of businesses named Acme..."*

## Collapsed Wikipedia Attribution in *Today I Found Out* (`T1`) and Return Citation (`T2`)

On March 25, 2013 (`article:published_time: 2013-03-25T19:02:36+00:00`), Nicola Quinn's [The Origin of the Looney Tune's "ACME" Corporation Name](https://www.todayifoundout.com/index.php/2013/03/the-origin-of-the-looney-tunes-acme-name/) echoed Wikipedia's `1920s` + `alphabetized` + `Yellow Pages` + `"suggests superiority"` structure:

> *"In the 1920s alphabetized phone books – like the Yellow Pages – were growing in popularity, resulting in businesses re-branding under a different name in order to get to the top of the list and get seen by more people. ACME was a hugely popular choice for a name at the time, since the letters AC are close to the beginning of the alphabet and the definition of the word suggests superiority."*

Directly inside the HTML's collapsed `Expand for References` container, the very first link reads `ACME Corporation` (`en.wikipedia.org/wiki/Acme_Corporation`), alongside `Greater_Roadrunner` on English Wikipedia. Seven years later, on September 21, 2020 (`T2`, [diff=979567159](https://en.wikipedia.org/w/index.php?diff=979567159&oldid=967855889)), an editor pasted *Today I Found Out* into the lead (`ironic`), and on August 27, 2026 ([diff=1371624522](https://en.wikipedia.org/w/index.php?diff=1371624522&oldid=1371618003)), an editor moved it into `==Origin==` directly onto the `1920s` Yellow Pages sentence.

## Blind Red-Team Audit & Live Status

Animator Chuck Jones discussed choosing `"Acme"` because businesses used it to appear near the front of telephone directories in archival interviews compiled in Peggy Stern's documentary *Chuck Jones: Memories of Childhood* (premiered March 24, 2009 on TCM), and real-world `"Acme"` brand lines (such as Sears, Roebuck & Co.'s `"Acme"` anvils and Acme Markets, founded 1891–1917) predate the 1920s (`CIRCULAR_TEXTUAL_ECHO`). Because *Today I Found Out* explicitly cites `en.wikipedia.org/wiki/Acme_Corporation` as its reference and remains wired onto the `1920s` sentence at `HEAD` ([oldid=1392556742](https://en.wikipedia.org/w/index.php?oldid=1392556742)), editors should remove *Today I Found Out* (`WP:CIRCULAR`) and cite Peggy Stern's 2009 *Chuck Jones: Memories of Childhood* documentary or Kevin S. Sandler's *Reading the Rabbit: Explorations in Warner Bros. Animation* (Rutgers University Press, 1998) directly.
