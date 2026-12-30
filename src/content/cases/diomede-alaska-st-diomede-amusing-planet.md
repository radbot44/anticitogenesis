---
title: "Diomede, Alaska and the Blog Post That Explicitly Listed 'Sources: Wikipedia'"
subtitle: "How two 2008 paragraphs marked 'Missing references' came back from Amusing Planet—definite-article quirks intact—to clear two citation-needed tags"
caseId: "CASE-0186"
citoId: "CITO-10469"
ledgerSlug: "diomede-alaska-st-diomede-amusing-planet"
wikipediaArticle: "Diomede, Alaska"
verdict: "CIRCULAR_TEXTUAL_ECHO"
pubDate: "2026-12-29"
author: "Anticitogenesis Forensic Pipeline (Wave 32)"
summary: "Two history paragraphs added to Diomede, Alaska on March 5, 2008 with literal '<!-- Missing references-->' comments—and unidiomatic phrases 'the Little Diomede' and 'the Big Diomede'—were copied on February 28, 2014 by an Amusing Planet post explicitly listing 'Sources: Wikipedia', then cited back twice in 2020 and 2021 to clear two citation-needed tags."
---

## Forensic Overview

Even when an outside writer openly credits Wikipedia in a footer, that disclosure rarely stops the article from being imported back into Wikipedia years later as an independent footnote. In [Diomede, Alaska current revision 1388829208](https://en.wikipedia.org/w/index.php?oldid=1388829208), both paragraphs of the `1648–1867` history section rest on inline citations to a February 2014 *Amusing Planet* post by Kaushik Patowary—whose own footer begins: **`Sources: Wikipedia, PBS, Angus Adventures,`**.

## Unsourced Birth with Hidden HTML Warnings (`T0`)

On March 5, 2008 (`06:04:42Z`), [Diomede, Alaska revision 195982440](https://en.wikipedia.org/w/index.php?diff=195982440&oldid=195978297) added two history paragraphs to **Diomede, Alaska** (`pageid=105561`), adapting phrasing already present on the sister article [Diomede Islands March 4, 2008 revision 195823523](https://en.wikipedia.org/w/index.php?oldid=195823523) and marking both paragraphs with literal HTML comments (`<!-- Missing references-->`):

> *"The first non-native to reach the [[Diomede Islands]] was a Russian explorer [[Semyon Dezhnev]] in [[1648]]. But it was a Danish navigator [[Vitus Bering]] who re-discovered the islands on [[August 16]], [[1728]] and named the islands after martyr [[St. Diomede]] who was celebrated in [[Russian Orthodox Church]] on that date.<!-- Missing references-->"*
>
> *"[[United States]] [[Alaska purchase|purchased Alaska]] from [[Russia]] in [[1867]] which included the Little Diomede. The new boundary was drawn between the two Diomede Islands and the [[Big Diomede]] was left to Russia.<!-- Missing references-->"*

Notice the two distinctive non-idiomatic definite articles in the second paragraph: **`included the Little Diomede`** and **`and the Big Diomede was left to Russia`**. Six years later, at [Diomede, Alaska pre-publication revision 596556232](https://en.wikipedia.org/w/index.php?oldid=596556232) (`2014-02-21T22:45:24Z`), both paragraphs still carried their hidden `<!-- Missing references-->` comments and both definite-article quirks without a single inline source.

## The Amusing Planet Echo (`T1`)

Seven days later, on February 28, 2014, Kaushik Patowary published [Diomede Islands: Two Islands Split by the US-Russian Border and the International Date Line](https://www.amusingplanet.com/2014/02/diomede-islands-two-islands-split-by-us.html) on *Amusing Planet*. Blending the opening clause of `Diomede Islands` with the second paragraph of `Diomede, Alaska`, the post reproduced the exact sequence—including both `"the Little Diomede"` and `"and the Big Diomede was left to Russia"`:

> *"The first European to reach the islands was the Russian explorer Semyon Dezhnyov in 1648. Eighty years later, it was re-discovered by the Danish navigator Vitus Bering on August 16, 1728, the day on which the Russian Orthodox Church celebrates the memory of the martyr St. Diomede."*
>
> *"When the United States purchased Alaska from Russia in 1867, it included the Little Diomede. The new boundary was drawn between the two Diomede Islands and the Big Diomede was left to Russia."*

At the foot of the entry, Patowary explicitly disclosed his sources: `Sources: Wikipedia, PBS, Angus Adventures,`. Direct inspection of the other two linked pages eliminates them as the source of the passage: the [PBS Harriman Expedition Diomede profile](https://www.pbs.org/harriman/current/profiles/diomede.html) mentions only *"St. Diomede's Day, August 16, 1728"* (omitting Dezhnev, 1648, martyr, the Russian Orthodox Church, and the 1867 boundary sentence), while the [Angus Adventures Bering Strait handbook](https://www.angusadventures.com/adventurer-handbook/beringstrait/) contains none of those historical clauses at all.

## Double Re-Citation to Extinguish Two Citation-Needed Tags (`T2`)

In June 2015, a Wikipedia patroller converted the hidden `<!-- Missing references-->` HTML comments into visible `{{citation needed|date=June 2015}}` banners on both paragraphs. Five and six years later, two separate edits used *Amusing Planet* to clear those two banners:

1. **First `T2` (`2020-01-28T12:03:28Z`)**: [Diomede, Alaska revision 937981725](https://en.wikipedia.org/w/index.php?diff=937981725&oldid=927013642) replaced the June 2015 `{{citation needed}}` tag on the 1867 boundary paragraph with the bare *Amusing Planet* URL (expanded into `{{cite web}}` in [Diomede, Alaska revision 1016104192](https://en.wikipedia.org/w/index.php?diff=1016104192&oldid=1012691808) on April 5, 2021).
2. **Second `T2` (`2021-06-23T13:20:28Z`)**: [Diomede, Alaska revision 1030032293](https://en.wikipedia.org/w/index.php?diff=1030032293&oldid=1030032231) (edit summary: *"reference added, removed citation needed template"*) attached `<ref name="AP">` to the August 16, 1728 / martyr St. Diomede sentence and removed the remaining June 2015 `{{citation needed}}` tag.

Both *Amusing Planet* citations remain live side by side at `HEAD` (`revid=1388829208`), whereas the sister article [Diomede Islands current revision 1383136096](https://en.wikipedia.org/w/index.php?oldid=1383136096) does not cite *Amusing Planet*.

## Pre-T0 Prior Art and Verdict Calibration

The underlying historical events—Semyon Dezhnyov's 1648 voyage ([Encyclopaedia Britannica biography of Semyon Dezhnyov](https://www.britannica.com/biography/Semyon-Ivanov-Dezhnyov)), Vitus Bering naming St. Diomede on August 16, 1728 O.S. ([Peter Lauridsen's 1889 biography of Vitus Bering](https://www.gutenberg.org/files/46032/46032-h/46032-h.htm)), and the 1867 U.S.–Russia Treaty of Cession boundary—are well-attested pre-2008 historical facts (`pre_t0_prior_art_found: true`). Because no factual error was fabricated, yet Wikipedia's own 2008 `<!-- Missing references-->` prose (`"the Little Diomede"` / `"and the Big Diomede was left to Russia"`) returned via a blog post that openly listed `Sources: Wikipedia` to clear two `{{citation needed}}` tags, the verdict is **`CIRCULAR_TEXTUAL_ECHO`**.
