---
title: "Why Is a Lars Ulrich Interview Cited for Oasis's UK Chart Rankings? A 92-Word Verbatim Paste with a Duplicated-Date Stitch"
subtitle: "To pad a brief Metallica blurb in January 2019, Rock and Roll Garage pasted two unsourced paragraphs from Wikipedia's 'Supersonic' article—and is now cited twice on that very article"
caseId: "CASE-0124"
citoId: "CITO-10265"
ledgerSlug: "supersonic-oasis-lowest-peaking-single-rockandrollgarage"
wikipediaArticle: "Supersonic (Oasis song)"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 1.35
pubDate: "2026-12-22"
author: "Anticitogenesis Forensic Pipeline (Wave 18)"
summary: "In September 2017, an unsourced edit to English Wikipedia's Supersonic (Oasis song) article updated an older 2009 fan ranking to call the track Oasis's 'second lowest-peaking single, after Half The World Away which peaked at 56,' followed by an unsourced comparison against three 2000s UK No. 1 singles. On January 18, 2019, Rock and Roll Garage appended two whole paragraphs (92 consecutive words) from Wikipedia's Supersonic article onto a short blurb about Metallica drummer Lars Ulrich—preserving a telltale back-to-back 'released on 11 April 1994' stitch—and in June 2022, Wikipedia cited that Lars Ulrich post back onto Supersonic, where it now supports two separate chart claims."
---

## Forensic Overview

A classic diagnostic signature of circular reporting is **topical mismatch**: why would a heavy-metal blog post titled *"Lars Ulrich reveals which song makes all his friends get excited"* serve as English Wikipedia's inline authority for comparative UK Singles Chart rankings and cumulative sales milestones on `Supersonic (Oasis song)` (`pageid=1745206`)? Forensic inspection reveals that after quoting three sentences from a *Forbes* interview with Metallica's drummer, *Rock and Roll Garage* padded its word count by pasting two entire paragraphs—**92 consecutive words**—straight from English Wikipedia's `Supersonic (Oasis song)` article. Three and a half years later, a Wikipedia editor searching for the article's exact phrasing found the *Rock and Roll Garage* mirror and wired it back onto `Supersonic (Oasis song)` (**CASE-0124**), where `<ref name="Rock and Roll Garage">` currently anchors **two** separate sentences in live `HEAD` ([oldid=1390410584](https://en.wikipedia.org/w/index.php?oldid=1390410584)).

## Unsourced Genesis on Wikipedia (`2009`–`2017`)

While individual weekly chart positions for Oasis singles are recorded by the Official Charts Company, the comparative ranking narrative on `Supersonic (Oasis song)` grew entirely unsourced on Wikipedia:

1. **July 3, 2009** ([diff=300121734](https://en.wikipedia.org/w/index.php?diff=300121734&oldid=298919126)): An unsourced edit first characterized `"Supersonic"` (UK No. 31) as Oasis's `"lowest peaking single"`.
2. **September 14, 2017 (`T0`)** ([diff=800514441](https://en.wikipedia.org/w/index.php?diff=800514441&oldid=796983383)): Updating the *Release and rankings* section without citation, an editor revised the superlative to account for a 2015 re-entry: `"The song was released on 11 April 1994 and peaked at number 31 on the [[UK Singles Chart]], the band's second lowest-peaking single, after [[Half The World Away]] which peaked at 56."`

Nine days before `T1`, at `T1-1d` ([oldid=877589774](https://en.wikipedia.org/w/index.php?oldid=877589774), January 9, 2019), the article's lead and *Release and rankings* section both began with the release date `11 April 1994`, followed immediately by the unsourced comparative chart and sales block:

> *"The song was released on 11 April 1994 and peaked at number 31 on the [[UK Singles Chart]], the band's second lowest-peaking single, after [[Half The World Away]] which peaked at 56. However, over time it has amassed sales of over 215,000, making it their 13th biggest selling single ever in the UK, even outselling their 2002 number one "[[The Hindu Times]]", and both of their 2005 number ones, "[[Lyla (song)|Lyla]]" and "[[The Importance of Being Idle]]"."*

## The 92-Word Paste and Stitch Artifact (`T1`)

On January 18, 2019 UTC (`datePublished: 2019-01-18T00:37:31+00:00`, displayed on-page as `01/17/2019` local time), Rafael Polcaro published [Lars Ulrich reveals which song makes all his friends get excited](https://rockandrollgarage.com/lars-ulrich-reveals-which-song-makes-all-his-friends-get-excited/) on *Rock and Roll Garage*. Immediately below Ulrich's quote praising `"Supersonic"`, Polcaro concatenated Wikipedia's lead paragraph directly onto Wikipedia's *Release and rankings* paragraph without editing out the duplicated opening clause:

> *"The song “Supersonic” is the debut single by Oasis. Written by lead guitarist Noel Gallagher, **it was released on 11 April 1994** as Oasis’ debut single and later appeared on their debut album Definitely Maybe in August 1994. **The song was released on 11 April 1994** and peaked at number 31 on the UK Singles Chart, the band’s second lowest-peaking single, after Half The World Away which peaked at 56. However, over time it has amassed sales of over 215,000, making it their 13th biggest selling single ever in the UK, even outselling their 2002 number one “The Hindu Times”, and both of their 2005 number ones, “Lyla” and “The Importance of Being Idle”."*

## Circular Laundering Back onto Two Wikipedia Claims (`T2` → `HEAD`)

On June 9, 2022 ([diff=1092331866](https://en.wikipedia.org/w/index.php?diff=1092331866&oldid=1091909950), edit summary: `release dates with refs.`), a Wikipedia editor attached Polcaro's Lars Ulrich article as the inline reference for `"the band's second lowest-peaking single after '[[Half the World Away]]'"`. Subsequent edits expanded `<ref name="Rock and Roll Garage">` to cite **both** the lowest-peaking-single comparison (`"However, 'Supersonic' remained the band's lowest-peaking single until 2015, when '[[Half the World Away]]' debuted at number 56."`) **and** the sentence asserting that `"Supersonic"` outsold `"The Hindu Times"`, `"Lyla"`, and `"The Importance of Being Idle"`—both still live at `HEAD` ([oldid=1390410584](https://en.wikipedia.org/w/index.php?oldid=1390410584)).

## Blind Red-Team Audit & Live Status

Pre-2017 searches confirm zero external occurrences of the comparative phrasing prior to Wikipedia's 2009/2017 revisions, and the duplicated `"it was released on 11 April 1994 ... The song was released on 11 April 1994"` seam proves mechanical copy-pasting from Wikipedia's two sections. Both instances of `<ref name="Rock and Roll Garage">` should be removed and replaced with direct Official Charts Company discography data and verified *Music Week* / Official Charts sales tallies.
