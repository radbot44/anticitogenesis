---
title: "Kawa no Nagare no Yō ni: The NHK Poll Superlative & YouTube-Embed Loop"
subtitle: "How a 13-year-unreferenced Wikipedia superlative—paired with a 23x vote-count mistranslation—echoed through Tokyo Weekender and returned as an inline citation"
caseId: "CASE-0015"
citoId: "CITO-10032"
ledgerSlug: "kawa-no-nagare-greatest-japanese-song"
wikipediaArticle: "Kawa no Nagare no Yō ni"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 13.36
pubDate: 2026-12-14
author: "Joshua Callahan"
summary: "Carrying an {{unreferenced|date=May 2009}} banner for over 13 years, English Wikipedia's Kawa no Nagare no Yō ni article claimed the 1989 Hibari Misora single 'was voted the greatest Japanese song of all time during a national poll in 1997 by NHK, with more than 10 million votes.' In February 2022 Tokyo Weekender echoed the exact English superlative and embedded the sole YouTube video ID from Wikipedia's External links—and in November 2023 Wikipedia cited Tokyo Weekender back."
---

## Forensic Overview

**CASE-0015 (`Kawa no Nagare no Yō ni`)** pairs two classic cross-lingual markers: (1) a 15-word English superlative (`"it was voted the greatest Japanese song of all time [during/in] a national poll... by NHK"`) coupled with a **YouTube video-ID fingerprint (`d_Ns_B23LT0`)** copied from Wikipedia's `==External links==`, and (2) an exposed **23x vote-count mistranslation** (`437,518` actual votes inflated into `"with more than 10 million votes"` by misreading the NHK TV special's title).

## Step-by-Step Chain of Custody

1. **September 29, 2008 (`T0`, `oldid=241839426`; mirrored from `oldid=241833677` on `Hibari Misora` 28 minutes earlier)**: An editor rewrote the stub's opening paragraph without citations (flagged `{{unreferenced|date=May 2009}}` eight months later):
   > *"It was voted the greatest Japanese song of all time during a national poll in 1997 by NHK, with more than 10 million votes."*
   By `T1-1d` (`oldid=1028097900`), the completely unfootnoted stub contained just one external link: `{{YouTube|d_Ns_B23LT0|Misora singing "Kawa no nagare no yō ni"}}`.
2. **February 7, 2022 (`T1`, 13.36 years after `T0`)**: *Tokyo Weekender* published `"Spotlight: Hibari Misora — The Queen of Enka"`, embedding that exact YouTube video (`watch?v=d_Ns_B23LT0`) immediately above `"Misora's Death and Legacy"` and reproducing Wikipedia's superlative (converting `1997 - 1989` into `"Eight years after her death"`):
   > *"Eight years after her death, it was voted the greatest Japanese song of all time in a national poll by NHK."*
3. **November 24, 2023 (`T2`, `oldid=1186643078`, +655 days)**: An editor pasted `<ref name="TokyoWeekender"/>` mid-sentence right after `by [[NHK]],`—leaving the erroneous tail phrase `"with more than 10 million votes"` standing live at the end of the sentence (`oldid=1390497013`).

## Red-Team Prior-Art Verification

In 1997, NHK BS-2 broadcast **`1000万人投票 BS20世紀日本のうた` (*"10-Million-Person Vote: BS 20th-Century Japanese Songs"*)**. Hibari Misora's `"Kawa no Nagare no Yō ni"` genuinely ranked **#1**, but its actual official tally was **437,518 votes (`43万7518票`)** (just ahead of `"Ii Hi Tabidachi"` at 432,345 votes); `"10 million"` (`1000万人`) was the nationwide aggregate ballot campaign across all nominated songs, not the tally for Misora's single.
