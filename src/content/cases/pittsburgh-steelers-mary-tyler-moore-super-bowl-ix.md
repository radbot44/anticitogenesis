---
title: "Pittsburgh Steelers: The Double-Laundered Mary Tyler Moore Super Bowl IX Loop"
subtitle: "First sourced to a 2008 Wikipedia scraper mirror and then re-laundered via a Bing text-fragment search hit to Yardbarker"
caseId: "CASE-0057"
citoId: "CITO-10096"
ledgerSlug: "pittsburgh-steelers-mary-tyler-moore-super-bowl-ix"
wikipediaArticle: "Pittsburgh Steelers"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 7.03
pubDate: 2026-12-16
author: "Joshua Callahan"
summary: "First added to Pittsburgh Steelers in January 2011 via a verbatim scraper mirror of Wikipedia's unsourced 2006 Super Bowl IX trivia paragraph (and tagged [citation needed] in May 2018), The Mary Tyler Moore Show bullet was echoed by Yardbarker in January 2018 and pasted back via a Bing #:~:text= link in May 2022."
---

## Forensic Overview

On Saturday, January 11, 1975—the night before Super Bowl IX between the Minnesota Vikings and Pittsburgh Steelers—CBS aired *The Mary Tyler Moore Show* Season 5, Episode 17 (*"Systematically Speaking"*), set at fictional Minneapolis station WJM-TV, in which the Vikings win the Super Bowl and Mary Tyler Moore voices a tongue-in-cheek apology over the closing credits to Pittsburgh Steelers fans should Pittsburgh win the real game tomorrow.

While the television broadcast itself is historically real, its citation history on English Wikipedia's `Pittsburgh Steelers` article underwent **two consecutive circular-reporting loops**:

