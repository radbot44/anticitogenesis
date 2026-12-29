---
title: "The First Laundering Hop: How Hidden track Authenticated Its Unsourced Paul McCartney Bullet With Ultimate Classic Rock's Wikipedia Paraphrase"
subtitle: "Twenty months after Hidden track spun off an unsourced bullet from Driving Rain about 'Freedom' and finished album artwork, Ultimate Classic Rock paraphrased Driving Rain—and Hidden track became the first Wikipedia article to cite UCR back"
caseId: "CASE-0176"
citoId: "CITO-10432"
ledgerSlug: "hidden-track-paul-mccartney-freedom-artwork-ucr"
wikipediaArticle: "Hidden track"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 1.67
pubDate: "2026-12-28"
author: "Anticitogenesis Forensic Pipeline (Wave 30)"
summary: "On March 12, 2015, an editor added an unsourced bullet to Hidden track explaining that Paul McCartney's 9/11 tribute 'Freedom' on Driving Rain 'wasn't meant to be hidden... The artwork was already done, so it was a hidden track'—summarizing an unsourced sentence sitting on sister article Driving Rain since August 2005. After Ultimate Classic Rock paraphrased Driving Rain's sentence on November 12, 2016, an editor on December 19, 2018 wired UCR onto Hidden track's bullet, where it remains live at HEAD (and later seeded CASE-0175 back on Driving Rain)."
---

## Forensic Overview

Topical list articles on Wikipedia (`Hidden track`, `List of...`) routinely accumulate unsourced bullets copied or summarized from individual album or film articles (`T0`). When an external music journalist later paraphrases the parent album article (`T1`), a list-cleanup editor searching the web to reference the unsourced list bullet (`"some cleanup, added references"`, `T2`) lands on the derivative retrospective—turning the list article into a citation staging ground that eventually propagates the circular footnote back to the parent article (**CASE-0175**).

On `Hidden track` (`pageid=1503921`), an unsourced bullet added on March 12, 2015 (`T0`) summarized sister article `Driving Rain`'s long-standing unsourced claim (`revid=21407962`, August 20, 2005) that Paul McCartney's post-9/11 song `"Freedom"` only appeared as a hidden track because the album artwork was already finished. Twenty months later, on November 12, 2016 (`T1`), Bryan Wawzenek's *Ultimate Classic Rock* anniversary piece paraphrased `Driving Rain`'s exact sentence and parenthetical. On December 19, 2018 (`T2`, **CASE-0176**), an editor wired Wawzenek's UCR piece onto `Hidden track`'s bullet (`|access-date=19 December 2018`), where it remains live at `HEAD` ([oldid=1386330117](https://en.wikipedia.org/w/index.php?oldid=1386330117))—and from which an editor in January 2026 copied the exact `<ref>` tag back onto `Driving Rain`.

## Unsourced Bullet Birth on *Hidden track* (`2015`–`2016`)

MediaWiki revision bisection across 1,216 pre-2016 edits isolates the exact insertion:

1. **March 12, 2015 (`T0`)** ([diff=651063458](https://en.wikipedia.org/w/index.php?diff=651063458&oldid=649281908)): Inserted unsourced into `==Notable hidden tracks==` (absent in parent `649281908`):
   > *"`* [[Freedom (Paul McCartney song)]] by [[Paul McCartney]] was a hidden track on the original release of [[Driving Rain]]. It was later added as a track on the re-release. However, it wasn't meant to be hidden. It was a tribute to 9/11 victims and McCartney wanted it on the album. The artwork was already done, so it was a hidden track.`"*
2. **September 3, 2016 (`T1-1d`)** ([oldid=737528272](https://en.wikipedia.org/w/index.php?oldid=737528272)): Still completely unsourced two months before `T1` (`"However, it was not meant to be hidden... The artwork was already done, so it was a hidden track."`).

## Cross-Article Paraphrase on *Ultimate Classic Rock* (`T1`) and Cleanup Attachment (`T2`)

On November 12, 2016, *Ultimate Classic Rock* published [How Paul McCartney Began Building His Next Era on 'Driving Rain'](https://ultimateclassicrock.com/paul-mccartney-driving-rain/), paraphrasing sister article `Driving Rain`'s unsourced 2005–2016 sentence (`"McCartney halted the pressing of ''Driving Rain'' so that 'Freedom' could appear as a [[hidden track]] (since the artwork had already been printed)"`):

> *"McCartney held back the pressing of the new album in order to include 'Freedom,' appearing as a hidden track (because the artwork had already been produced) that meshed the live version, with a guitar solo by Eric Clapton, with a studio rendition."*

On December 19, 2018 ([diff=874512795](https://en.wikipedia.org/w/index.php?diff=874512795&oldid=874156851), edit summary: `some cleanup, added references`), an editor attached Wawzenek's retrospective to the `"Freedom"` bullet on `Hidden track`. Note also that Wawzenek's piece never states `"It was later added as a track on the re-release"` or `"no choice"`, leaving those spin-off flourishes solely rooted in Wikipedia's own prose.

## Blind Red-Team Audit & Remediation

Original November 2001 CD pressings of *Driving Rain* ([Discogs release 22850393](https://www.discogs.com/release/22850393-Paul-McCartney-Driving-Rain)) corroborate that `"Freedom"` appeared unlisted as Track 16 following the September 11 attacks (`CIRCULAR_TEXTUAL_ECHO`), while Wawzenek's 2016 narrative derives syntactically from `Driving Rain`'s unsourced 2005 revision. Editors on `Hidden track` should replace the circular *Ultimate Classic Rock* citation with contemporary Fall 2001 trade-press reporting from *Billboard* or Parlophone.
