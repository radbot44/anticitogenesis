---
title: "'Gut OR and Trivia, Add Sources': How a Cleanup Editor Replaced 19-Year-Old Wikipedia Cylon Lore with Game Rant's Paraphrase of It"
subtitle: "Flagged with [citation needed] from January 2009 to May 2024, Wikipedia's unsourced IL-Series Cylon description was laundered through a 2023 Game Rant explainer and re-imported by an anti-OR cleanup edit"
caseId: "CASE-0121"
citoId: "CITO-10250"
ledgerSlug: "cylons-il-series-robes-refined-voices-gamerant"
wikipediaArticle: "Cylons"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 18.08
pubDate: "2026-12-21"
author: "Anticitogenesis Forensic Pipeline (Wave 17)"
summary: "In December 2004 and September 2005, unsourced edits to English Wikipedia's Cylons article described 1978 IL-series Cylons as wearing 'glittering robes' and speaking with 'an effete human-sounding voice, unlike the flat mechanical tones of Centurions.' Flagged with [citation needed] since January 2009, the paragraph was systematically paraphrased by Game Rant on October 27, 2023—and on May 13, 2024, a Wikipedia editor seeking to 'Gut OR and trivia... add sources' deleted the 2005 prose and replaced it with Game Rant's synonym-swapped echo."
---

## Forensic Overview

Even diligent Wikipedia editors actively hunting down unsourced Original Research (`WP:OR`) fall victim to modern SEO explainer mills. When an unsourced 2005 fan description sits on Wikipedia for eighteen years, gets synonym-swapped by an entertainment vertical (`"unlike the flat mechanical tones of Centurions"` → `"Contrasting the monotonous tones of Centurions"`), and is then used by a cleanup editor to **"Gut OR and trivia... add sources"**, Wikipedia ends up replacing its own first-generation fan prose with a second-generation content-farm mirror of the same text (**CASE-0121**).

Across two unsourced early edits on `Cylons` (`pageid=880723`), fans watching the 1978 *Battlestar Galactica* series compiled a visual and vocal profile of the command-grade IL-series Cylons (*Lucifer* and *Specter*):
1. On December 24, 2004 ([diff=8827868](https://en.wikipedia.org/w/index.php?diff=8827868&oldid=8772107)), an editor added `"a unique Cylon with glittering robes"`.
2. On September 26, 2005 ([diff=24108824](https://en.wikipedia.org/w/index.php?diff=24108824&oldid=24108585)), an editor added `"IL-series Cylons have an effete human-sounding voice, unlike the flat mechanical tones of Centurions."`

Split into `Cylon (1978)` in 2006, tagged with `{{Citation needed|date=January 2009}}`, and merged back into `Cylons` on April 12, 2020 ([diff=950563456](https://en.wikipedia.org/w/index.php?diff=950563456&oldid=944894235)), the unsourced paragraph stood intact on October 15, 2023 (`oldid=1180291499`). Twelve days later, on October 27, 2023, **Game Rant** published `"Battlestar Galactica: The IL-Series, Explained"`, paraphrasing every feature in Wikipedia's paragraph (`transparent head/cranium`, `humanoid face with two eye scanners / glowing red eyes`, `glittering / regal robes`, and `effete human-sounding / refined, masculine voice` contrasted against `flat mechanical / monotonous tones of Centurions`). On May 13, 2024 (`revid=1223727066`), a Wikipedia editor removed the 15-year `[citation needed]` tag under the edit summary `"Gut OR and trivia from original series section, add sources"`, rewriting the section directly from *Game Rant*—where it remains live at `HEAD` (`oldid=1373588473`).

## Revision Bisection & Chronology (`T0 < T1 <= T2`)

- **`T0` — Unsourced Fan-Lore Genesis (`2004-12-24T06:02:14Z` / `2005-09-26T21:33:10Z`)**: Robes introduced unsourced in [diff=8827868](https://en.wikipedia.org/w/index.php?diff=8827868&oldid=8772107); voice contrast against Centurions introduced unsourced in [diff=24108824](https://en.wikipedia.org/w/index.php?diff=24108824&oldid=24108585).
- **`T1 - 1d` — 15-Year `[citation needed]` Snapshot (`2023-10-15T18:20:25Z`)**: Verified twelve days before `T1` in [oldid=1180291499](https://en.wikipedia.org/w/index.php?oldid=1180291499), carrying `{{Citation needed|date=January 2009}}`.
- **`T1` — Synonym-Swapped Game Rant Explainer (`2023-10-27`)**: Published at [Game Rant — Battlestar Galactica: The IL-Series, Explained](https://gamerant.com/battlestar-galactica-il-series-explained/) (`datePublished: 2023-10-27T16:01:21Z`, Wayback [20231103062723](https://web.archive.org/web/20231103062723/https://gamerant.com/battlestar-galactica-il-series-explained/)):
  > `Contrasting the monotonous tones of Centurions, IL-Series Cylons speak in a refined, masculine voice. Their visage, sculpted to resemble human faces, is accentuated by glowing red eyes. Their distinct, cone-shaped, transparent cranium, reveals a crystalline "brain" inside. Clad in regal robes symbolizing their status, the IL-Series exude an aura of power within the Cylon hierarchy.`
- **`T2` — Anti-OR Cleanup Re-Importing the Echo (`2024-05-13T23:43:55Z`)**: Attached in [diff=1223727066](https://en.wikipedia.org/w/index.php?diff=1223727066&oldid=1222960322) (`Gut OR and trivia from original series section, add sources`), clearing `{{Citation needed|date=January 2009}}`, and still live at `HEAD` ([oldid=1373588473](https://en.wikipedia.org/w/index.php?oldid=1373588473)).

## Blind Red-Team Primary-Canon Check & Talk-Page Remediation Slip

Blind Red-Team checks confirmed that the visual and vocal traits themselves derive from onscreen appearances of *Lucifer* (voiced by Jonathan Harris) and *Specter* (voiced by Murray Matheson) in 1978 *Battlestar Galactica* episodes (`"Saga of a Star World"`, `"The Living Legend"`, `"The Young Lords"`), while *Game Rant*'s multi-clause structural alignment with `oldid=1180291499` confirms `CIRCULAR_TEXTUAL_ECHO`.

**Suggested `Talk:Cylons` Remediation Note**:
> In `Original series (1978 / 1980)` -> `IL-Series`, the *Game Rant* explainer `"Battlestar Galactica: The IL-Series, Explained"` (`27 October 2023`, added on 13 May 2024 in `Special:Diff/1223727066`) is a circular paraphrase (`WP:CIRCULAR` / `WP:VALNET`): it synonym-swapped the unsourced 2004–2005 Wikipedia paragraph (`Special:Diff/8827868` and `Special:Diff/24108824`, tagged `{{Citation needed|date=January 2009}}` right up to `oldid=1180291499` twelve days before *Game Rant* published). Primary episode citations (`"Saga of a Star World"`, `"The Young Lords"`) or published *Battlestar Galactica* production guides (e.g., John Kenneth Muir's *An Analytical Guide to Television's Battlestar Galactica*, McFarland, 1999) should replace *Game Rant*.
