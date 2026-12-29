---
title: "Hidden Under 'Expand for References': How Today I Found Out Paraphrased Wikipedia's Unreferenced Rheum Lead and Became Its Medical Footnote"
subtitle: "Eighteen months after an unsourced rewrite grouped eye, nose, and mouth sleep discharge with 'gound' and 'dust, blood cells, skin cells' on Rheum, Today I Found Out echoed every clause while linking en.wikipedia.org/wiki/Rheum—and has anchored two lead sentences on Wikipedia since June 2012"
caseId: "CASE-0173"
citoId: "CITO-10429"
ledgerSlug: "rheum-eyes-nose-mouth-gound-todayifoundout"
wikipediaArticle: "Rheum"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 1.51
pubDate: "2026-12-28"
author: "Anticitogenesis Forensic Pipeline (Wave 30)"
summary: "On August 21, 2009, an editor rewrote Wikipedia's Rheum stub without inline sources to define rheum as thin mucus discharged from the 'eyes, nose, or mouth during sleep' that dries as a crust in the corners, composed of conjunctival mucin, 'blood cells, skin cells, or dust,' and known in the eyes as 'gound.' While the article still carried an {Unreferenced} banner in February 2011, Today I Found Out published 'What the Sleep In Your Eyes Is,' reproducing the exact multi-part sequence and linking en.wikipedia.org/wiki/Rheum inside its collapsed 'Expand for References' drawer. On June 5, 2012, an editor cited that Today I Found Out post back onto Rheum's opening sentences, where two named footnotes remain live at HEAD."
---

## Forensic Overview

Collapsed bibliography drawers on early-2010s trivia sites (`"Expand for References"`) frequently conceal direct same-article circularity: a reader or Wikipedia editor sees clean prose without inline hyperlinks, overlooks the collapsed `<div>` at the bottom of the post linking straight back to the target Wikipedia article, and cites the trivia explainer to clear an unreferenced lead (`T2`).

On `Rheum` (`pageid=340429`), an August 2009 rewrite (`T0`) synthesized a distinctive multi-clause lead definition combining `"eyes, nose, or mouth during sleep"`, crusting `"in the corners of the eyes or mouth, on the eyelids, or under the nose"`, `"mucin discharged from the cornea or conjunctiva"`, `"blood cells, skin cells, or dust"`, the archaic ocular noun `"gound"`, and tear-film clearance by daytime blinking. Nineteen days after revision `412118831` (`T1-1d`, still carrying `{Unreferenced|date=January 2010}`), Daven Hiskey published `"What the 'Sleep' In Your Eyes Is"` on *Today I Found Out* (`T1`), marching through the exact same sequence and explicitly listing `en.wikipedia.org/wiki/Rheum` (alongside four related Wikipedia anatomy pages) inside its collapsed `Expand for References` block. Sixteen months later, on June 5, 2012 (`T2`, **CASE-0173**), an editor wired Hiskey's article onto `Rheum`'s opening sentences (`edit summary: added some sources`), where `<ref name="hiskey">` still anchors two lead sentences at `HEAD` ([oldid=1380716773](https://en.wikipedia.org/w/index.php?oldid=1380716773)).

## Eighteen Months Under an Unreferenced Banner (`2009`–`2011`)

MediaWiki diffs isolate the unsourced composite lead:

1. **August 21, 2009 (`T0`)** ([diff=309301253](https://en.wikipedia.org/w/index.php?diff=309301253&oldid=309296336)): Replaced an eye-only slang list carrying fifteen `{fact}` tags (`parentid=309296336`) with the unsourced multi-clause definition:
   > *"'''Rheum''' ... is thin mucus naturally discharged as a watery substance from the [[eye]]s, [[nose]], or [[mouth]] during sleep (contrast [[mucopurulent discharge]]). Rheum dries and gathers as a crust in the corners of the eyes or mouth, on the eyelids, or under the nose. It is formed by a combination of [[mucus]] (in the case of the eyes, consisting of [[mucin]] discharged from the [[cornea]] or [[conjunctiva]]), [[dried nasal mucus|nasal mucus]], [[blood cell]]s, [[skin|skin cell]]s, or dust."*
2. **February 5, 2011 (`T1-1d`)** ([oldid=412118831](https://en.wikipedia.org/w/index.php?oldid=412118831)): Tagged at the top with `{Unreferenced|date=January 2010}`, retaining the exact `"eyes, nose or mouth during sleep"`, `"blood cells, skin cells, or dust"`, `"gound"`, and waking-blinking nasolacrimal clearance paragraphs without inline footnotes on the physiology claims.

## Same-Article Backlink on *Today I Found Out* (`T1`) and Lead Laundering (`T2`)

On February 24, 2011 (`article:published_time: 2011-02-24T07:00:49+00:00`; displayed byline February 23, 2011), Daven Hiskey published [What the "Sleep" In Your Eyes Is](https://www.todayifoundout.com/index.php/2011/02/what-the-sleep-in-your-eyes-is/), compressing Wikipedia's lead paragraph into its second paragraph and waking-blinking explanation into its fourth:

> *"'Sleep' is a type of 'rheum', which is the name for discharge from your nose, mouth or eyes during sleep. More specifically, eye rheum is known as 'gound'. Gound is made up of a mixture of dust, blood cells, skin cells, etc. mixed with mucus secreted by the conjunctiva, as well as an oily substance from the meibomian glands."*

Inspecting the raw HTML of the collapsed `Expand for References` drawer reveals five direct English Wikipedia source links: `en.wikipedia.org/wiki/Sebaceous_gland`, `en.wikipedia.org/wiki/Meibomian_gland`, `en.wikipedia.org/wiki/Rheum`, `en.wikipedia.org/wiki/Mucin`, and `en.wikipedia.org/wiki/Allergic_conjunctivitis`.

On June 5, 2012 ([diff=496169146](https://en.wikipedia.org/w/index.php?diff=496169146&oldid=496149208), edit summary: `added some sources`), an editor attached Hiskey's post to three places in `Rheum`'s opening paragraph, later consolidated into `<ref name="hiskey">` on the first two sentences of the article.

## Blind Red-Team Audit & Remediation

While individual medical and lexical components—such as dialectal *gound* in [James Orchard Halliwell’s dictionary, p. 412](https://archive.org/details/dictionaryofarch01hall/page/n423/mode/1up) and tear-film mucin/meibum composition in ophthalmology textbooks—predate 2009 (`CIRCULAR_TEXTUAL_ECHO`), Hiskey's post explicitly cites `en.wikipedia.org/wiki/Rheum` as its source and mirrors Wikipedia's composite phrasing. Editors on `Rheum` should remove `<ref name="hiskey">` and replace it with peer-reviewed ophthalmology or medical-dictionary references.
