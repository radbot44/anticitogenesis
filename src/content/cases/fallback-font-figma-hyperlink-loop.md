---
title: "Fallback Font: The Direct-Hyperlink Circular Loop"
subtitle: "A Figma Blog essay explicitly linked to Wikipedia's lead definition, then became Wikipedia's citation for that same sentence"
caseId: "CASE-0070"
citoId: "CITO-10138"
ledgerSlug: "fallback-font-figma-hyperlink-loop"
wikipediaArticle: "Fallback font"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 12.13
pubDate: "2026-12-18"
author: "Anticitogenesis Forensic Pipeline (Wave 10)"
summary: "Wikipedia's 2008 unsourced lead definition of 'fallback font' as a catch-all pan-Unicode reserve typeface was explicitly hyperlinked in Marcin Wichary's 2020 Figma Blog essay 'When fonts fail' and cited back onto the exact lead sentence in February 2021."
---

## Forensic Overview

While the phrase *"fallback font"* existed prior to 2008 in CSS and Unicode font-substitution chains (e.g., i18nguy 2003; W3C WCAG 2.0 drafts 2005), English Wikipedia narrowed the term in 2005 (`revid=27719698`) and refined it on August 12, 2008 (`revid=231522029`) to *"a reserve typeface containing symbols for as many Unicode characters as possible."* Twelve years later, a Figma Blog post explicitly hyperlinked to Wikipedia's article for that concept—and Wikipedia subsequently cited the Figma post back onto its own lead sentence.

## Chronology (T0 -> T1 -> T2)

- **T0 (2008-08-12, `revid=231522029`)**: Unsourced refinement of the lead to *"as many Unicode characters as possible"* (zero citations).
- **T1-1d (2020-07-15, `revid=967770038`)**: Lead sentence remained uncited.
- **T1 (2020-09-29)**: Marcin Wichary published *"When fonts fail"* on the Figma Blog, directly hyperlinking the words *"fallback fonts"* to Wikipedia's `Fallback font` article.
- **T2 (2021-02-05, `revid=1004939835`)**: Wikipedia attached the Figma Blog post directly to the lead sentence as its supporting citation.

## Red-Team Verification & Current Status

Because the underlying term predates 2008 in technical typography, this case is classified as a monograph-grade **CIRCULAR_TEXTUAL_ECHO**. At current HEAD (`revid=1390714583`, December 10, 2026), the Figma citation remains live under `{{Circular reporting|date=November 2026}}`.
