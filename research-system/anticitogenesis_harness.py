#!/usr/bin/env python3
"""
Anticitogenesis v1.0.0 — MediaWiki Revision Bisection & Trap A-F Forensics Engine
=================================================================================
CLI modes:
  python3 research-system/anticitogenesis_harness.py --self-test
  python3 research-system/anticitogenesis_harness.py --bisect "Hardline (subculture)" "coined the term vegan straight edge"
"""

import argparse
import calendar
import json
import mwparserfromhell
import math
import re
from datetime import datetime, timedelta, timezone
from wiki import WikiForensicsClient, unwrap_wayback_url, normalize_plain, build_ref_map, inspect_text, history, stamp

STOPWORDS = {
    "the", "and", "for", "that", "this", "with", "from", "was", "were", "are", "has", "had",
    "have", "been", "being", "which", "who", "whom", "whose", "where", "when", "into", "onto",
    "upon", "also", "more", "most", "some", "many", "such", "than", "then", "them", "they",
    "their", "there", "these", "those", "based", "same", "name", "known", "called", "after",
    "before", "during", "under", "over", "between", "through", "about", "partly", "because",
}

MONTH_MAP = {
    "january": 1, "jan": 1, "february": 2, "feb": 2, "march": 3, "mar": 3,
    "april": 4, "apr": 4, "may": 5, "june": 6, "jun": 6,
    "july": 7, "jul": 7, "august": 8, "aug": 8, "september": 9, "sep": 9, "sept": 9,
    "october": 10, "oct": 10, "november": 11, "nov": 11, "december": 12, "dec": 12,
}


def parse_cs1_pub_date(ref_body: str):
    """
    Extract explicit source publication date (excluding access-date, archive-date, orig-date,
    and nested IABot {{Webarchive|date=...}} templates).
    """
    # Read only top-level CS1 parameters. Nested archive dates and adjacent
    # references must never become the original publication date.
    cites = [t for t in mwparserfromhell.parse(ref_body).filter_templates()
             if re.match(r"^(?:cite[ _]|citation$)", str(t.name).strip(), re.I)]
    if len(cites) != 1:
        return None
    fields = {}
    for param in cites[0].params:
        key = str(param.name).strip().lower()
        if key in fields and key in {"date", "url", "year"}:
            return None
        fields[key] = re.sub(r"<!--.*?-->", "", str(param.value), flags=re.S).strip()
    if fields.get("orig-date") or fields.get("orig-year"):
        return None
    raw_url = fields.get("url", "")
    canon_url, wb_date_iso = unwrap_wayback_url(raw_url)
    title_str = fields.get("title", "")
    work_str = next((fields[k] for k in ("website", "work", "newspaper", "publisher", "journal") if fields.get(k)), "")
    raw_d = fields.get("date") or fields.get("year", "")

    dt = None
    for pat, order in [
        (r"^((?:19|20)\d{2})-(\d{1,2})-(\d{1,2})$", "YMD"),
        (r"^((?:19|20)\d{2})-(\d{2})$", "YM"),
        (r"^([A-Za-z]+)\.?\s+(\d{1,2}),?\s+((?:19|20)\d{2})$", "MDY"),
        (r"^(\d{1,2})\s+([A-Za-z]+)\.?,?\s+((?:19|20)\d{2})$", "DMY"),
        (r"^([A-Za-z]+)\.?,?\s+((?:19|20)\d{2})$", "MY"),
        (r"^((?:19|20)\d{2})$", "Y"),
    ]:
        m = re.match(pat, raw_d)
        if not m:
            continue
        try:
            if order == "YMD":
                dt = datetime(int(m.group(1)), int(m.group(2)), int(m.group(3)), tzinfo=timezone.utc)
            elif order == "YM":
                dt = datetime(int(m.group(1)), int(m.group(2)), 1, tzinfo=timezone.utc)
            elif order == "MDY" and m.group(1).lower() in MONTH_MAP:
                dt = datetime(int(m.group(3)), MONTH_MAP[m.group(1).lower()], int(m.group(2)), tzinfo=timezone.utc)
            elif order == "DMY" and m.group(2).lower() in MONTH_MAP:
                dt = datetime(int(m.group(3)), MONTH_MAP[m.group(2).lower()], int(m.group(1)), tzinfo=timezone.utc)
            elif order == "MY" and m.group(1).lower() in MONTH_MAP:
                dt = datetime(int(m.group(2)), MONTH_MAP[m.group(1).lower()], 1, tzinfo=timezone.utc)
            elif order == "Y":
                dt = datetime(int(m.group(1)), 1, 1, tzinfo=timezone.utc)
        except ValueError:
            pass
        if dt:
            break

    if not dt:
        return None
    precision = {"YM": "month", "MY": "month", "Y": "year"}.get(order, "day")
    pub_iso = dt.strftime({"month": "%Y-%m", "year": "%Y", "day": "%Y-%m-%d"}[precision])
    end = dt
    if precision == "month":
        end = dt.replace(day=calendar.monthrange(dt.year, dt.month)[1])
    elif precision == "year":
        end = dt.replace(month=12, day=31)
    return {
        "precision": precision, "earliest": dt, "latest": end,
        "raw_date": raw_d,
        "pub_iso": pub_iso,
        "url": raw_url,
        "canonical_url": canon_url,
        "wayback_url_date_poison": bool(wb_date_iso and wb_date_iso == pub_iso),
        "title": title_str,
        "work": work_str,
    }


