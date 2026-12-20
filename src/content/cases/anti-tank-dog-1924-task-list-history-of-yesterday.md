---
title: "Anti-Tank Dog: How History of Yesterday Echoed Wikipedia's Seven-Item 1924 Soviet Task List and Became Its Sole Footnote"
subtitle: "An unsourced 2009 English translation list—and an expanded Wikipedia wikilink title—reappeared verbatim in a 2020 Medium blog post before being wired back onto Wikipedia in 2022"
caseId: "CASE-0104"
citoId: "CITO-10202"
ledgerSlug: "anti-tank-dog-1924-task-list-history-of-yesterday"
wikipediaArticle: "Anti-tank dog"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 10.62
pubDate: "2026-12-20"
author: "Anticitogenesis Forensic Pipeline (Wave 14)"
summary: "On August 28, 2009, an editor expanded English Wikipedia's Anti-tank dog article with an unsourced sentence enumerating seven military dog tasks approved by the Soviet Revolutionary Military Council in 1924. Over a decade later, on April 10, 2020, History of Yesterday copied both Wikipedia's expanded wikilink wording ('Revolutionary Military Council of the Union of Soviet Socialist Republics') and the seven-item task sequence, and on March 2, 2022, Wikipedia cited History of Yesterday back as the sentence's sole reference."
---

## Forensic Overview

**CASE-0104 (`Anti-tank dog`)** illustrates how an editor's ad-hoc English summary of foreign-language military background becomes fossilized as a seemingly independent English secondary source. On August 28, 2009 (`revid=310498137`), an expansion of `Anti-tank dog` opened the `History` section with an unsourced sentence listing seven duties approved for Red Army dogs in 1924 (`"rescue, delivery of first aid, communication, tracking mines and people, assisting in combat, transporting food, medicine and injured soldiers, on sledges; detonation of enemy targets"`). Over the next decade, minor copyedits changed `"Soviet Union"` to the spelled-out wikilink `"[[Union of Soviet Socialist Republics]]"`, `"sledges"` to `"sleds"`, and `"detonation"` to `"destruction of enemy targets"`—all without attaching any inline citation to the sentence.

On April 10, 2020, the Medium-hosted history blog **History of Yesterday** published `"The Soviet Anti-Tank Dog"`, reproducing both Wikipedia's formal spelled-out title (`"the Revolutionary Military Council of the Union of Soviet Socialist Republics"`) and the post-2009 evolved task sequence (`"first aid, tracking mines and people, rapid communication, assisting in combat, transporting small amounts of supplies, dragging injured soldiers on sleds, and... the destruction of enemy targets"`). Nearly two years later, on March 2, 2022 (`revid=1074868519`), an editor attached *History of Yesterday* as the sole `<ref>` on that sentence, where it remains live at English Wikipedia `HEAD` (`oldid=1365800379`).

## Revision Bisection & Chronology (`T0 < T1 <= T2`)

- **`T0` — Unsourced Sentence Birth (`2009-08-28T05:53:30Z`)**: Added in [diff=310498137](https://en.wikipedia.org/w/index.php?diff=310498137&oldid=309373377) (`edit_comment: "expansion"`) with no inline `<ref>` attached to the 1924 sentence:
  > `In 1924, the [[Revolutionary Military Council]] of the [[Soviet Union]] approved use of dogs for military purposes, which included a wide range of tasks such as rescue, delivery of first aid, communication, tracking mines and people, assisting in combat, transporting food, medicine and injured soldiers, on sledges; detonation of enemy targets, etc.`
- **`T1 - 1d` — Pre-Publication Snapshot (`2020-04-01T18:09:11Z`)**: Verified in [oldid=948556956](https://en.wikipedia.org/w/index.php?title=Anti-tank_dog&oldid=948556956), nine days before `T1`, displaying the exact evolved phrasing later echoed by `T1`:
  > `In 1924, the [[Revolutionary Military Council]] of the [[Union of Soviet Socialist Republics]] approved the use of dogs for military purposes, which included a wide range of tasks such as rescue, delivery of first aid, communication, tracking mines and people, assisting in combat, transporting food, medicine and injured soldiers on sleds, and destruction of enemy targets.`
- **`T1` — External Blog Echo (`2020-04-10`, Migrated `2022-09-12`)**: Original JSON-LD `datePublished` (`2020-04-10T22:06:01.363Z`) verified via [Wayback capture of the Medium slug](https://web.archive.org/web/20220302170014/https://historyofyesterday.com/the-soviet-anti-tank-dog-7f00425652eb), and currently live at [History of Yesterday](https://historyofyesterday.com/the-soviet-anti-tank-dog/):
  > `Thus in 1924, the Revolutionary Military Council of the Union of Soviet Socialist Republics approved the introduction of dogs as military equipment within the Red Army. The plan was to use the dogs for a range of purposes such as first aid, tracking mines and people, rapid communication, assisting in combat, transporting small amounts of supplies, dragging injured soldiers on sleds, and what we’re going to be focusing on today, the destruction of enemy targets.`
- **`T2` — Circular Laundering (`2022-03-02T17:00:09Z`)**: Attached directly to the 1924 task-list sentence in [diff=1074868519](https://en.wikipedia.org/w/index.php?diff=1074868519&oldid=1053359867). Following *History of Yesterday*'s September 12, 2022 migration from Medium to WordPress, a subsequent URL update left live `HEAD` ([oldid=1365800379](https://en.wikipedia.org/w/index.php?title=Anti-tank_dog&oldid=1365800379)) with a hybrid citation date `|date=2020-09-12`.

## Blind Red-Team Falsification & Talk-Page Remediation Slip

The USSR's Revolutionary Military Council genuinely established Red Army military dog training schools in 1924 (Order No. 1089 of August 23, 1924), so the underlying historical event is real (`CIRCULAR_TEXTUAL_ECHO`). However, *History of Yesterday* is a user-contributed blog post (`WP:SPS`) that copied Wikipedia's evolved 2020 wording rather than translating 1924 Soviet archives.

**Suggested `Talk:Anti-tank dog` Remediation Note**:
> In `History`, the *History of Yesterday* reference supporting the 1924 Revolutionary Military Council sentence (`Special:Diff/1074868519`, 2 March 2022) is circular (`WP:CIRCULAR` / `WP:SPS`). Originally published on Medium on 10 April 2020, it copies the exact wording and seven-item duty list that stood unsourced in this article from 28 August 2009 (`Special:Diff/310498137`) through 1 April 2020 (`Special:Permalink/948556956`). It should be replaced with published military-history scholarship (such as Steven J. Zaloga's *The Red Army of the Great Patriotic War, 1941–45*).
