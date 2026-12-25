---
title: "Eleven Years Tagged '[citation needed]': How A-Z Animals Cited Wikipedia on May 3, 2022 and Cleared Eastern Racer's Unsourced Diet Tag 82 Days Later"
subtitle: "Added unsourced in May 2006 and flagged for citation since April 2011, Wikipedia's juvenile eastern racer diet clause was scraped by an A-Z Animals profile explicitly crediting Wikipedia—then wired back to clear the tag in July 2022"
caseId: "CASE-0137"
citoId: "CITO-10325"
ledgerSlug: "eastern-racer-juvenile-soft-bodied-insects-az-animals"
wikipediaArticle: "Eastern racer"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 15.97
pubDate: "2026-12-25"
author: "Anticitogenesis Forensic Pipeline (Wave 22)"
summary: "In May 2006, an editor added an unsourced behavioral sentence to Eastern racer stating that juveniles 'often consume soft-bodied insects.' Tagged {{Citation needed|date=April 2011}} for more than eleven years, the article was scraped on May 3, 2022 by A-Z Animals—which explicitly listed 'Wikipedia / Accessed May 3, 2022' at the top of its Sources block—before a Wikipedia editor deleted the eleven-year-old tag 82 days later by citing A-Z Animals back onto the clause."
---

## Forensic Overview

Circular `[citation needed]` clearances reach forensic certainty when the external explainer page explicitly timestamps its own read of Wikipedia in its bibliography days before publication. On `Eastern racer` (`pageid=4958245`), an unsourced juvenile-diet sentence added in May 2006 (`T0`) sat in mainspace for nearly sixteen years—carrying an explicit `{{Citation needed|date=April 2011}}` banner for over a decade—before being laundered through a wildlife listicle that openly credited Wikipedia as its primary source.

On May 6, 2022 (`T1`), *A-Z Animals* published an Eastern Racer fact sheet whose `Sources` block leads verbatim with **`Wikipedia / Accessed May 3, 2022`**, paraphrasing the juvenile insect/invertebrate diet sentence alongside Wikipedia's exact multi-country distribution clause (`"United States east of the Rocky Mountains... Mexico, Belize, Guatemala"`). Eighty-two days later, on July 27, 2022 (`T2`), an editor removed `{{Citation needed|date=April 2011}}` by attaching that *A-Z Animals* URL (**CASE-0137**), where it continues to anchor the clause live at `HEAD` ([oldid=1387339813](https://en.wikipedia.org/w/index.php?oldid=1387339813)).

## Sixteen Years Unsourced on Wikipedia (`2006`–`2022`)

MediaWiki revision bisection (skipping a brief January 2007 vandalism/revert pair) establishes the exact origin and pre-`T1` state of the claim:

1. **May 19, 2006 (`T0`)** ([diff=54083646](https://en.wikipedia.org/w/index.php?diff=54083646&oldid=50990190), edit summary: `minor edits`): Added without any inline reference to the diet paragraph:
   > *"Juveniles often consume soft-bodied [[insect]]s, such as [[cricket]]s and [[moth]]s."*
2. **April 10, 2022 (`T1-1d`)** ([oldid=1081990234](https://en.wikipedia.org/w/index.php?oldid=1081990234)): Twenty-six days before `T1` (and twenty-three days before *A-Z Animals* logged its May 3 access date), the sentence still carried its eleven-year-old maintenance tag:
   > *"Juveniles often consume soft-bodied [[insect]]s, such as [[crickets]] and [[moth]]s {{Citation needed|date=April 2011}}."*

## Explicit Wikipedia Attribution in *A-Z Animals* (`T1`) and Tag Clearance (`T2`)

On May 6, 2022 (`2022-05-06T12:56:48+00:00` in JSON-LD `datePublished`), *A-Z Animals* published [Eastern Racer Animal Facts](https://a-z-animals.com/animals/eastern-racer/). Both the dietary summary and geographic range mirror `oldid=1081990234`, and the page's bibliography explicitly discloses the scrape:

> *"Juvenile racers eat insects and other smaller invertebrates. ... Eastern racers are found mainly in the United States east of the Rocky Mountains. There are also populations in Mexico, Belize, Guatemala, and the Canadian provinces of Saskatchewan and British Columbia. ... Sources: Wikipedia / Accessed May 3, 2022"*

On July 27, 2022 ([diff=1100780263](https://en.wikipedia.org/w/index.php?diff=1100780263&oldid=1081990234), edit summary: `/* Behavior */`), an editor trimmed `"such as crickets and moths"` to `"and other small invertebrates"`, deleted `{{Citation needed|date=April 2011}}`, and attached `<ref name="AZAnimals">` directly to the clause.

## Blind Red-Team Audit & Live Status

Pre-`2006` herpetological literature independently documents insectivory in young *Coluber constrictor* (e.g., Shewchuk & Austin, *The Herpetological Journal* 11(4), 2001), so the underlying biological fact is genuine (`CIRCULAR_TEXTUAL_ECHO` rather than a fabricated hoax). Nevertheless, citing an *A-Z Animals* compilation that explicitly derived its profile from `Wikipedia / Accessed May 3, 2022` to clear an eleven-year-old `[citation needed]` banner violates `WP:CIRCULAR`. Because `<ref name="AZAnimals">` remains live on the sentence at `HEAD` ([oldid=1387339813](https://en.wikipedia.org/w/index.php?oldid=1387339813)), editors should replace it with peer-reviewed herpetological literature (such as Ernst & Ernst or Shewchuk & Austin 2001).
