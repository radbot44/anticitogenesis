---
title: "Seventeen Years in the Lead: How Far Out Magazine Recycled Wikipedia's 'Monty Python' Opening Into Its Own Footnote"
subtitle: "Authored unsourced on Wikipedia in October 2006, a three-sentence lead characterization of Monty Python's Flying Circus was copied clause-for-clause by Far Out Magazine in 2021 and cited back in 2023"
caseId: "CASE-0133"
citoId: "CITO-10310"
ledgerSlug: "monty-python-self-contained-comedy-team-discarding-rules-farout"
wikipediaArticle: "Monty Python"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 14.5
pubDate: "2026-12-24"
author: "Anticitogenesis Forensic Pipeline (Wave 21)"
summary: "On October 21, 2006, a Wikipedia contributor drafted an unsourced critical summary in the lead of Monty Python describing the troupe as 'a self-contained comedy team responsible for both writing and performing their work' whose 'creative control allowed them to experiment with form and content, discarding the established rules of television comedy.' Fourteen and a half years later, Far Out Magazine lifted three consecutive sentences from Monty Python's Wikipedia lead almost word-for-word, and in November 2023 an editor attached that Far Out Magazine article directly onto the 2006 sentence as its inline reference."
---

## Forensic Overview

High-traffic Wikipedia leads (`WP:LEAD`) exert enormous gravitational pull on pop-culture journalism: writers summarizing a band, film, or comedy troupe before pivoting to an anecdote routinely paraphrase two or three consecutive sentences from Wikipedia's opening paragraphs. When a later Wikipedia editor runs a lead-sourcing pass and attaches that magazine article back onto the very sentence the journalist paraphrased, Wikipedia ends up citing a mirror reflection of its own sixteen-year-old editorial prose.

On October 21, 2006, an editor expanding the lead of `Monty Python` (`pageid=18942`) wrote an unsourced critical synthesis describing the group as `"a self-contained comedy team responsible for both writing and performing their work"` whose `"creative control allowed them to experiment with form and content, discarding the established rules of television comedy."` Fourteen and a half years later, on April 20, 2021, *Far Out Magazine* lifted that sentence—together with both the preceding `stream-of-consciousness` sentence and the following `began making films, including Monty Python and the Holy Grail (1975)` clause—nearly verbatim. On November 27, 2023, an editor attached that *Far Out Magazine* URL directly onto Wikipedia's 2006 lead sentence (**CASE-0133**), where it remains live as `<ref name="Handmade">` at `HEAD` ([oldid=1390401155](https://en.wikipedia.org/w/index.php?oldid=1390401155)).

## Fourteen Years of Unsourced Lead Prose (`2006`–`2021`)

MediaWiki revision bisection verifies that the compound sentence originated as unsourced Wikipedia prose:

1. **October 21, 2006 (`T0`)** ([diff=82774057](https://en.wikipedia.org/w/index.php?diff=82774057&oldid=82593334)): Added to the opening section of `Monty Python` with zero inline citations (absent in parent revision `82593334`):
   > *"The group's influence on comedy has often been compared to [[The Beatles]]' influence on [[music]]: a self-contained comedy team responsible for both writing and performing their work, the Pythons' creative control allowed them to experiment with form and content, discarding the established rules of television comedy and breaking new ground for those who came after"*
2. **April 7, 2021 (`T1-1d`)** ([oldid=1016532923](https://en.wikipedia.org/w/index.php?oldid=1016532923)): Thirteen days before `T1`, the lead paired two adjacent unsourced blocks:
   > *"Loosely structured as a sketch show, but with an innovative [[Stream of consciousness writing|stream-of-consciousness]] approach aided by Gilliam's animation, it pushed the boundaries of what was acceptable in style and content. A self-contained comedy team responsible for both writing and performing their work, the Pythons had creative control which allowed them to experiment with form and content, discarding rules of television comedy. Following their television work, they began making films, including ''[[Monty Python and the Holy Grail]]'' (1975)..."*

## Three-Sentence Lead Scrape in *Far Out Magazine* (`T1`) and Attachment (`T2`)

On April 20, 2021 (`datePublished: 2021-04-20T07:00:30+00:00`), *Far Out Magazine* published [George Harrison's remarkable love affair with Monty Python](https://web.archive.org/web/20250728181953/https://faroutmagazine.co.uk/george-harrison-love-affair-with-monty-python/). Comparing its background paragraph against `oldid=1016532923` exposes a continuous, clause-by-clause rewrite of all three Wikipedia sentences in sequence:

> *"...the show was loosely structured as a sketch show but featured a highly innovative stream-of-consciousness approach, aided by the absurd animation of Terry Gilliam. In a style indicative of the time, it pushed the boundaries of what was acceptable in style and content. This was not the only ground-breaking element of 'The Pythons'. They were a self-contained team of comics, responsible for the writing and performance of their work. This gave them total creative control, allowing them to experiment with form and content, discarding the rules of television comedy. Following the success of Flying Circus, they began making films, and the first of these, Monty Python and the Holy Grail, released in 1975..."*

Every single lexical hinge—`loosely structured as a sketch show`, `innovative stream-of-consciousness approach`, `aided by ... Gilliam`, `pushed the boundaries of what was acceptable in style and content`, `self-contained [comedy team / team of comics]`, `responsible for [both / the] writing and perform[ing/ance] [of] their work`, `creative control`, `experiment with form and content, discarding [the] rules of television comedy`, and `began making films ... Monty Python and the Holy Grail (1975)`—was lifted in order from Wikipedia's April 2021 lead. On November 27, 2023 ([diff=1187114342](https://en.wikipedia.org/w/index.php?diff=1187114342&oldid=1187051316), edit summary: `source`), an editor attached that exact *Far Out Magazine* article onto the 2006 `"discarding rules of television comedy"` sentence.

## Blind Red-Team Audit & Live Status

Pre-`2006` print and web sweeps returned zero independent matches for `"self-contained comedy team"` or `"experiment with form and content, discarding"` paired with *Monty Python*. Because `<ref name="Handmade">` remains attached directly to that lead sentence at `HEAD` ([oldid=1390401155](https://en.wikipedia.org/w/index.php?oldid=1390401155)) (in addition to sourcing a later HandMade Films sentence), editors should detach *Far Out Magazine* from the 2006 critical characterization and replace it with published television scholarship (such as Marcia Landy's *Monty Python's Flying Circus* or Robert Hewison's *Monty Python: The Case Against*).
