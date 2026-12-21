---
title: "Skrillex's 'Baby Blue Envelopes': How an NME 30-Facts Listicle Mined Sonny Moore's 2008 Wikipedia Page and Became Its Footnote"
subtitle: "An unsourced 2008 fan description of Sonny Moore's handmade tour demo CDrs sat on Wikipedia for three and a half years before NME compressed it into a listicle item that editors cited back in 2018"
caseId: "CASE-0117"
citoId: "CITO-10236"
ledgerSlug: "skrillex-tour-demos-baby-blue-envelopes"
wikipediaArticle: "Skrillex"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 3.56
pubDate: "2026-12-21"
author: "Anticitogenesis Forensic Pipeline (Wave 16)"
summary: "On July 29, 2008, an editor added an unsourced two-sentence note to Sonny Moore's (now Skrillex) Wikipedia biography reporting that his 2007 solo tour demo CDs were 'limited to about 30 per show' and 'packaged in \"baby blue envelopes\", each with a unique drawing by Moore or bandmate.' On February 20, 2012, NME mined the biography for '30 Things You Should Know About Skrillex', echoing the blue-envelopes/unique-drawings phrasing, and on January 8, 2018 an editor attached NME back onto the paragraph as its sole citation."
---

## Forensic Overview

Rapid-turnaround music-magazine listicles (`"30 Things You Should Know About..."`) written when an artist suddenly breaks into the mainstream routinely harvest early, unsourced fan contributions from Wikipedia's revision history. Years later, citation-cleanup editors find the respectable music-press masthead via search and attach it back to the very Wikipedia sentences it compressed—often leaving behind extra unverified details (`"limited to about 30 per show"`, `"baby blue"`, `"or a bandmate"`) that the listicle dropped (**CASE-0117**).

On July 29, 2008 (`revid=228688288`), years before Sonny Moore won his first Grammy awards as **Skrillex**, an editor expanded the `Solo Career` section of `Sonny Moore` (`pageid=34016927`) without any citation:
> `Moore made several demo CD's available on this tour, limited to about 30 per show. These CD's were tour exclusive, and were packaged in "baby blue envelopes", each with a unique drawing by Moore or bandmate.`

On February 19, 2012—one week after Skrillex's breakthrough night at the 54th Annual Grammy Awards—the exact unsourced passage remained in place on Wikipedia (`oldid=477741959`). The very next day, February 20, 2012, **NME** published Priya Elan's `"30 Things You Should Know About Skrillex"`, harvesting at least half a dozen biographical details straight from `oldid=477741959` (including his collaboration with jazz harpist Carol Robbins, his `Twipz` alias, guitarist Matt Good, the *Dear Diary* album title, and `"packaged in blue envelopes featuring unique drawings"`). Nearly six years later, on January 8, 2018 (`revid=819209670`), a Wikipedia editor attached *NME* onto the paragraph, where it still stands as the sole reference at `HEAD` (`oldid=1390653452`).

## Revision Bisection & Chronology (`T0 < T1 <= T2`)

- **`T0` — Unsourced Fan-Detail Genesis (`2008-07-29T21:54:22Z`)**: Inserted without citations in [diff=228688288](https://en.wikipedia.org/w/index.php?diff=228688288&oldid=228120763).
- **`T1 - 1d` — Pre-Publication Wikipedia Snapshot (`2012-02-19T17:59:39Z`)**: Verified less than 24 hours before `T1` in [oldid=477741959](https://en.wikipedia.org/w/index.php?oldid=477741959).
- **`T1` — NME Listicle Compression (`2012-02-20`)**: Published at [NME — 30 Things You Should Know About Skrillex](https://www.nme.com/blogs/nme-blogs/30-things-you-should-know-about-skrillex-777916) (`datePublished: 2012-02-20T15:09:11+00:00`):
  > `Determined to do things in DIY fashion, he sold his demos at shows all packaged in blue envelopes featuring unique drawings he made.`
- **`T2` — Circular Citation Attachment (`2018-01-08T02:31:08Z`)**: Attached in [diff=819209670](https://en.wikipedia.org/w/index.php?diff=819209670&oldid=819004090) (`Adding citation`) and still live at `HEAD` ([oldid=1390653452](https://en.wikipedia.org/w/index.php?oldid=1390653452)).

## Blind Red-Team Artifact Check & Talk-Page Remediation Slip

Blind Red-Team sweeps prior to July 29, 2008 found **zero** indexed music-press articles describing Sonny Moore's tour demo envelopes, though surviving collector copies of his self-released December 2007 *Sonny – Bells* tour CDr confirm that physical discs genuinely shipped in blue 9×12 Quality Park envelopes decorated with hand-drawn marker sketches (`CIRCULAR_TEXTUAL_ECHO`). Crucially, *NME*'s compressed sentence omits `"limited to about 30 per show"`, `"baby"` blue, and `"or a bandmate"`, proving both its derivative compression from Wikipedia's 2008 wording and its inability to verify the specific numbers it is currently cited for.

**Suggested `Talk:Skrillex` Remediation Note**:
> In `Career` (`2004–2007: From First to Last`), the *NME* blog listicle `"30 Things You Should Know About Skrillex"` (`20 February 2012`, added on 8 January 2018 in `Special:Diff/819209670`) is circular (`WP:CIRCULAR`): it compressed an unsourced two-sentence passage that had stood on Sonny Moore's Wikipedia article since 29 July 2008 (`Special:Diff/228688288`), and it does not even mention `"limited to about 30 per show"`, `"baby blue"`, or `"or a bandmate"`. The *NME* listicle ref should be replaced with an independent pre-2012 interview or trimmed to what a primary release source supports.
