---
title: "Seira Ryū: The 'kkryu' Cross-Wiki Translation Scar & CBR Echo"
subtitle: "How an unsourced Japanese-to-English Wikipedia translation mutated in a CBR listicle and looped back into the biography 88 days later"
caseId: "CASE-0060"
citoId: "CITO-10106"
ledgerSlug: "seira-ryu-kkryu-doujin-translation-scar"
wikipediaArticle: "Seira Ryū"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 2.88
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "English Wikipedia translated ja.wikipedia's biography of Seira Ryū in 2018 while dropping its 2004 Japanese drama CD citation; CBR paraphrased en.wikipedia's unsourced sequence in August 2021 (mutating 'doujin games, original drama CD' into 'dojinshi and video game projects') and was cited back onto the exact sentence 88 days later."
---

## Forensic Overview

On **September 15, 2018** (`T0`, revision `859672003`), English Wikipedia's biography of Chinese-born Japanese voice actress Seira Ryū absorbed an unsourced literal translation from Japanese Wikipedia (`劉セイラ`, [revision 69175815](https://ja.wikipedia.org/w/index.php?oldid=69175815)): *"Born in Beijing, she longed to become a voice actor from a young age, and in high school she participated in the creation of doujin games, original drama CD, etc. and participated in voice actress/singer-related activities under the name of 'kkryu'."* Although Japanese Wikipedia cited a 2004 drama CD website, English Wikipedia dropped the reference entirely.

## Timeline Reconstruction

- **T0 (Origin — 2018-09-15)**: Revision [859672003](https://en.wikipedia.org/w/index.php?title=Seira_Ry%C5%AB&diff=859672003&oldid=859670900) introduced the unsourced translation scar (`"doujin games, original drama CD, etc."`, `"under the name of 'kkryu'"`) into English Wikipedia.
- **T1-1d (Pre-Echo Snapshot — 2021-06-02)**: Revision `1026403046` kept the literal translation completely unsourced for **2.88 years**.
- **T1 (External Echo — 2021-08-02)**: Olivia Subero's [CBR listicle](https://www.cbr.com/anime-characters-non-japanese-voice-actors/) (*10 Anime Characters Not Voiced By Japanese Voice Actors*) paraphrased English Wikipedia's unsourced biographical sequence—Beijing birth, anime/voice-acting ambition, high school, `"kkryu"` handle—while mutating `"doujin games, original drama CD"` into `"dojinshi and video game projects"` and omitting drama CDs.
- **T2 (Circular Attachment — 2021-10-29)**: Revision [1052428539](https://en.wikipedia.org/w/index.php?title=Seira_Ry%C5%AB&diff=1052428539&oldid=1040654736) split the sentence and attached CBR's bare URL (`<ref name="CBR">`) directly onto the `"kkryu"` sentence **88 days** later. It remains live in HEAD (`revid 1365393983`, July 22, 2026).

## Red-Team Audit & Remediation

Blind Red-Team verification confirmed that Ryū's pre-debut `"kkryu"` doujin drama CD activity is substantively attested in pre-2018 Japanese sources (the 2004 *Bokura ni Katatsubasa o* drama CD site and 2008/2013 Japanese blog profiles), classifying this loop as a high-signal `CIRCULAR_TEXTUAL_ECHO` rather than invented folklore. Recommended remediation: replace the circular `CBR` listicle footnote with primary Japanese-language biographical or drama CD credits.
