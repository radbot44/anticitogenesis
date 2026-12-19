---
title: "Zuhair Nashed and the Peer-Reviewed 'University Central Florida' Typo Loop"
subtitle: "How a 2016 missing-'of' typo on Wikipedia survived for nearly a decade, entered a 2026 Springer mathematics journal verbatim, and returned as an inline citation"
caseId: "CASE-0081"
citoId: "CITO-10160"
ledgerSlug: "zuhair-nashed-university-central-florida-springer-typo-echo"
wikipediaArticle: "Zuhair Nashed"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 9.69
pubDate: "2026-12-19"
author: "Anticitogenesis Forensic Pipeline (Wave 12)"
summary: "A 2016 unsourced Wikipedia sentence containing the missing-'of' typo 'Since 2007 he is a Professor at the University Central Florida, Orlando' was copied verbatim—typo included—into a May 2026 Springer mathematics journal tribute and cited back onto Wikipedia in November 2026."
---

## Forensic Overview

Typographical scars are among the strongest forensic tracers in circular-reporting analysis. On September 4, 2016 (`revid=737623824`), an editor expanded the biography of mathematician **Zuhair Nashed** with two unsourced sentences omitting the word *"of"* in *"University of Central Florida"* twice:

> *"He moved to the University Central Florida, Orlando, in 2002, where he held the position of Professor and chair 2002 – 2006. Since 2007 he is a Professor at the University Central Florida, Orlando."*

Later Wikipedia copy-edits fixed the first occurrence via a wikilink (`[[University of Central Florida]]`) while leaving the second occurrence uncorrected (`"at the University Central Florida, Orlando"`). Nearly ten years after `T0`, on May 13, 2026, *GEM – International Journal on Geomathematics* (Springer Berlin Heidelberg) published a biographical tribute reproducing that exact asymmetric pair of sentences—including the missing-*"of"* typo in sentence two. On November 23, 2026 (`revid=1387356912`), the Springer paper was wired back onto `Zuhair Nashed` as inline `<ref name=gem />` supporting the very sentence it had copied.

## Chronology (T0 -> T1 -> T2)

- **T0 (2016-09-04, `revid=737623824`)**: Unsourced addition of both UCF sentences containing `"University Central Florida, Orlando"` (absent in parent `revid=737623051`).
- **T1-1d (2026-01-24, `revid=1334536443`)**: Snapshot prior to `T1` shows sentence one fixed to `[[University of Central Florida]]` while sentence two still reads `"Since 2007 he is a professor  at  the University Central Florida, Orlando."` uncited.
- **T1 (2026-05-13)**: Willi Freeden's tribute in [*GEM – International Journal on Geomathematics*](https://link.springer.com/article/10.1007/s13137-026-00292-9) prints `"In 2002, he moved to the University of Central Florida, Orlando, where he held the position of Professor and Chair 2002–2006. Since 2007 he is a professor at the University Central Florida, Orlando."`
- **T2 (2026-11-23, `revid=1387356912`)**: Attaches `<ref name=gem />` directly to the echoed paragraph; tagged `{{Circular reporting|date=November 2026}}` two hours later (`revid=1387378858`).

## Blind Red-Team Verification

- **Pre-T0 Archival Sweep**: Nashed's actual UCF appointment is historically real (documented in Atkinson & Groetsch's 2008 tribute in *Journal of Integral Equations and Applications*), placing this case in `CIRCULAR_TEXTUAL_ECHO` rather than fabricated fact. However, the asymmetric missing-preposition scar (`"University of Central Florida"` followed immediately by `"at the University Central Florida, Orlando"`) and present-tense `"Since 2007 he is..."` phrasing uniquely fingerprint English Wikipedia `revid=1334536443` as Springer's source text.
