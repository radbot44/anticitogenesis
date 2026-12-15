---
title: "Pierre Jaquet-Droz: The '40 Cams' Read-Only Memory Cross-Article Splice"
subtitle: "Born in a 2004 founding stub copied from a 2000 hobbyist homepage, Wikipedia's simplified '40 cams' ROM analogy returned via Messy Nessy Chic—spliced with Wikipedia's own Read-only memory lead"
caseId: "CASE-0026"
citoId: "CITO-10050"
ledgerSlug: "pierre-jaquet-droz-40-cams-rom-echo"
wikipediaArticle: "Pierre Jaquet-Droz"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 14.09
pubDate: 2026-12-14
author: "Joshua Callahan"
summary: "Horologically, Pierre Jaquet-Droz's 1774 automaton The Writer uses 120 steel cams (three stacked sets of 40 controlling X, Y, and Z pen pressure) paired with a 40-letter wheel. Wikipedia's unsourced January 2004 founding stub lifted a simplified '40 cams... read only program' line from a 2000 fan page; fourteen years later, Messy Nessy Chic spliced that line directly with the lead sentence of Wikipedia's Read-only memory article and was cited back onto Pierre Jaquet-Droz in October 2022."
---

## Forensic Overview

Deep archival checks occasionally expose **two** layers of provenance at once. When Blind Red-Team sweeps pushed past `Pierre Jaquet-Droz`'s January 2004 Wikipedia birth (`oldid=2203027`), they caught the founding typo `"Charles Babage"` in a [2000 hobbyist fan page](https://web.archive.org/web/20001008191436/http://www.delectra.com:80/jporter/jspMDA.html)—ruling out pure Wikipedia invention. Yet *Messy Nessy Chic*'s February 2018 blog post betrayed direct reliance on English Wikipedia via an unmistakable two-tab splice: it glued `Pierre Jaquet-Droz`'s `"40 cams that represent the read-only programme"` straight onto the opening definition of Wikipedia's `Read-only memory` article.

## Step-by-Step Chain of Custody

1. **January 21, 2004 (`T0`, `oldid=2203027`)**: The founding revision of `Pierre Jaquet-Droz` imported unattributed prose from Julie S. Porter's 2000 fan page (including her single-`b` `"Charles Babage"` typo and her compression of the automaton's three 40-cam stacks into `"40 cams"`):
   > *"The Writer has an input device to set tabs that form a programmable memory, 40 cams that represents the read only program, and a quill pen for output. The work work of Pierre Jacquet-Droz predates that of Charles Babage by decades."*
2. **February 21, 2018 (`T1`, 14.09 years after `T0`)**: *Messy Nessy Chic* published `"The Boy Robot of 1774"`. While rewriting `oldid=822484007` (`"40 cams that represent the read-only programme"`), the writer clicked over to Wikipedia's `Read-only memory` lead (`oldid=826702639`: *"so it is mainly used to store firmware... or application software"*) and stitched both Wikipedia tabs into a single sentence:
   > *"In order to write any words, letter by letter over four lines, it uses an extraordinary system of 40 rotating cams that essentially work like a Read-only (ROM) data storage, mainly still used to store firmware or application software on computers today."*
3. **October 29, 2022 (`T2`, `oldid=1118831977`, +1,710 days)**: Nearly nineteen years after the founding stub, an editor pasted *Messy Nessy Chic* (complete with newsletter tracking parameters) at the end of the 2004 paragraph, where it remains the sole footnote today (`oldid=1391154100`).

## Red-Team Prior-Art Verification

Standard horological studies of the Neuchâtel automata—led by Alfred Chapuis and Edmond Droz's *Automata: A Historical and Technological Study* (1958)—document that *The Writer*'s character generator comprises **three stacked sets of 40 steel cams (120 cams total)** encoding X-axis, Y-axis, and Z-axis pen pressure for 40 character signs, read sequentially via a 40-slot programmable letter wheel. Citing Chapuis & Droz (1958) corrects both the cam count and the circular blog reference.
