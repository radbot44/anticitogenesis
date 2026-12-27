---
title: "'Rather Odd That Your Reference Is Wikipedia and Its Reference Is This Article': Sixteen Years of Circular Sourcing on 'Said the Actress to the Bishop'"
subtitle: "Added unsourced in November 2006, copied by Today I Found Out in May 2010 with an explicit 'Expand for References' link to Wikipedia, and cited back in December 2010, the circular footnote survived even after a 2014 blog reader publicly spotted the loop"
caseId: "CASE-0159"
citoId: "CITO-10389"
ledgerSlug: "said-the-actress-to-the-bishop-1928-meet-the-tiger-todayifoundout"
wikipediaArticle: "Said the actress to the bishop"
verdict: "CIRCULAR_TEXTUAL_ECHO"
lagYears: 3.49
pubDate: "2026-12-27"
author: "Anticitogenesis Forensic Pipeline (Wave 27)"
summary: "On November 27, 2006, an editor added an unsourced claim to Said the actress to the bishop asserting that 'The phrase first appears in the inaugural Saint novel Meet - The Tiger! which was published in 1928.' In May 2010 (later republished at a December 30, 2010 URL), Today I Found Out copied Wikipedia's Edwardian and 1928 Meet the Tiger sentences and explicitly linked en.wikipedia.org/wiki/Said_the_actress_to_the_bishop under 'Expand for References:'. On December 18, 2010, an editor cited Today I Found Out back onto that exact sentence on Wikipedia, where it remains live at HEAD sixteen years later."
---

## Forensic Overview

Few live circular-reporting loops preserve **both** an explicit outbound link to the exact Wikipedia article in the external publisher's bibliography (`T1`) **and** a decade-old reader comment on the external site pointing out the circularity—while remaining continuously wired into English Wikipedia's `HEAD` revision (`T2`).

On `Said the actress to the bishop` (`pageid=4800533`), an editor added an unsourced sentence on November 27, 2006 (`T0`) claiming that the British Wellerism *"first appears in the inaugural Saint novel Meet - The Tiger! which was published in 1928."* Three and a half years later—while the Wikipedia page carried an `{{original research|date=April 2010}}` maintenance banner (`T1-1d`)—Daven Hiskey published `"The British Equivalent of 'That's What She Said'"` on *Today I Found Out* in May 2010 (`T1`, republished at a `/2010/12/` slug on December 30, 2010), repeating Wikipedia's Edwardian and 1928 *Meet the Tiger* claims and listing `Said the Actress to the Bishop` ([Said_the_actress_to_the_bishop](https://en.wikipedia.org/wiki/Said_the_actress_to_the_bishop)) in `Expand for References:`. On December 18, 2010 (`T2`, **CASE-0159**), an editor attached *Today I Found Out* back onto the *Meet the Tiger* sentence (updated to the `/2010/12/` URL in May 2011). Although a later Wikipedia editor noticed that the full phrase actually debuted in Leslie Charteris's 1930 *Enter the Saint* (with only partial allusions in 1928's *Meet - The Tiger!*), `<ref name="tifo">` was left sitting at the end of the sentence, where it remains live at `HEAD` ([oldid=1362128024](https://en.wikipedia.org/w/index.php?oldid=1362128024)).

## Three and a Half Years Unsourced on Wikipedia (`2006`–`2010`)

MediaWiki revision diffs capture the unsourced 1928 first-appearance claim prior to `T1`:

1. **November 27, 2006 (`T0`)** ([diff=90475722](https://en.wikipedia.org/w/index.php?diff=90475722&oldid=90475572), edit summary: `/* History and Background */ date of first use`): Appended unsourced one minute after adding Simon Templar / Leslie Charteris:
   > *"The phrase first appears in the inaugural Saint novel Meet - The Tiger! which was published in 1928."*
2. **April 27, 2010 (`T1-1d`)** ([oldid=358598678](https://en.wikipedia.org/w/index.php?oldid=358598678)): Tagged `{{Multiple issues|refimprove=April 2010|original research=April 2010}}`, pairing the unsourced `"Edwardian times"` lead-in with the unsourced `1928` *Meet - The Tiger!* sentence.

## Explicit Wikipedia Reference in *Today I Found Out* (`T1`) and Return (`T2`)

Originally published in May 2010 at `/index.php/2010/05/...` (evidenced by on-page reader comments beginning `May 23, 2010 11:19 pm`) and republished on December 30, 2010 (`datePublished: 2010-12-30T08:09:39+00:00`) at [The British Equivalent of "That's What She Said"](https://www.todayifoundout.com/index.php/2010/12/the-british-equivalent-of-thats-what-she-said/), Daven Hiskey's article echoed Wikipedia's exact pairing and linked directly back to [Said_the_actress_to_the_bishop](https://en.wikipedia.org/wiki/Said_the_actress_to_the_bishop):

> *"This phrase is thought to have its origins as far back as the Edwardian period (around 1901-1910), though it didn’t appear in print until “The Saint” novel Meet the Tiger was published in 1928."*
>
> *"Expand for References: ... Said the Actress to the Bishop [Wikipedia]"*

On December 18, 2010 ([diff=402969779](https://en.wikipedia.org/w/index.php?diff=402969779&oldid=402969483), edit summary: `/* History and background */`), an editor attached the `/2010/05/` *Today I Found Out* URL to the *Meet the Tiger* sentence, and in May 2011 editors updated the link to the republished `/2010/12/` URL. On August 27, 2014, a reader commenting on *Today I Found Out* remarked: *"Rather odd that your reference is wikipedia and it’s reference is this article."*

## Blind Red-Team Audit & Live Status

Primary inspection of Leslie Charteris's early *Saint* novels confirms why *Today I Found Out*'s unqualified 1928 statement is a telltale echo of Wikipedia's 2006–2010 text (`CIRCULAR_TEXTUAL_ECHO`): *Meet - The Tiger!* (1928) contains only truncated allusions (*"as the actress said on an auspicious occasion"* and *"as the bishop said"*), while the full catchphrase first appears in print in Charteris's second novel, *Enter the Saint* (1930)—a correction later grafted onto Wikipedia's prose while leaving `<ref name="tifo">` attached to the end of the sentence at `HEAD` ([oldid=1362128024](https://en.wikipedia.org/w/index.php?oldid=1362128024)). Editors should remove *Today I Found Out* and cite Charteris's *Meet - The Tiger!* (1928) and *Enter the Saint* (1930) directly alongside Nigel Rees or the *Oxford English Dictionary*.