def select_unique_high_idf_anchor(claim_plain: str, full_article_plain: str, window_words: int = 6):
    words = normalize_plain(claim_plain).split()
    # Sentence-level document frequency within this article.
    docs = [set(normalize_plain(x).split()) for x in re.split(r"[.!?\n]+", full_article_plain) if x.strip()]
    article = " " + normalize_plain(full_article_plain) + " "
    if len(words) < window_words:
        return None
    best_anchor = None
    best_score = -1
    for i in range(len(words) - window_words + 1):
        chunk = words[i: i + window_words]
        anchor = " ".join(chunk)
        if len(re.findall(r"(?= " + re.escape(anchor) + " )", article)) != 1:
            continue
        non_stop = [w for w in chunk if w not in STOPWORDS and len(w) >= 4]
        if len(non_stop) < 2:
            continue
        score = sum(1 + math.log((1 + len(docs)) / (1 + sum(w in doc for doc in docs)))
                    for w in set(non_stop))
        if score > best_score:
            best_score = score
            best_anchor = anchor
    return best_anchor


def classify_deterministic_traps(t0_dt: datetime, t1_pub: dict, t2_dt: datetime = None) -> str:
    if t1_pub.get("wayback_url_date_poison"):
        return "TRAP_C3_WAYBACK_DATE_POISON"
    if t2_dt and t2_dt < t0_dt:
        return "TRAP_F_PARTIAL_OR_DRIFTED_REF"
    if t2_dt and t2_dt < (t1_pub["earliest"] - timedelta(days=31)):
        return "TRAP_C1_CMS_REDATE"
    canon = t1_pub.get("canonical_url", "").lower()
    if re.search(r"/(?:about|about-us|about-[a-z0-9-]+|contact)/?$", canon) and not re.search(r"/20\d{2}/", canon):
        return "TRAP_C2_EVERGREEN_ACCESS_DATE"
    return None


def run_self_tests() -> None:
    # 1. Ignore access-date / archive-date while parsing real date=
    assert parse_cs1_pub_date("{{cite web|url=https://ex.org|access-date=14 June 2023}}") is None
    p1 = parse_cs1_pub_date("{{cite news|url=https://ex.org/a|title=Test|date=6 September 2023|access-date=25 September 2023}}")
    assert p1 and p1["pub_iso"] == "2023-09-06"

    # 2. Strip IABot {{Webarchive|date=...}} (Trap C3 fix)
    assert parse_cs1_pub_date("[https://theculturetrip.com/art Title] {{Webarchive|url=https://web.archive.org/web/20210123/https://theculturetrip.com/art|date=2021-01-23}}") is None

    # 3. Detect Wayback snapshot timestamp copied directly into CS1 |date=
    p_wb = parse_cs1_pub_date("{{cite web|url=https://web.archive.org/web/20210123184908/https://theculturetrip.com/art|date=2021-01-23}}")
    assert p_wb and p_wb["wayback_url_date_poison"] is True
    assert p_wb["canonical_url"] == "https://theculturetrip.com/art"

    # 4. Deterministic Trap C1 (T2 < T1 - 31d), C2 (/about URL), F1 (T2 < T0)
    t0 = datetime(2016, 4, 7, tzinfo=timezone.utc)
    t1_c1 = parse_cs1_pub_date("{{cite web|url=https://thoughtco.com/piano-2523388|date=March 4, 2019}}")
    t2_c1 = datetime(2018, 6, 23, tzinfo=timezone.utc)
    assert classify_deterministic_traps(t0, t1_c1, t2_c1) == "TRAP_C1_CMS_REDATE"

    t1_c2 = parse_cs1_pub_date("{{cite web|url=https://www.churchie.com.au/about-churchie|date=14 September 2021}}")
    assert classify_deterministic_traps(t0, t1_c2, datetime(2022, 3, 14, tzinfo=timezone.utc)) == "TRAP_C2_EVERGREEN_ACCESS_DATE"

    assert classify_deterministic_traps(datetime(2019, 3, 22, tzinfo=timezone.utc), p1, datetime(2018, 4, 6, tzinfo=timezone.utc)) == "TRAP_F_PARTIAL_OR_DRIFTED_REF"

    # 5. Trap E boilerplate anchor rejection
    doc_plain = (
        "alioth based on the marvel comics creature of the same name is a cloud entity. "
        "sparky based on the marvel comics creature of the same name is a dog killed by ralph bohner."
    )
    claim_plain = "sparky based on the marvel comics creature of the same name is a dog killed by ralph bohner"
    anc = select_unique_high_idf_anchor(claim_plain, doc_plain, window_words=6)
    assert anc is not None and "marvel comics creature of the" not in anc
    assert "bohner" in anc or "sparky" in anc

    print("[harness self-test] All 5 deterministic forensics & Trap C1/C2/C3/E/F assertions passed.")


