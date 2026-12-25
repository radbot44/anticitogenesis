---
title: "'Citations People, CITATIONS!': How a Wikipedia-Sourced A-Z Animals Profile Was Wired Back onto Scarlet Kingsnake's 2014 Coral-Snake Sympatry Clause"
subtitle: "Eight years after an editor added an unsourced Micrurus fulvius mimicry and partial-sympatry clause, A-Z Animals scraped Wikipedia—explicitly linking en.wikipedia.org in its bibliography—and was cited back onto the sentence in June 2023"
caseId: "CASE-0138"
citoId: "CITO-10326"
ledgerSlug: "scarlet-kingsnake-eastern-coral-snake-sympatric-az-animals"
wikipediaArticle: "Scarlet kingsnake"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 7.99
pubDate: "2026-12-25"
author: "Anticitogenesis Forensic Pipeline (Wave 22)"
summary: "On January 30, 2014, an editor expanded Scarlet kingsnake with an unsourced clause noting its resemblance to and partial sympatry with the venomous eastern coral snake (Micrurus fulvius). Eight years later, on January 25, 2022, A-Z Animals published a Scarlet Kingsnake profile explicitly citing Wikipedia in its bibliography; on June 11, 2023, a citation-drive edit attached that A-Z Animals URL directly to the 2014 clause, where it remains live today."
---

## Forensic Overview

Well-intentioned citation-drive edits frequently close circular reporting loops when editors grab top-ranked wildlife explainers without checking those explainers' own source footers. On `Scarlet kingsnake` (`pageid=610844`), an unsourced taxonomic and ecological clause added in January 2014 (`T0`) noted that *Lampropeltis elapsoides* resembles the venomous eastern coral snake (*Micrurus fulvius*) `"and with which the scarlet kingsnake is partly sympatric."`

Almost eight years to the day later, on January 25, 2022 (`T1`), *A-Z Animals* published its Scarlet Kingsnake fact sheet echoing the venomous coral-snake mimicry comparison while explicitly citing **`Wikipedia, Available here: https://en.wikipedia.org/wiki/Micrurus_fulvius `** (displayed on the live CMS template as `Wikipedia / Accessed January 23, 2022`). Five hundred and two days later, on June 11, 2023 (`T2`), an editor conducting a rapid citation sweep (`"citations people, CITATIONS! I added a few!"`) wired that *A-Z Animals* page directly onto the 2014 `Micrurus fulvius` / `partly sympatric` sentence (**CASE-0138**), where it remains live at `HEAD` ([oldid=1390667090](https://en.wikipedia.org/w/index.php?oldid=1390667090)).

## Eight Years Unsourced on Wikipedia (`2014`–`2022`)

Direct MediaWiki revision diffs track the sentence across its eight-year unsourced lifespan:

1. **January 30, 2014 (`T0`)** ([diff=593056939](https://en.wikipedia.org/w/index.php?diff=593056939&oldid=589785810), edit summary: `Taxomonic accuracy, habitat additions, development of coloration.`): Introduced without citation:
   > *"...which included the coral snake ''([[Micrurus fulvius]])'', a [[venomous]] [[species]] which the scarlet kingsnake resembles and with which the scarlet kingsnake is partly [[sympatric]]."*
2. **January 15, 2022 (`T1-1d`)** ([oldid=1065777092](https://en.wikipedia.org/w/index.php?oldid=1065777092)): Eight days before *A-Z Animals* logged its January 23 Wikipedia access date, the clause stood virtually unchanged and still completely unsourced:
   > *"...which included the eastern coral snake ''([[Micrurus fulvius]])'', a [[venomous]] [[species]] which the scarlet kingsnake resembles and with which the scarlet kingsnake is partly [[sympatric]]."*

## Explicit Wikipedia Bibliography in *A-Z Animals* (`T1`) and Laundering (`T2`)

Archived ten days after publication on February 5, 2022 ([Wayback snapshot of A-Z Animals](https://web.archive.org/web/20220205165114/https://a-z-animals.com/animals/scarlet-kingsnake/), `datePublished: 2022-01-25T14:47:11+00:00`), the *A-Z Animals* profile summarizes the coral-snake mimicry relationship (dropping the technical word `"sympatric"`) and explicitly lists English Wikipedia in its source list:

> *"Its colors mimic those of the coral snake, which is venomous. ... Wikipedia, Available here: https://en.wikipedia.org/wiki/Micrurus_fulvius"*

On June 11, 2023 ([diff=1159542222](https://en.wikipedia.org/w/index.php?diff=1159542222&oldid=1159539828)), while clearing a `{{cn|date=May 2023}}` tag on the adjacent range sentence, an editor attached `a-z-animals.com/animals/scarlet-kingsnake/` directly to the `partly sympatric` sentence.

## Blind Red-Team Audit & Live Status

Batesian mimicry and partial geographic overlap between *Lampropeltis elapsoides* and *Micrurus fulvius* are well-established in pre-`2014` herpetology (e.g., Conant & Collins 1998; Harper & Pfennig 2008), confirming `CIRCULAR_TEXTUAL_ECHO`. In addition to violating `WP:CIRCULAR` via its explicit Wikipedia bibliography entry, *A-Z Animals* never uses or verifies the ecological term `"partly sympatric"` that it is cited to support at `HEAD` ([oldid=1390667090](https://en.wikipedia.org/w/index.php?oldid=1390667090)). Editors should replace the circular *A-Z Animals* footnote with Harper & Pfennig (2008) or Conant & Collins (1998).
