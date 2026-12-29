---
title: "Esperanto: Deleting a Literal 'To Prevent Citogenesis' Tag with a Circular Explainer"
subtitle: "Tagged in 2021 with 'reason=Needs offline (literature) citation to prevent citogenesis', a 2012 sentence on Fascist Italy had its warning cleared by a 2024 TheCollector digest"
caseId: "CASE-0024"
citoId: "CITO-10048"
ledgerSlug: "esperanto-fascist-italy-anti-citogenesis-tag"
wikipediaArticle: "Esperanto"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 11.28
pubDate: 2026-12-14
author: "Joshua Callahan"
summary: "In April 2021, a prescient Wikipedia editor tagged an unsourced 2012 sentence on Esperanto in Fascist Italy with the explicit warning 'reason=Needs offline (literature) citation to prevent citogenesis.' Three years later, TheCollector summarized that exact Wikipedia section in sequence—and 107 days after that, a Citation Hunt edit deleted the anti-citogenesis tag by citing TheCollector right back onto Wikipedia."
---

## Forensic Overview

Rarely does a Wikipedia revision diff call its own shot three years in advance. On `Esperanto`, an editor placed a `{{Citation needed}}` template warning future editors *not* to clear the tag with an online echo (`"reason=Needs offline (literature) citation to prevent citogenesis."`). Because workflow tools like Citation Hunt surface tagged sentences without displaying hidden template `|reason=` parameters prominently enough to block modern explainers, a 2024 *TheCollector* summary of `Esperanto` was wired back 107 days after publication to delete the very tag designed to stop it.

## Step-by-Step Chain of Custody

1. **September 24, 2012 (`T0`, `oldid=514247310`)**: An unsourced edit added an Italy contrast (complete with the non-idiomatic translation scar `"touristic material"`, later copyedited to `"tourist material"`):
   > *"Fascist Italy, however, allowed the use of Esperanto finding its phonology similar to that of Italian and publishing some touristic material in the language."*
2. **April 2021 – January 4, 2024 (`T1-1d`, `oldid=1193502654`)**: After 2015 listicles began copying the sentence verbatim, an editor attached an explicit warning inside the tag:
   > *"Fascist Italy allowed the use of Esperanto, finding its phonology similar to that of Italian and publishing some tourist material in the language.`{{Citation needed|date=April 2021|reason=Needs offline (literature) citation to prevent citogenesis.}}`"*
3. **January 5, 2024 (`T1`, 11.28 years after `T0`)**: *TheCollector* published `"The History of Esperanto: A Modern Lingua Franca?"`, marching sequentially down Wikipedia's `History` section (Borovko's 1895 letter -> Boulogne-sur-Mer and COVID-19 congress cancellations -> Neutral Moresnet -> League of Nations -> Wikipedia's unique `"Yugoslavia and Korea"` pairing -> `"In Fascist Italy, however..."` -> Stalin -> Nazi camp guards):
   > *"The Esperanto movement was suppressed in Francoist Spain, Portugal, and Nazi Germany. In Fascist Italy, however, the attitude was surprisingly one of acceptance, and the country even promoted tourism in Esperanto."*
4. **April 21, 2024 (`T2`, `oldid=1220093927`, +107 days)**: Via Citation Hunt, an editor deleted the anti-citogenesis warning tag by attaching *TheCollector* alongside a 2017 *Quaestus* tourism paper (which drew on the 1934 *Enciklopedio de Esperanto* and never mentioned phonology). A February 2026 edit (`oldid=1337261032`) trimmed the unsupported phonology clause, but *TheCollector*'s circular footnote remained through `oldid=1391351393`. [The December 15 edit](https://en.wikipedia.org/w/index.php?diff=1391578678&oldid=1391351393) removed the link.

## Red-Team Prior-Art Verification

Pre-2012 scholarship—including the *Enciklopedio de Esperanto* (1934, s.v. *Italujo* and *Turismo*), Peter G. Forster's *The Esperanto Movement* (1982), Ulrich Lins's *Die gefährliche Sprache* (1988), and Carlo Minnaja's *L'esperanto in Italia* (2007)—confirms that Mussolini's government tolerated non-political Esperanto through the 1935 Rome Universal Congress and distributed ENIT and Touring Club Italiano tourist pamphlets in Esperanto, while offering zero support for the 2012 phonology claim. Replacing *TheCollector* with Lins (1988) or Minnaja (2007) finishes the cleanup that the 2021 tag requested.