1. **Loop 1 (Wikipedia -> Scraper Mirror -> Wikipedia, 2006–2011)**: On October 31, 2006 (`Super Bowl IX` `revid 84752844`), an unsourced paragraph was added to `Super Bowl IX` beginning *"''[[The Mary Tyler Moore Show]]'' on [[CBS]] (which was set in Minneapolis) used this game as a plotline on the Saturday night before the game..."* and concluding *"And, as it turned out, her apology did go into effect."* A travel-package site (`superbowlconcierge.com`) scraped the entire `Super Bowl IX` Wikipedia page verbatim in 2008. On January 21, 2011 (`T0`, [diff 409213500](https://en.wikipedia.org/w/index.php?diff=409213500&oldid=409020796)), an editor added `*The January 11, 1975 episode of the ''[[Mary Tyler Moore Show]]'' used the teams first Super Bowl as the plot device` to `Pittsburgh Steelers`, citing that `superbowlconcierge.com` Wikipedia mirror. When the mirror went offline, an editor stripped the dead bare URL on May 18, 2018 (`revid 841885849`) and replaced it with `{{citation needed|date=May 2018}}`.
2. **Loop 2 (Wikipedia -> Yardbarker -> Bing Text-Fragment Launder, 2018–2022)**: On January 31, 2018 (`T1`, verified via JSON-LD `datePublished` beneath annual Super Bowl CMS refreshes through `2025-02-09`), [Yardbarker](https://www.yardbarker.com/nfl/articles/the_strangest_fact_or_story_from_every_super_bowl/s1__25590386) published *"The strangest fact or story from every Super Bowl"*, condensing Wikipedia's unsourced `Super Bowl IX` paragraph clause-for-clause in exact sequence (*"used Super Bowl IX as part of the plot of an episode that aired the night before the game. On the show, which was set in Minneapolis, the Vikings won the game... Moore herself apologized in advance to Steelers fans... the apology... was successful"*) while omitting both the episode title (*"Systematically Speaking"*) and the `January 11, 1975` airdate. Four years later, on May 9, 2022 (`T2`, [diff 1086950966](https://en.wikipedia.org/w/index.php?diff=1086950966&oldid=1086950828)), an editor searched Bing for the tagged sentence and cleared `{{citation needed|date=May 2018}}` by pasting the raw Bing `#:~:text=The%20%22Mary%20Tyler%20Moore%20Show%22%20used%20Super%20Bowl...` fragment URL (still preserved inside `<ref name="p506">` at `2026-12-16` HEAD, `revid 1382403068`).

## Chronological Audit Trail

1. **Sibling Genesis (`Super Bowl IX` `revid 84752844`, 2006-10-31T02:10:21Z)**: Unsourced five-sentence trivia paragraph enters `Super Bowl IX`.
2. **T0 Origin on `Pittsburgh Steelers` (`revid 409213500`, 2011-01-21T19:22:02Z)**: Bullet enters `Pittsburgh Steelers` backed only by a dead-on-arrival Wikipedia scraper mirror ([diff](https://en.wikipedia.org/w/index.php?diff=409213500&oldid=409020796)).
3. **T1-1d Snapshot (`revid 822035075`, 2018-01-24T01:06:48Z; tagged `{{citation needed|date=May 2018}}` at `revid 841885849` -> `1070410890`)**: Unsourced on `Pittsburgh Steelers` and `Super Bowl IX` (`revid 815070742`).
4. **T1 External Echo (2018-01-31, stated 2025-02-09)**: [Yardbarker](https://www.yardbarker.com/nfl/articles/the_strangest_fact_or_story_from_every_super_bowl/s1__25590386) echoes all five narrative beats of Wikipedia's unsourced `Super Bowl IX` paragraph without naming the episode or `January 11, 1975`.
5. **T2 Launder Attachment (`revid 1086950966`, 2022-05-09T11:21:05Z)**: Clears `{{citation needed|date=May 2018}}` by pasting the Bing `#:~:text=` URL to Yardbarker ([diff](https://en.wikipedia.org/w/index.php?diff=1086950966&oldid=1086950828)).

## Side-by-Side Lexical & Structural Comparison

| Beat | Wikipedia `Super Bowl IX` (`revid 815070742`, 2017-12-12) | Yardbarker Slide 9 (2018-01-31) |
| :--- | :--- | :--- |
| **1 (Plot hook)** | `The Mary Tyler Moore Show on CBS... used this game as a plotline on the episode aired the night before the game.` | `The "Mary Tyler Moore Show" used Super Bowl IX as part of the plot of an episode that aired the night before the game.` |
| **2 (Setting + Outcome)** | `(which was set in Minneapolis) ... The Vikings won the Super Bowl in this episode` | `On the show, which was set in Minneapolis, the Vikings won the game.` |
| **3 (Credits apology)** | `At the end of the show, Mary Tyler Moore announced... over the credits: "If the Pittsburgh Steelers win... we want to apologize to the Pittsburgh team and their fans..."` | `As the end credits rolled, Moore herself apologized in advance to Steelers fans, should their team win.` |
| **4 (Closing punchline)** | `And, as it turned out, her apology did go into effect.` | `They did, and the apology... was successful.` |

## Blind Red-Team Prior-Art Audit

Red-Team checked pre-2006 episode guides ([The Ted Baxter System](https://www.t2buck.com/baxsys.htm), 2002) confirming the real January 11, 1975 broadcast (*"Systematically Speaking"*), verified via JSON-LD metadata that Yardbarker's `2025-02-09` visible date is an annual Super Bowl refresh of an article first published `2018-01-31T19:16:06-05:00` (Trap C1 verified), and confirmed that Yardbarker omits the `January 11, 1975` airdate it is currently cited to support on `Pittsburgh Steelers`.

## Wikipedia Talk-Page Remediation Slip

```wikitext
== Circular Yardbarker citation (with Bing #:~:text= fragment) on Mary Tyler Moore Show bullet ==
In "Usage in popular culture", the bullet "The January 11, 1975, episode of the ''[[Mary Tyler Moore Show]]'' featured [[Super Bowl IX]] (featuring the Steelers) as a plot device" is currently cited to a ''Yardbarker'' slideshow (complete with a pasted <code>#:~:text=</code> search fragment). Revision history shows two consecutive circular loops:
* Added on 21 January 2011 ([[Special:Diff/409213500]]) citing a verbatim scraper mirror of Wikipedia's own unsourced 2006 ''Super Bowl IX'' trivia paragraph ([[Special:Diff/84752844]]), then tagged <code><nowiki>{{citation needed|date=May 2018}}</nowiki></code> when the mirror went dead ([[Special:Diff/841885849]]).
* ''Yardbarker'' (originally published 31 January 2018) paraphrased Wikipedia's unsourced ''Super Bowl IX'' paragraph beat-for-beat ("which was set in Minneapolis", "used Super Bowl IX as part of the plot of an episode that aired the night before the game") and does not even mention the 11 January 1975 airdate or the episode title.
* On 9 May 2022 ([[Special:Diff/1086950966]]), ''Yardbarker'' was pasted from a search snippet to clear <code><nowiki>{{citation needed|date=May 2018}}</nowiki></code>.

Recommend replacing ''Yardbarker'' with a primary citation to the episode itself (''The Mary Tyler Moore Show'', Season 5, Episode 17, "Systematically Speaking", written by Treva Silverman, directed by Jay Sandrich, CBS, aired 11 January 1975) or a published ''Mary Tyler Moore Show'' episode guide.
```
