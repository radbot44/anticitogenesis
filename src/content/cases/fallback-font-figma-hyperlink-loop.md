---
title: "When a fallback font definition points back to itself"
subtitle: "Figma sent readers to Wikipedia for an explanation. Wikipedia later sent them back to Figma."
caseId: "CASE-0070"
citoId: "CITO-10138"
ledgerSlug: "fallback-font-figma-hyperlink-loop"
wikipediaArticle: "Fallback font"
verdict: "TRAP_F_PARTIAL_OR_DRIFTED_REF"
lagYears: 12.13
pubDate: "2026-12-18"
author: "Anticitogenesis Forensic Pipeline (Wave 10)"
summary: "The two links form a loop, but the two definitions have different scopes. A catch-all at the end of a font chain need not promise any particular level of Unicode coverage."
---

## A definition and an example

[In August 2008](https://en.wikipedia.org/w/index.php?oldid=231522029), the Wikipedia lead described a reserve typeface containing symbols for as many Unicode characters as possible. [In July 2020](https://en.wikipedia.org/w/index.php?oldid=967770038), the sentence still had no footnote.

Marcin Wichary’s September 2020 Figma essay [*When fonts fall*](https://www.figma.com/blog/when-fonts-fall/) explains how a catch-all font can sit at the end of a fallback chain. The words “fallback fonts” link to Wikipedia. A [January 2021 capture](https://web.archive.org/web/20210128031412/https://www.figma.com/blog/when-fonts-fall/) preserves that link before Wikipedia cited the essay.

## The limit of the link

[The February 2021 edit](https://en.wikipedia.org/w/index.php?oldid=1004939835) attached the essay to the lead definition. Wichary explains where a font fits in a sequence. Wikipedia also says how many characters the designer aims to cover. The reciprocal links are visible, but they do not establish who first proposed the broader definition.
