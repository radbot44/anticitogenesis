---
title: "Creditanstalt: How a 36-Word Wikipedia Sentence Entered The Rothschild Archive and Returned as Institutional Proof"
subtitle: "Wayback snapshots prove The Rothschild Archive copied a 2014 Wikipedia sentence verbatim between October 2022 and February 2023—37 days before Wikipedia cited the archive back"
caseId: "CASE-0096"
citoId: "CITO-10186"
ledgerSlug: "creditanstalt-rothschild-archive-nazi-propaganda-loop"
wikipediaArticle: "Creditanstalt"
verdict: "CERTIFIED_CITOGENESIS"
lagYears: 8.88
pubDate: "2026-12-20"
author: "Anticitogenesis Forensic Pipeline (Wave 14)"
summary: "A sentence composed on English Wikipedia's Creditanstalt article in March–December 2014 asserting the 1931 bank collapse 'provided a major propaganda opportunity for Adolf Hitler and the Nazi Party: it allowed them to further blame Jews for German and international economic and social troubles' was copied nearly word-for-word onto The Rothschild Archive's online guide between October 2022 and February 2023, then wired back onto Wikipedia on March 11, 2023."
---

## Forensic Overview

Institutional archives are normally the bedrock used to *falsify* citogenesis. **CASE-0096 (`Creditanstalt`)** documents the reverse: an official banking-history portal (**The Rothschild Archive**) absorbing a 36-word sentence composed on English Wikipedia eight years earlier, only for a Wikipedia cleanup editor to swap out a dead retail-investing link and cite The Rothschild Archive back onto the very sentence it copied.

On March 18, 2014 (`oldid=600114890`), an editor inserted a sweeping claim into **Creditanstalt**:

> *"The banking crisis produced by this banking failure was the ultimate propaganda victory that Adolf Hitler and the Nazis used to the fullest to blame the Jews for all the economic and social troubles of Germany and the world"*

Although the editor pasted a bare link to a 2012 `buyandhold.com` column at the end of the paragraph, Blind Red-Team inspection of the contemporaneous March 18, 2014 Wayback snapshot (`buyandhold.com/bh/en/education/history/2012/collapse.html`) confirms that the external column contained **zero occurrences** of `"propaganda"`, `"Jew"`, `"blame"`, `"victory"`, or `"social troubles"`. Nine months later, on December 25, 2014 (`oldid=639599508`), a Wikipedia copy-editor recast the unsupported sentence into a distinctive colon-delimited form:

> *"The Creditanstalt bankruptcy and its impact in producing a major global banking crisis provided a major propaganda opportunity for Adolf Hitler and the Nazi Party: it allowed them to further blame Jews for German and international economic and social troubles"*

Wayback Machine captures of `guide-to-the-archive.rothschildarchive.org/the-vienna-banking-house/depts/the-creditanstalt` show that on October 14, 2019, October 25, 2021, May 21, 2022, and October 4, 2022, The Rothschild Archive's Creditanstalt page contained no such sentence. By February 2, 2023, an expanded version of the page went live containing Wikipedia's exact 36-word sentence (changing only `"The Creditanstalt bankruptcy"` to `"The failure of the Creditanstalt"`). Thirty-seven days later, on March 11, 2023 (`oldid=1144108193`), a Wikipedia editor replaced the dead `buyandhold.com` URL with `<ref name=RothschildArchive />`, leaving an inline `{{Circular reporting|date=March 2023}}` warning tag that has remained unresolved on the live article ever since (`oldid=1390459436`).

## Chronology (T0 -> Copy-Edit -> T1-1d -> T1 -> T2)

- **T0 (2014-03-18, `oldid=600114890`)**: Introduces the Nazi-propaganda / blaming-Jews-for-economic-and-social-troubles claim alongside a non-supporting `buyandhold.com` link.
- **Wikipedia Phrasing Fixation (2014-12-25, `oldid=639599508`)**: Establishes the exact 36-word colon structure (`"provided a major propaganda opportunity for Adolf Hitler and the Nazi Party: it allowed them to further blame Jews for German and international economic and social troubles"`).
- **T1-1d (2022-10-02, `oldid=1113634275`)**: Sentence stands on English Wikipedia two days before The Rothschild Archive's final pre-contamination Wayback snapshot (`2022-10-04`).
- **T1 (2023-02-02, Wayback-bounded +8.88 yrs)**: [The Rothschild Archive's *Guide to the Archive*](https://web.archive.org/web/20230311210105/https://guide-to-the-archive.rothschildarchive.org/the-vienna-banking-house/depts/the-creditanstalt) publishes the near-verbatim 36-word Wikipedia sentence.
- **T2 (2023-03-11, `oldid=1144108193`)**: Wires `<ref name=RothschildArchive />` onto the sentence on `Creditanstalt`, where it remains live at `HEAD` (`oldid=1390459436`).

## Blind Red-Team Verification

- **Source Falsification (`buyandhold.com`)**: Full-text token count against the [March 18, 2014 Wayback capture of `buyandhold.com`](https://web.archive.org/web/20140318080458/http://www.buyandhold.com/bh/en/education/history/2012/collapse.html) verified `0` occurrences of `"propaganda"`, `"Jew"`, `"blame"`, `"opportunity"`, or `"social troubles"`, proving the prose was authored on Wikipedia at `T0`.
- **Archive Diff Verification**: Comparing Wayback captures `20221004024152` (absent) and `20230202134334` (present) on `rothschildarchive.org` isolates the institutional copy window to late 2022 / early 2023—eight years after Wikipedia fixed the exact phrasing.
