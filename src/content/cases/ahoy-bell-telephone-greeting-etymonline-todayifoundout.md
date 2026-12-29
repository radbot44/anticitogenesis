---
title: "Camouflaged as Etymonline.com: How a Circular Today I Found Out Post Hijacked Wikipedia's Footnote on Alexander Graham Bell's 'Ahoy'"
subtitle: "Thirty-five days after Ahoy's citation-needed Bell/Edison sentence sat next to Mr. Burns's 'ahoy-hoy', Today I Found Out linked en.wikipedia.org/wiki/Ahoy_(greeting)—and in 2017 an editor pasted that URL inside <ref name='Online Etymology Dictionary'> while leaving publisher=Etymonline.com intact"
caseId: "CASE-0174"
citoId: "CITO-10430"
ledgerSlug: "ahoy-bell-telephone-greeting-etymonline-todayifoundout"
wikipediaArticle: "Ahoy"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 2.06
pubDate: "2026-12-28"
author: "Anticitogenesis Forensic Pipeline (Wave 30)"
summary: "Created unsourced on September 30, 2009, Wikipedia's Ahoy article stated that Alexander Graham Bell proposed 'ahoy' as the standard telephone greeting before Thomas Edison's 'hello', carrying {Citation needed|date=July 2011} right next to a sentence on Mr. Burns's Simpsons greeting 'ahoy-hoy.' On October 23, 2011, Today I Found Out published an article explicitly linking en.wikipedia.org/wiki/Ahoy_(greeting) in its 'Expand for References' drawer, echoing Wikipedia's Dutch 'hoi' and Czech 'Ahoj' paragraphs and attributing 'ahoy-hoy' to Bell. On July 19, 2017, an editor overwrote the URL inside <ref name='Online Etymology Dictionary'> with Today I Found Out while leaving publisher=Etymonline.com unchanged, where it remains live at HEAD."
---

## Forensic Overview

One of the hardest circular-reporting mutations for human patrollers to spot occurs when an editor overwrites only the `|url=` and `|title=` fields of an existing `{cite web}` template while leaving the surrounding `<ref name="...">` tag and `|publisher=` parameter pointing to a respected reference work (`T2`). Readers scanning the rendered bibliography see `"Today I Found Out. Etymonline.com"` under a footnote named `"Online Etymology Dictionary"`—never realizing the underlying link leads to a 2011 trivia blog post that lists the very same Wikipedia article in its own bibliography (`T1`).

