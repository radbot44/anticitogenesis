---
title: "Twenty-Three Hours From Wiki to Blog: How Today I Found Out Echoed Common ostrich's 'Mound of Earth' and 'Heat Haze' Prose With a Direct Backlink"
subtitle: "One day after Wikipedia's August 11, 2010 Ostrich revision paired 'mound of earth from a distance' with 'heat haze of the hot, dry air', Today I Found Out paraphrased both phrases while linking en.wikipedia.org/wiki/Ostrich—and has cited that sentence back on Wikipedia since 2012"
caseId: "CASE-0180"
citoId: "CITO-10444"
ledgerSlug: "common-ostrich-mound-of-earth-heat-haze-todayifoundout"
wikipediaArticle: "Common ostrich"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 4.46
pubDate: "2026-12-29"
author: "Anticitogenesis Forensic Pipeline (Wave 31)"
summary: "On February 24, 2006, an editor added an unsourced explanation to Ostrich (now Common ostrich) stating that prone ostriches 'appear as a mound of earth from a distance' aided by shimmering hot, dry air—phrasing refined by August 11, 2010 into 'mound of earth from a distance' and 'heat haze of the hot, dry air.' Twenty-three hours later, on August 12, 2010, Today I Found Out published 'Ostriches Don't Hide Their Heads in the Sand,' reproducing the 'heat haze' + 'mound of dirt in the distance' pairing and explicitly linking en.wikipedia.org/wiki/Ostrich inside its collapsed 'Expand for References' block. Added back to Common ostrich on November 7, 2012, <ref name=Hiskey/> remains live on that exact sentence at HEAD."
---

## Forensic Overview

Even on flagship biology articles with dozens of scholarly citations, legacy trivia footnotes attached over a decade ago often survive silently beside academic books. When a blog post published twenty-three hours after a Wikipedia snapshot reproduces a multi-factor descriptive image evolved across years of unsourced wiki edits—and explicitly lists `en.wikipedia.org/wiki/Ostrich` in its collapsed reference list (`T1`)—retaining that blog footnote on the parent sentence (`T2`) preserves an active circular loop.

On `Common ostrich` (`pageid=22544`, titled `Ostrich` prior to species split), an unsourced February 2006 edit (`T0`) embellished the bird's well-known neck-flattening behavior with a specific visual mechanism: appearing `"as a mound of earth from a distance"` aided by `"the 'flickering' of the hot, dry air"` (subsequently edited on Wikipedia into `"the heat haze of the hot, dry air"`, `T1-1d` on August 11, 2010). Less than twenty-four hours later, on August 12, 2010 (`T1`), Daven Hiskey published `"Ostriches Don't Hide Their Heads in the Sand"` on *Today I Found Out*, reproducing the `"heat haze"` + `"mound of dirt in the distance"` pairing alongside Wikipedia's speed and kick statistics while explicitly linking `en.wikipedia.org/wiki/Ostrich` under `Expand for References`. On November 7, 2012 (`T2`, **CASE-0180**), an editor cited Hiskey's post on the prone-camouflage passage, and subsequent consolidation placed `<ref name=Hiskey/>` directly on the `"mound of earth from a distance, aided by the heat haze"` sentence, where it remains live at `HEAD` ([oldid=1393190008](https://en.wikipedia.org/w/index.php?oldid=1393190008)).

## Four Years of Unsourced Refinement (`2006`–`2010`)

MediaWiki diffs trace the exact two-part visual explanation:

1. **February 24, 2006 (`T0`)** ([diff=41043748](https://en.wikipedia.org/w/index.php?diff=41043748&oldid=40946467), edit summary: `/* Behavior */`): Expanded parent revision `40946467` (which ended at `"lay their head and neck flat on the ground."`) without any source:
   > *"When lying down and hiding from predators, the birds are known to lay their head and neck flat on the ground, making them appear as a mound of earth from a distance. This even works for the males, as they hold wings and tail low, the "flickering" of the hot, dry air that often occurs in their habitat aiding to make them appear as a nondescript dark lump."*
2. **August 11, 2010 (`T1-1d`)** ([oldid=378351607](https://en.wikipedia.org/w/index.php?oldid=378351607)): Twenty-three hours before `T1`, still completely unsourced and now pairing `"mound of earth from a distance"` with `"the heat haze of the hot, dry air"`.

## Explicit `en.wikipedia.org/wiki/Ostrich` Backlink (`T1`) and Attachment (`T2`)

On August 12, 2010 (`article:published_time: 2010-08-12T11:15:58+00:00`), Daven Hiskey published [Ostriches Don't Hide Their Heads in the Sand](https://www.todayifoundout.com/index.php/2010/08/ostriches-dont-hide-their-heads-in-the-sand/), echoing Wikipedia's `"heat haze"` + `"mound"` mechanism:

> *"Given that they tend to live in very hot savannas in Africa, the heat haze, combined with how low they are to the ground, will make them appear just a mound of dirt in the distance to many predators."*

Inspecting the raw HTML of the collapsed `Expand for References` drawer reveals three links, culminating in an explicit self-link to the target Wikipedia article: `en.wikipedia.org/wiki/Ostrich`.

On November 7, 2012 ([diff=521769482](https://en.wikipedia.org/w/index.php?diff=521769482&oldid=521225282), edit summary: `/* Social and seasonal behaviour */`), an editor attached Hiskey's URL to the prone-hiding passage, later consolidated into `<ref name=Hiskey/>` directly on the `"mound of earth from a distance, aided by the heat haze"` sentence.

## Blind Red-Team Audit & Remediation

While basic prone neck-flattening by ostriches is documented in standard zoology and art-symbolism handbooks (including Hope B. Werness's 2006 *Continuum Encyclopedia of Animal Symbolism in Art*, co-cited as `<ref name=Werness/>` at `HEAD`, `CIRCULAR_TEXTUAL_ECHO`), Hiskey's 2010 blog post explicitly cites `en.wikipedia.org/wiki/Ostrich` and echoes Wikipedia's unsourced `"mound of earth"` + `"heat haze"` prose. Editors on `Common ostrich` should remove `<ref name=Hiskey/>` and verify whether `<ref name=Werness/>` or a peer-reviewed ornithology monograph (such as Davies 2002, *Ratites and Tinamous*) supports the heat-haze detail.
