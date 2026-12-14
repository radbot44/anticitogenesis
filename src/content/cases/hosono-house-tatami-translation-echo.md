---
title: "Hosono House: Three Cross-Lingual Translation Scars Echoed by Far Out Magazine"
subtitle: "How an unfootnoted 2014 Japanese-to-English Wikipedia translation left three unmistakable fingerprints in a 2025 music retrospective that Wikipedia later cited as its source"
caseId: "CASE-0009"
citoId: "CITO-10018"
ledgerSlug: "hosono-house-tatami-translation-echo"
wikipediaArticle: "Hosono House"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 11.08
pubDate: 2026-12-14
author: "Joshua Callahan"
summary: "When Hosono House was translated from Japanese Wikipedia in March 2014, the translator omitted Masakazu Kitanaka's 2012 liner-note citation and introduced three English quirks: converting '8 tatami mats' to '144 square feet', garbling a Japanese negation into 'recorded unprocessed from the amplifiers', and lowercasing 'Bon Voyage co.' Eleven years later, Far Out Magazine reproduced all three quirks—and was cited back onto English Wikipedia in July 2026."
---

## Forensic Overview

Cross-lingual Wikipedia translations often strip inline foreign-language footnotes while introducing idiosyncratic unit conversions and syntax errors. When an English-language magazine later repeats those exact translation errors, it proves beyond doubt that the journalist scraped `en.wikipedia` rather than consulting the Japanese primary source. **CASE-0009 (`Hosono House`)** exhibits **three independent English-Wikipedia translation scars** echoed inside a single 2025 *Far Out Magazine* retrospective.

## Step-by-Step Chain of Custody

1. **March 4, 2014 (`T0`, `oldid=598133739`)**: An editor created English Wikipedia's `Hosono House` by translating `ja:HOSONO HOUSE` (`oldid=50484343`, January 25, 2014), which had cited Masakazu Kitanaka's October 3, 2012 liner notes for the *Bellwood 40th Anniversary Collection* CD (`KICS-2561`). Dropping the inline citation, the English creator wrote:
   - *"Hosono wanted to emulate The Band's Music from Big Pink and James Taylor's One Man Dog..."*
   - *"recorded for 5 hours every afternoon in a **144 square feet** large bedroom..."* (converting `8畳` / ~8 tatami mats)
   - *"The instruments were **recorded unprocessed from the amplifiers in a small room**, leading to the album having a unique sound."* (mistranslating `アンプから直接録るライン録音ではなく、生音を重視して狭い部屋での演奏を録音したため`—"Rather than direct line-in recording from the amplifiers, because they emphasized live acoustic sound in a small room...")
   - *"...in his following works, Tropical Dandy and **Bon Voyage co.**"*
2. **April 1, 2025 (`T1`, 11.08 years after `T0`)**: *Far Out Magazine* published Tom Phelan's `"The album that sparked a lo-fi revolution"`, reproducing the *Big Pink* / *One Man Dog* pairing **plus all three 2014 English-Wikipedia translation artifacts**:
   > *"...cut 1973’s Hosono House, a debut LP born from his love of The Band’s Music from Big Pink and James Taylor’s One Man Dog. ... each instrument was captured during afternoon sessions in his **144-square-foot bedroom unprocessed from the small space’s amplifiers**, lending the record its unique sonic character. ... with Tropical Dandy... and **Bon Voyage co**,"*
3. **July 6, 2026 (`T2`, `oldid=1362910862`, +461 days)**: Over a year later, an editor attached `<ref name=Far Out>` to both the Caramel Mama sentence and the *Music from Big Pink* / *One Man Dog* sentence, closing the 12-year cross-lingual loop.

## Red-Team Prior-Art Verification

Because Masakazu Kitanaka's 2012 Japanese reissue liner notes (`King Records KICS-2561`) genuinely attest Hosono's admiration for American home-recorded albums like *Music from Big Pink* and *One Man Dog*, the underlying musical fact predates `T0` (making the verdict `CIRCULAR_TEXTUAL_ECHO` rather than `CERTIFIED_CITOGENESIS`). Remediation should replace the circular *Far Out Magazine* footnote directly with Kitanaka's 2012 *Bellwood 40th Anniversary Collection* liner notes (`KICS-2561`) and fix the garbled `"unprocessed from the amplifiers"` mistranslation.