On `Ahoy` (`pageid=24521806`), the unsourced founding stub (`T0` in September 2009) noted Alexander Graham Bell's preference for `"ahoy"` over Thomas Edison's `"hello"`. By September 2011 (`T1-1d`), that sentence carried `{Citation needed|date=July 2011}` immediately beside a sentence on Montgomery Burns's *Simpsons* telephone greeting `"ahoy-hoy"`, alongside paragraphs linking `"ahoy"` to Dutch `"hoi"` and Czech `"ahoj"`. Five weeks later, on October 23, 2011 (`T1`), Daven Hiskey published `"Saying 'Ahoy-Hoy' was at One Time the Preferred Way to Answer the Phone"` on *Today I Found Out*, listing `en.wikipedia.org/wiki/Ahoy_(greeting)` and three other Wikipedia pages in its `Expand for References` drawer while conflating Bell's `"ahoy"` with `"ahoy-hoy"` and repeating the Dutch `"hoi"` and Czech `"Ahoj"` claims. On July 19, 2017 (`T2`, **CASE-0174**), an editor trying to change Bell's `"ahoy"` to `"ahoy-hoy"` hijacked `<ref name="Online Etymology Dictionary">`, swapping in Hiskey's URL while leaving `|publisher=Etymonline.com` untouched—a camouflaged circular footnote that survives live at `HEAD` ([oldid=1391466622](https://en.wikipedia.org/w/index.php?oldid=1391466622)).

## Founding Stub to Citation-Needed Juxtaposition (`2009`–`2011`)

MediaWiki revision snapshots document the pre-`T1` layout:

1. **September 30, 2009 (`T0`)** ([oldid=317010321](https://en.wikipedia.org/w/index.php?oldid=317010321)): Founding revision of `Ahoy`, completely unsourced:
   > *"[[Telephone]] inventor [[Alexander Graham Bell]] originally suggested "ahoy" be adopted as the standard greeting when answering a telephone, before [[Hello|"Hello"]] (suggested by [[Thomas Edison]]) became common."*
2. **September 18, 2011 (`T1-1d`)** ([oldid=451065144](https://en.wikipedia.org/w/index.php?oldid=451065144)): Tagged `{Citation needed|date=July 2011}` directly ahead of *The Simpsons* `"ahoy-hoy"` sentence, alongside unsourced Dutch `"hoi"` and Czech/Slovak `"ahoj"` sections:
   > *"[[Telephone]] inventor [[Alexander Graham Bell]] originally suggested "ahoy" be adopted as the standard greeting when answering a telephone, before "[[Hello]]" (suggested by [[Thomas Edison]]) became common.{Citation needed|date=July 2011} In [[The Simpsons]], [[Mr Burns]] is usually heard answering the phone with the greeting "ahoy-hoy"."*

## Explicit Wikipedia Backlinks on *Today I Found Out* (`T1`) and Template Hijack (`T2`)

On October 23, 2011 (`article:published_time: 2011-10-23T09:20:01+00:00`), Daven Hiskey published [Saying 'Ahoy-Hoy' was at One Time the Preferred Way to Answer the Phone](https://www.todayifoundout.com/index.php/2011/10/saying-ahoy-hoy-was-at-one-time-the-preferred-way-to-answer-the-phone/), fusing Bell's `"ahoy"` with `"ahoy-hoy"` and echoing the Dutch/Czech origin claims (note that Czech *ahoj* is historically borrowed *from* English sailors' *ahoy*, not the reverse):

> *"The very brief popularity of this telephone greeting stemmed from the fact the 'ahoy-hoy' was Alexander Graham Bell's preferred way to answer the phone... The most popular theory as to the origin of 'hoy' is that it derives from the Dutch word 'hoi', meaning 'hello'. An alternate widely accepted theory states that it came from the Czech word 'Ahoj', also meaning something to the effect of 'hello'."*

Raw HTML inspection of `Expand for References` confirms four direct Wikipedia links: `en.wikipedia.org/wiki/Ahoy_%28greeting%29`, `en.wikipedia.org/wiki/Hello`, `en.wikipedia.org/wiki/Invention_of_the_telephone#Telephone_Pioneers`, and `en.wikipedia.org/wiki/Thomas_Alva_Edison`.

After an intermediate editor had replaced the 2011 `[citation needed]` tag with `<ref name="Online Etymology Dictionary">` (`etymonline.com/index.php?search=hello`), revision [diff=791358897](https://en.wikipedia.org/w/index.php?diff=791358897&oldid=787925591) (July 19, 2017) mutated Bell's `'ahoy'` to `'ahoy-hoy'` and overwrote `|url=`, `|title=`, and `|date=` inside `<ref name="Online Etymology Dictionary">` with Hiskey's *Today I Found Out* URL while leaving `|publisher=Etymonline.com|accessdate=2013-02-01` behind. Even after a later editor restored Bell's `'ahoy'`, the hijacked footnote remained wired onto the sentence.

## Blind Red-Team Audit & Remediation

Archival scholarship—most notably Allen Koenigsberg's December 1987 *Antique Phonograph Monthly* study and William Grimes's March 5, 1992 *New York Times* report ([documented via Project MUSE / The Papers of Thomas A. Edison](https://muse.jhu.edu/pub/1/oa_edited_volume/chapter/974256))—independently establishes Edison's August 15, 1877 `"Hello!"` letter against Bell's `"Ahoy!"` (`CIRCULAR_TEXTUAL_ECHO`). Editors on `Ahoy` should delete the misattributed *Today I Found Out* / `Etymonline.com` hybrid `<ref>` and cite Koenigsberg (1987), Grimes (1992), or *The Papers of Thomas A. Edison* directly.
