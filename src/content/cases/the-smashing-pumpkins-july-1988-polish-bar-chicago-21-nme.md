---
title: "'50 Incredibly Geeky Facts' Scraped Straight From Early-Career Wikitext: How The Smashing Pumpkins' 'Polish Bar Chicago 21' Sentence Looped Through NME"
subtitle: "Introduced unsourced on September 12, 2006, Wikipedia's 'July 9, 1988 at the Polish bar Chicago 21' sentence was harvested alongside five adjacent band-history clauses by NME in February 2018 and cited back onto the same sentence in April 2019"
caseId: "CASE-0161"
citoId: "CITO-10391"
ledgerSlug: "the-smashing-pumpkins-july-1988-polish-bar-chicago-21-nme"
wikipediaArticle: "The Smashing Pumpkins"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 11.45
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 27)"
summary: "On September 12, 2006, an editor added an unsourced sentence to The Smashing Pumpkins stating that the band's first performance took place 'at the Polish bar Chicago 21' with Billy Corgan, James Iha, and a drum machine (fixing a '1998' typo to 'July 9, 1988' four hours later). While the venue sentence still lacked any inline citation on February 20, 2018, NME's '50 incredibly geeky facts about Smashing Pumpkins' (February 22, 2018) lifted that clause and at least five neighboring Wikipedia sentences nearly verbatim; on April 15, 2019, an editor wired NME back onto the Chicago 21 sentence, where it remains live at HEAD."
---

## Forensic Overview

Music magazines' `"50 Geeky Facts About..."` listicles frequently harvest consecutive paragraphs from a band's Wikipedia `History` section (`T0` → `T1`). Because the magazine enjoys strong domain authority (`NME`), later Wikipedia editors treat the listicle as a reliable music-journalism source and attach it directly to the unsourced sentence the journalist copied (`T2`).

On `The Smashing Pumpkins` (`pageid=31463`), an editor added an unsourced sentence on September 12, 2006 (`T0`) noting that Billy Corgan and James Iha played their debut show on July 9, 1988 `"at the Polish bar Chicago 21"` with a drum machine. More than eleven years later—while the `"July 9, 1988 at the Polish bar Chicago 21"` sentence still carried zero inline references (`T1-1d` on February 20, 2018)—Ella Braidwood published `"50 incredibly geeky facts about Smashing Pumpkins"` in *NME* on February 22, 2018 (`T1`), reproducing not only the `"Polish bar called Chicago 21"` / `"Corgan on bass, Iha on guitar, and a drum machine"` line, but at least five surrounding clauses from the exact same Wikipedia subsection (`Dan Reed Network` / `"argued the merits"`, `"heavily influenced by The Cure and New Order"`, and `"gothic-rock band called The Marked"`). On April 15, 2019 (`T2`, **CASE-0161**), an editor attached *NME* onto the `Chicago 21` sentence, where it remains live at `HEAD` ([oldid=1393002243](https://en.wikipedia.org/w/index.php?oldid=1393002243)).

## Eleven Years Unsourced on Wikipedia (`2006`–`2018`)

MediaWiki revision diffs trace the venue description from `T0` to `T1-1d`:

1. **September 12, 2006 (`T0`)** ([diff=75292536](https://en.wikipedia.org/w/index.php?diff=75292536&oldid=75289048), edit summary: `/* Early days: 1988-1991 */ clarify first few shows`): Added unsourced (with a `1998` typo corrected four hours later in [diff=75338412](https://en.wikipedia.org/w/index.php?diff=75338412&oldid=75309221)):
   > *"The first performance of The Smashing Pumpkins was on July 9, 1998 at the Polish bar Chicago 21. However, this performance only included Corgan and Iha with a drum machine."*
2. **February 20, 2018 (`T1-1d`)** ([oldid=826647336](https://en.wikipedia.org/w/index.php?oldid=826647336)): Two days before `T1`, the first sentence remained completely unsourced (while a 2013 band tweet cited on the *next* sentence mentioned only `"25 years ago today we played our 1st show. Billy was on bass, James on guitar and a drum machine"` without naming `Chicago 21` or `"Polish bar"`):
   > *"The duo performed live for the first time on July 9, 1988 at the Polish bar Chicago 21. This performance included only Corgan on bass and Iha on guitar... with a drum machine."*

## Multi-Clause Mirroring in *NME* (`T1`) and Return (`T2`)

On February 22, 2018 (`datePublished: 2018-02-22T16:54:20+00:00`), Ella Braidwood's [50 incredibly geeky facts about Smashing Pumpkins](https://www.nme.com/blogs/nme-blogs/smashing-pumpkins-facts-2246473) fused Wikipedia's two adjacent sentences verbatim:

> *"Smashing Pumpkins’ first gig was on 9 July 1988 at a Polish bar called Chicago 21, and the line-up consisted of Corgan on bass, Iha on guitar, and a drum machine."*

On April 15, 2019 ([diff=892550546](https://en.wikipedia.org/w/index.php?diff=892550546&oldid=892331689), edit summary: `Added citation`), an editor attached *NME* directly after `"at the Polish bar Chicago 21."`

## Blind Red-Team Audit & Live Status

Archival concert recordings (including the band's *Mashed Potatoes* box-set discography indexed on [MusicBrainz](https://musicbrainz.org/release/74e62569-209f-43c2-a5f3-600c7f3d0133) as `1988-07-09 - Chicago 21 Club; Chicago, IL, US`) and local Chicago architectural reporting ([Nadig Newspapers](https://nadignewspapers.com/effort-afoot-to-preserve-facade-from-site-of-first-smashing-pumpkins-concert/), documenting the former venue at 6020 W. Belmont Avenue) confirm the historical July 9, 1988 debut gig (`CIRCULAR_TEXTUAL_ECHO`). However, *NME*'s 2018 listicle is a multi-item textual mirror of Wikipedia's `Early days` section rather than independent reporting. Because *NME* remains cited on the sentence at `HEAD` ([oldid=1393002243](https://en.wikipedia.org/w/index.php?oldid=1393002243)), editors should replace *NME* with contemporaneous *Chicago Tribune* coverage by Greg Kot or official *Mashed Potatoes* liner notes.
