---
title: "Samurai Jack Season 5 and the AwesomeCon 2016 Semantic-Inversion Loop"
subtitle: "How an unsourced convention-floor note tagged [citation needed] was inverted by ComicBook.com and wired back onto the contradictory Wikipedia sentence within 24 hours"
caseId: "CASE-0087"
citoId: "CITO-10166"
ledgerSlug: "samurai-jack-season-5-phil-lamarr-awesomecon-inversion"
wikipediaArticle: "Samurai Jack season 5"
verdict: "CERTIFIED_CITOGENESIS"
lagYears: 0.6
pubDate: "2026-12-19"
author: "Anticitogenesis Forensic Pipeline (Wave 12)"
summary: "An unsourced June 2016 report on Samurai Jack season 5 claiming Phil LaMarr declined to confirm his return at AwesomeCon 2016 was misread and inverted by ComicBook.com on January 23, 2017, wired back the next day to clear a [citation needed] tag, and removed hours later after a {{Circular reporting}} flag."
---

## Forensic Overview

On June 16, 2016 (`revid=725580476`), shortly after Washington, D.C.'s AwesomeCon 2016, an unsourced convention report was added to **Samurai Jack season 5**:

> *"At AwesomeCon 2016 in [[Washington, DC]], [[Phil Lamarr]] declined to confirm that he would return to voice the title character, but noted the significance of his not being allowed to confirm or deny his involvement."*

No entertainment outlet had reported the remark, and in July 2016 editors tagged the sentence `{{citation needed|date=July 2016}}`. Seven months later, on January 23, 2017, *ComicBook.com* published a premiere-date story that drew on Wikipedia's *Development* section while inverting its meaning—writing that although LaMarr was initially unable to comment, *"the actor was later able to do so following an appearance at AwesomeCon 2016."* The very next morning (`revid=761714227`, January 24, 2017), an editor deleted `{{citation needed|date=July 2016}}` and attached *ComicBook.com* directly to the original `"declined to confirm at AwesomeCon 2016"` sentence—creating an instant circular contradiction caught by editors later that day (`revid=761797055`, `{{Circular reporting|date=January 2017}}`).

## Chronology (T0 -> T1 -> T2 -> T3)

- **T0 (2016-06-16, `revid=725580476`)**: Unsourced AwesomeCon 2016 sentence added to *Samurai Jack season 5* (absent in parent `revid=725571759`).
- **T1-1d (2017-01-22, `revid=761418417`)**: Sentence carries `{{citation needed|date=July 2016}}` 24 hours before `T1`.
- **T1 (2017-01-23)**: Megan Peters's article on [*ComicBook.com*](https://comicbook.com/anime/news/new-samurai-jack-season-premiere-date-revealed/) (original URL path `/2017/01/23/`, verified via [Wayback 2017-01-25](https://web.archive.org/web/20170125154037/http://comicbook.com:80/anime/2017/01/23/new-samurai-jack-season-premiere-date-revealed)) echoes the AwesomeCon 2016 anchor while inverting the outcome.
- **T2 (2017-01-24, `revid=761714227`)**: Clears `{{citation needed|date=July 2016}}` by citing *ComicBook.com* directly on the AwesomeCon 2016 sentence.
- **T3 (2017-01-24, `revid=761798828`)**: Removes the AwesomeCon sentence and circular *ComicBook.com* citation after an intermediate `{{Circular reporting|date=January 2017}}` tag (`revid=761797055`).

## Blind Red-Team Verification

- **CMS Migration Trap Check (`Trap C1`)**: Live *ComicBook.com* JSON-LD displays a post-migration timestamp of `2017-09-06T01:22:00Z`, which superficially looks newer than `T2` (`2017-01-24`). Unwrapping the pre-migration `/anime/2017/01/23/` URL in the Wayback Machine (`20170125154037`) proves `T1` truly published on **January 23, 2017**, 1 day before `T2`.