def investigate(revs, anchor, url=None, publication=None, limit=200, source_quote=None):
    """Enumerate transitions, including deletions and reinsertions missed by binary search."""
    transitions = []
    previous = last = before = None
    count = 0
    truncated = False
    for rev in revs:
        if count >= limit:
            truncated = True
            break
        result = inspect_text(rev["text"], anchor, url)
        if result != previous:
            transitions.append(dict(**stamp(rev), **result))
        if publication and rev["timestamp"][:10] < publication["earliest"].date().isoformat():
            before = dict(**stamp(rev), **result)
        previous, last = result, stamp(rev)
        count += 1
    if not last:
        raise ValueError("Empty history")
    origin = next((t for t in transitions if t["anchor_found"]), None)
    attached = next((t for t in transitions if t["state"] in {"LIVE", "TAGGED"}), None)
    flags = []
    if any(t["anchor_count"] > 1 for t in transitions):
        flags.append("TRAP_E_ANCHOR_COLLISION")
    if source_quote is not None and " " + normalize_plain(anchor) + " " not in " " + normalize_plain(source_quote) + " ":
        flags.append("TRAP_F_PARTIAL_OR_DRIFTED_REF")
    if not origin or origin["referenced"]:
        flags.append("NO_UNSOURCED_ORIGIN")
    if publication and origin:
        parse = lambda row: datetime.fromisoformat(row["timestamp"].replace("Z", "+00:00"))
        trap = classify_deterministic_traps(parse(origin), publication, parse(attached) if attached else None)
        if trap:
            flags.append(trap)
        if truncated and parse(last) < publication["earliest"]:
            before = None
        if not before or not before["anchor_found"] or before["referenced"]:
            flags.append("NO_UNSOURCED_SNAPSHOT")
        if not attached or not parse(origin) < publication["earliest"] <= publication["latest"] <= parse(attached):
            flags.append("UNPROVEN_DATE_ORDER")
    if truncated or transitions[0]["parentid"]:
        flags.append("PARTIAL_HISTORY")
    return dict(revisions_checked=count, last=last, transitions=transitions,
                first_observed_anchor=origin, first_observed_attachment=attached,
                last_before_publication_window=before, flags=flags,
                requires_independent_prior_art_and_source_review=True)


def main():
    ap = argparse.ArgumentParser(description="Anticitogenesis MediaWiki Forensics Harness")
    ap.add_argument("--self-test", action="store_true")
    ap.add_argument("--bisect", nargs=2, metavar=("ARTICLE", "ANCHOR"))
    ap.add_argument("--reference", help="T1 CS1 citation with original URL and date")
    ap.add_argument("--limit", type=int, default=200)
    ap.add_argument("--start-id", type=int)
    ap.add_argument("--end-id", type=int, help="Pin the final revision for replay")
    ap.add_argument("--source-quote", help="Check the anchor against this original source excerpt")
    args = ap.parse_args()
    if args.self_test:
        run_self_tests()
        return
    if not args.bisect or args.limit < 1:
        ap.error("Supply --bisect ARTICLE ANCHOR and a positive limit")
    article, anchor = args.bisect
    if not normalize_plain(anchor) or "|" in article:
        ap.error("Supply a single article and a nonempty anchor")
    pub = parse_cs1_pub_date(args.reference) if args.reference else None
    if args.reference and (not pub or not pub["canonical_url"]):
        ap.error("Require an explicit publication date and source URL")
    revs = history(WikiForensicsClient(), article, newer=True, start=args.start_id, end=args.end_id, limit=args.limit+1)
    report = investigate(revs, anchor, pub and pub["canonical_url"], pub, args.limit, args.source_quote)
    if args.end_id and report["last"]["revid"] != args.end_id:
        report["flags"].append("END_REVISION_NOT_REACHED")
    print(json.dumps(dict(article=article, anchor=anchor, source=pub, source_quote=args.source_quote,
                          **report), indent=2, default=str))


if __name__ == "__main__":
    main()
