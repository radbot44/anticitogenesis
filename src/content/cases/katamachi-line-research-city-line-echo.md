---
title: "Katamachi Line: Self-Disclosed Wikipedia Mirror Echo (18.22-Year Lag)"
subtitle: "Japan Rail Atlas credited English and Japanese Wikipedia verbatim—and was wired back onto the Katamachi Line article 15 days later"
caseId: "CASE-0066"
citoId: "CITO-10134"
ledgerSlug: "katamachi-line-research-city-line-echo"
wikipediaArticle: "Katamachi Line"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 18.22
pubDate: 2026-12-17
author: "Anticitogenesis Forensic Desk (Wave 9)"
summary: "Eighteen years after Wikipedia introduced the unsourced gloss 'literally \"Research City Line\"' (July 2008), Japan Rail Atlas lifted the sentence verbatim, explicitly credited Wikipedia and Wikidata in its footer, and was cited back onto Wikipedia 15 days later."
---

## Forensic Overview

On **July 26, 2008** (`T0`, `revid=228000953`), an unsourced edit to Wikipedia's [Katamachi Line](https://en.wikipedia.org/w/index.php?diff=228000953&oldid=216424258) article rewrote the nickname gloss from `"Science City Line"` to:

> "The common name "Gakkentoshi Line", literally "Research City Line", comes from the Kansai Science City, which is located along the line around the border of Osaka and Nara prefectures."

Eighteen years later, on **October 16, 2026**, [Japan Rail Atlas](https://japanrailatlas.com/lines/gakkentoshi-line) reproduced that exact phrasing and explicitly disclosed its sources in the page footer:

> "Sources: Wikipedia (English), Wikipedia (日本語), Wikidata (Q1073379)" — *"written from Wikipedia and Wikidata sources listed on each page."*

Fifteen days later, on **October 31, 2026** (`T2`, `revid=1383040902`), the Japan Rail Atlas URL was attached directly to the `Kyōbashi Station in Osaka` clause and flagged inline with `{{Circular reporting|reason=Website cites wikipedia as a source and wording is similar|date=October 2026}}`.

## Red-Team Verification & Verdict Rationale

- **Verdict Rationale:** Classified as `CIRCULAR_TEXTUAL_ECHO` because the underlying railway geography (Kizu–Kyōbashi termini and Kansai Science City nickname) is uncontested real-world fact already present in `parentid=216424258`, while `T1` is an explicit Wikipedia/Wikidata derivative mirroring Wikipedia's exact English gloss.
- **Remediation:** Replace the self-referential citation with a primary JR West or MLIT timetable/history reference.
