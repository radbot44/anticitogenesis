---
title: "Royallieu-Compiègne and the two-cycle RouteYou self-mirror"
subtitle: "Severed from its 2012 external link during an article split, a 38-word unreferenced lead returned as a RouteYou footnote—and RouteYou later re-scraped the rewrite"
caseId: "CASE-0202"
citoId: "CITO-10518"
ledgerSlug: "royallieu-compiegne-40000-deported-routeyou"
wikipediaArticle: "Royallieu-Compiègne internment camp"
verdict: "CIRCULAR_TEXTUAL_ECHO"
pubDate: "2027-01-02"
author: "Anticitogenesis Forensic Pipeline (Wave 39)"
summary: "An uncited Royallieu deportation summary added to Compiègne in November 2012 and split into an unreferenced standalone stub in December 2012 was scraped verbatim by RouteYou on September 28, 2013 with a curid=38067748 backlink, cited back on Wikipedia in April 2017 for the 40,000-deportee estimate, and later re-scraped by RouteYou."
---

## Four minutes on *Compiègne* and an unreferenced split

On November 8, 2012 at `14:53:40` UTC, [an External links addition on Compiègne](https://en.wikipedia.org/w/index.php?diff=522008325&oldid=520600357) appended a bottom-of-page link to the Berlin Foundation Memorial to the Murdered Jews of Europe's [Information Portal to European Sites of Remembrance entry for Royallieu](https://www.memorialmuseums.org/memorialmuseum/the-internment-and-deportation-memorial-at-royallieu?locale=en) (also preserved in [its July 4, 2015 Wayback snapshot](https://web.archive.org/web/20150704215453/http://www.memorialmuseums.org/eng/staettens/view/1451/The-Internment-and-Deportation-Memorial-at-Royallieu)), whose summary reads:

> The camp was used to intern French resistance fighters and Jews, among others. About 40,000 people were deported from the Royallieu-Compiègne camp to Auschwitz and other camps on German territory.

Three minutes and forty-six seconds later, at `14:57:26` UTC, [the November 8, 2012 History edit on Compiègne](https://en.wikipedia.org/w/index.php?diff=522008869&oldid=522008325) inserted an uncited timeline entry into the city article's `History` section closely adapting that wording (`"in German territory"` in place of `"on German territory"`, and omitting the comma after `"among others"`):

> : 1941 - During the Nazi occupation of France, an internment and deportation camp  was established in Compiègne. Here French resistance fighters and Jews, among others were imprisoned. About 40,000 people were deported from the Royallieu-Compiègne camp to Auschwitz and other camps in German territory. A memorial of the camp, and another along the railway tracks commemorates the tragedy.

Fifty-two days later, on December 30, 2012 (`16:47:38` UTC), [the standalone split revision](https://en.wikipedia.org/w/index.php?oldid=530471071) (`"moved out of [[Compiègne]], plus meta data, intl links"`) moved those lines into a new article titled *Royallieu-Compiègne internment camp* (`curid=38067748`) without carrying over *Compiègne*'s external link, opening immediately with an `{{unreferenced|date=December 2012}}` maintenance banner:

> The '''Royallieu-Compiègne''' was an \[\[internment\]\] and \[\[deportation\]\] camp in \[\[Compiègne\]\], \[\[France\]\] where \[\[French resistance\]\] fighters and \[\[Jews\]\], among others were imprisoned. About 40,000 people were deported from the Royallieu-Compiègne camp to \[\[Auschwitz\]\] and other camps in German territory.

That 38-word opening paragraph and its `{{unreferenced|date=December 2012}}` banner remained unchanged in [the April 11, 2013 revision](https://en.wikipedia.org/w/index.php?oldid=549800410) and [the November 15, 2016 pre-attachment revision](https://en.wikipedia.org/w/index.php?oldid=749585074).

## RouteYou's September 28, 2013 Wikipedia import

Although modern [RouteYou POI 47842202 pages](https://www.routeyou.com/en-fr/location/view/47842202/royallieu-compiegne-internment-camp) display no visible publication date, [the April 27, 2017 Wayback capture](https://web.archive.org/web/20170427193213/https://www.routeyou.com/en-fr/location/view/47842202/royallieu-compiegne-internment-camp) and [the May 19, 2017 Wayback capture](https://web.archive.org/web/20170519200744/https://www.routeyou.com/en-fr/location/view/47842202/royallieu-compiegne-internment-camp) embed RouteYou's internal PostgreSQL record metadata directly in an inline script object:

- `"id": 47842202`
- `"createdDate": {"fr": "2013-09-28 06:34:14.894434+00", "de": "2013-09-28 06:34:15.06882+00", "en": "2013-09-28 06:34:15.25066+00"}`
- `"updatedDate": {"fr": "2013-09-28 06:34:14.894434+00", "de": "2013-09-28 06:34:15.06882+00", "en": "2013-09-28 06:34:15.25066+00"}`

Both 2017 captures render the breadcrumb `You are here: RouteYou » wikipedia.org » POIs » Royallieu-Compiègne internment camp`, the attribution line `Made by wikipedia.org | Reference Wikipedia.org | © CC 3.0`, an embedded HTML backlink to [the curid=38067748 page address](https://en.wikipedia.org/w/index.php?curid=38067748), and a character-for-character 38-word copy of Wikipedia's December 2012 opening paragraph—retaining `"The Royallieu-Compiègne was..."`, the missing comma after `"among others"`, and `"in German territory"`. Because `updatedDate.en` equals `createdDate.en` (`2013-09-28 06:34:15.25066+00`), the scraped English text stood unmodified from September 28, 2013 through May 19, 2017.

## The April 27, 2017 citation and the second mirror cycle

On April 27, 2017 (`01:53:11` UTC), [the April 27, 2017 expansion edit](https://en.wikipedia.org/w/index.php?diff=777416930&oldid=749585074) removed `{{unreferenced|date=December 2012}}`, cited the Berlin *Memorial Museums* page for the pre-war army barracks and postwar garden of remembrance, and cited RouteYou POI `47842202` as Footnote 1 on the lightly paraphrased deportation sentence:

> \[\[French resistance\]\] fighters and \[\[Jews\]\] were among some of the prisoners held in this camp. It is estimated that around 40,000 people were deported from the Royallieu-Compiègne camp to other camps in the German territory of the time.

Three years later, [the May 23, 2020 lead edit](https://en.wikipedia.org/w/index.php?diff=958439245&oldid=958438902) added `"open from June 1941 to August 1944"` to the first sentence. Between that edit and [the August 11, 2021 Wayback capture of RouteYou](https://web.archive.org/web/20210811232650/https://www.routeyou.com/en-fr/location/view/47842202/royallieu-compiegne-internment-camp), RouteYou's automated importer re-scraped `curid=38067748`, replacing the 2012 wording on the cited RouteYou page with Wikipedia's own 2017–2020 lead while continuing to display `Source: Wikipedia.org` and link back to `curid=38067748` on `en.wikipedia.org`.

Meanwhile, [a July 17, 2022 infobox addition](https://en.wikipedia.org/w/index.php?diff=1098862060&oldid=1054482442) inserted `inmates = 54,000` and `killed = 50,000` alongside the lead's `"around 40,000"` deportation sentence. Both figures and the RouteYou citation remain live in [the July 18, 2026 audited revision](https://en.wikipedia.org/w/index.php?oldid=1364861521).

## Archival and memorial context

Transport registers compiled prior to 2012 by the Fondation pour la Mémoire de la Déportation (*Livre-Mémorial*, Éditions Tirésias, 2004) and the [Mémorial de l'internement et de la déportation at Royallieu-Compiègne](https://memoires-en-reseau.org/en/royallieu-compiegne-internment-camp.html) (inaugurated February 23, 2008) document between 45,000 and nearly 50,000 deportees—political detainees, Resistance fighters, hostages, and Jewish internees including the March 27, 1942 first transport from France to Auschwitz—sent east from Frontstalag 122; the carved stone memorial at the Compiègne railway deportation platform reads `48.000 PATRIOTES` (beside the Camp Royallieu stele carved `53.000` victims and [the memorial's Wall of Names](https://commons.wikimedia.org/wiki/File:Mur_des_noms_royallieu.JPG)), while Berlin's *Memorial Museums* overview rounds total deportations after approximately one-month average stays to `"about 40,000 people"`. Because the `"About 40,000"` formulation predates Wikipedia on *Memorial Museums* while RouteYou's 2013 and post-2020 pages are documented automated mirrors of `curid=38067748`, the case is classified as **`CIRCULAR_TEXTUAL_ECHO`**.
