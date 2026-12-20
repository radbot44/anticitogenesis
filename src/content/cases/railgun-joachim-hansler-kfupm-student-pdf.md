---
title: "Railgun: The `.edu` Undergraduate Term Paper That Cited Wikipedia and Got Cited Back for 11 Years"
subtitle: "How an October 2008 unsourced Wikipedia sentence entered a December 2008 university student PDF (citing Wikipedia as Reference [2]) and returned as an academic `.edu` footnote in 2015"
caseId: "CASE-0098"
citoId: "CITO-10188"
ledgerSlug: "railgun-joachim-hansler-kfupm-student-pdf"
wikipediaArticle: "Railgun"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 0.19
pubDate: "2026-12-20"
author: "Anticitogenesis Forensic Pipeline (Wave 14)"
summary: "An unsourced October 16, 2008 edit to Railgun describing Joachim Hänsler's 1944 German Ordnance proposal was copied verbatim 69 days later into an undergraduate EE 340 student PDF hosted on a university faculty directory—complete with a bibliography entry citing Wikipedia's Railgun article—and was wired back onto Railgun in August 2015, where it remains live."
---

## Forensic Overview

University faculty web directories (`faculty.*.edu`) frequently host undergraduate class reports whose URLs look indistinguishable from faculty monographs in Google Search. **CASE-0098 (`Railgun`)** captures a classic `.edu` term-paper loop that has persisted on English Wikipedia for more than a decade.

On October 16, 2008 (`oldid=245674192`), an editor added an unsourced historical paragraph to **Railgun**:

> *"During [[World War II]] the idea was revived by Joachim Hänsler of Germany's Ordnance Office, and an electric anti-aircraft gun was proposed."*

Sixty-nine days later—on December 24, 2008 (`PDF CreationDate 2008-12-24T10:01:37+03:00`)—an undergraduate student in `EE 340` at King Fahd University of Petroleum and Minerals compiled a course report (`6- Railguns- Al-Khaldi.pdf`), copying Wikipedia's sentence nearly word-for-word (*"During World War II the idea was revived by the German scientist Joachim Hänsler and an electric anti-aircraft gun was proposed"*) and openly listing `Railgun` on English Wikipedia as **Reference `[2]`** in the report's bibliography.

Nearly seven years later, on August 22, 2015 (`oldid=677368244`), a Wikipedia editor looking for a citation for Hänsler's 1944 proposal pasted the KFUPM `Students%20Reports/6-%20Railguns-%20Al-Khaldi.pdf` URL directly onto the sentence. Although another editor later added Ian R. McNab's genuine 1999 *IEEE Transactions on Magnetics* survey alongside it (`<ref name=":3" />`) and flagged the student PDF with `{{circular inline|reason=cites this article|date=June 2026}}`, the circular student report footnote still sits live in **Railgun** today (`oldid=1391273695`).

## Chronology (T0 -> T1-1d -> T1 -> T2)

- **T0 (2008-10-16, `oldid=245674192`)**: Inserts unsourced *"During [[World War II]] the idea was revived by Joachim Hänsler of Germany's Ordnance Office, and an electric anti-aircraft gun was proposed"* (absent from parent `oldid=245181289`).
- **T1-1d (2008-12-11, `oldid=257322800`)**: Sentence remains unsourced on `Railgun`.
- **T1 (2008-12-24, +0.19 yrs)**: [KFUPM EE 340 student PDF (`Al-Khaldi.pdf`)](https://web.archive.org/web/20160304095823/http://faculty.kfupm.edu.sa/EE/husainm/EE%20340/Research%20Projects/Students%20Reports/6-%20Railguns-%20Al-Khaldi.pdf) copies Wikipedia's sentence and cites `en.wikipedia.org/wiki/Railgun` as Reference `[2]`.
- **T2 (2015-08-22, `oldid=677368244`)**: Attaches `Al-Khaldi.pdf` back onto the Hänsler sentence on `Railgun`, remaining live at `HEAD` (`oldid=1391273695`).

## Blind Red-Team Verification

- **Pre-2008 Scholarly Baseline (`CIRCULAR_TEXTUAL_ECHO`)**: Hänsler's 1944 German Ordnance electric-gun research is historically real and documented in [Ian R. McNab's January 1999 *IEEE Transactions on Magnetics* article](https://ui.adsabs.harvard.edu/abs/1999ITM....35..250M/abstract) (*"Early Electric Gun Research"*, Vol. 35, No. 1, pp. 250–261). Because McNab (1999) is already attached to the sentence at `HEAD`, cleanup requires only deleting the redundant circular `Al-Khaldi.pdf` footnote and its `{{circular inline}}` tag.
