---
title: "The 1981 Hill AFB Thunderbirds Crash: How an Unattributed Wings Over Kansas Mirror Re-Entered Wikipedia Three Years Later as Primary Proof"
subtitle: "A 66-word unsourced run-on sentence from 'United States Air Force Thunderbirds'—complete with 'oak tree a barn' and 'runways end' typos—returned onto 'List of air show accidents' via a verbatim Wikipedia mirror"
caseId: "CASE-0105"
citoId: "CITO-10203"
ledgerSlug: "thunderbirds-1981-hill-afb-wings-over-kansas-mirror"
wikipediaArticle: "List of air show accidents and incidents in the 20th century"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 0.43
pubDate: "2026-12-20"
author: "Anticitogenesis Forensic Pipeline (Wave 14)"
summary: "On June 10, 2006, an unsourced 66-word account of Captain David 'Nick' Hauck's fatal May 9, 1981 T-38 crash at Hill Air Force Base was added to Wikipedia's United States Air Force Thunderbirds article. By November 14, 2006, Wings Over Kansas republished the entire article verbatim under the header 'From Wikipedia, the free encyclopedia'—preserving every missing conjunction and apostrophe—and on October 9, 2009, another editor copied that Wings Over Kansas page onto List of air show accidents and incidents in the 20th century as an authoritative external source."
---

## Forensic Overview

Cross-article mirror laundering is one of Wikipedia's most persistent circular-reporting hazards: an unsourced narrative written on Article A is scraped by an aviation or heritage portal, and years later an editor working on List B cites that external portal to "correct" List B. **CASE-0105 (`List of air show accidents and incidents in the 20th century`)** preserves every link of that chain—including three orthographic scars and an explicit `"From Wikipedia, the free encyclopedia"` banner in the archived `T1` source.

On June 10, 2006 (`revid=57801756`), an unsourced paragraph describing Captain David "Nick" Hauck's May 9, 1981 T-38 Talon crash at Hill Air Force Base was added to `United States Air Force Thunderbirds`. Five months later, the aviation site **Wings Over Kansas** mirrored the entire Wikipedia article verbatim (`archive-date=2006-11-14`). Nearly three years after that, on October 9, 2009 (`revid=318813585`), an editor rewrote the 1981 entry on `List of air show accidents and incidents in the 20th century` (`edit_comment: "removed false description of crash and inserted correct description of the event"`), pasting the *Wings Over Kansas* text and citing `wingsoverkansas.com/features/article.asp?id=662` as verification. Flagged with `{{Citogenesis|date=August 2023}}` when a bot/editor rescued the dead link in August 2023 (`oldid=1170888898`), both the prose and the mirror citation remain live at `HEAD` (`oldid=1389858118`).

## Revision Bisection & Chronology (`T0 < T1 <= T2`)

- **`T0` — Unsourced Birth on `United States Air Force Thunderbirds` (`2006-06-10T01:09:04Z`)**: Added in [diff=57801756](https://en.wikipedia.org/w/index.php?diff=57801756&oldid=57799802) with zero references and three distinctive syntactic scars (`"oak tree a barn"`, `"runways end"`, `"adjacent a roadway"`):
  > `the aircraft continued to fight to stay airborne for about ½ a mile before hitting a large oak tree a barn then sliding across a field and flipping as it traversed an irrigation canal and erupting into a fireball just a few hundred feet from the runways end, no one on the ground was injured even though the wreck occurred adjacent a roadway packed with onlookers.`
- **`T1 - 1d` — Pre-Mirror Snapshot (`2006-11-06T20:08:43Z`)**: Verified in [oldid=86112907](https://en.wikipedia.org/w/index.php?title=United_States_Air_Force_Thunderbirds&oldid=86112907), after `"and erupting"` was tweaked to `"ultimately erupting"` while keeping all three orthographic scars unsourced.
- **`T1` — Explicit Verbatim Wikipedia Mirror (`2006-11-14`)**: Captured on [Wayback Machine](https://web.archive.org/web/20061114104936/https://wingsoverkansas.com/features/article.asp?id=662), opening with `"U.S. Air Force Thunderbirds From Wikipedia, the free encyclopedia"` and reproducing `oldid=86112907` character-for-character:
  > `the aircraft continued to fight to stay airborne for about ½ a mile before hitting a large oak tree a barn then sliding across a field and flipping as it traversed an irrigation canal ultimately erupting into a fireball just a few hundred feet from the runways end, no one on the ground was injured even though the wreck occurred adjacent a roadway packed with onlookers.`
- **`T2` — Cross-Article Laundering onto `List of air show accidents and incidents in the 20th century` (`2009-10-09T05:39:38Z`)**: Inserted in [diff=318813585](https://en.wikipedia.org/w/index.php?diff=318813585&oldid=318607982), lightly punctuation-cleaned over subsequent years and still live at `HEAD` ([oldid=1389858118](https://en.wikipedia.org/w/index.php?title=List_of_air_show_accidents_and_incidents_in_the_20th_century&oldid=1389858118)).

## Blind Red-Team Falsification & Talk-Page Remediation Slip

Captain David Hauck's May 9, 1981 Hill AFB crash is a real historical aviation accident, making this a `CIRCULAR_TEXTUAL_ECHO` of an unverified 66-word crash sequence (`oak tree -> barn -> irrigation canal`) rather than a fabricated crash.

**Suggested `Talk:List of air show accidents and incidents in the 20th century` Remediation Note**:
> In the `1981` table row (9 May 1981 Hill AFB Thunderbirds crash), the *Wings Over Kansas* citation (`article.asp?id=662`, archived 14 November 2006) added on 9 October 2009 (`Special:Diff/318813585`) is a verbatim mirror of English Wikipedia's `United States Air Force Thunderbirds` article (explicitly headed `"From Wikipedia, the free encyclopedia"`), copying an unsourced description added there on 10 June 2006 (`Special:Diff/57801756`). The circular *Wings Over Kansas* reference and `{{Citogenesis}}` tag should be removed and the crash details verified against contemporary May 1981 UPI/AP or USAF accident reports.
