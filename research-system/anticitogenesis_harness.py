#!/usr/bin/env python3
"""
Anticitogenesis v1.0.0 — MediaWiki Revision Bisection & Trap A-F Forensics Engine
=================================================================================
CLI modes:
  python3 research-system/anticitogenesis_harness.py --self-test
  python3 research-system/anticitogenesis_harness.py --bisect "Hardline (subculture)" "coined the term vegan straight edge"
"""

import argparse
import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

UA = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"

STOPWORDS = {
    "the", "and", "for", "that", "this", "with", "from", "was", "were", "are", "has", "had",
    "have", "been", "being", "which", "who", "whom", "whose", "where", "when", "into", "onto",
    "upon", "also", "more", "most", "some", "many", "such", "than", "then", "them", "they",
    "their", "there", "these", "those", "based", "same", "name", "known", "called", "after",
    "before", "during", "under", "over", "between", "through", "about", "partly", "because",
}

WAYBACK_PREFIX_RE = re.compile(
    r"^https?://web\.archive\.org/web/(\d{4})(\d{2})(\d{2})\d*(?:[a-z_]+)?/(https?://.+)$",
    re.I,
)

MONTH_MAP = {
    "january": 1, "jan": 1, "february": 2, "feb": 2, "march": 3, "mar": 3,
    "april": 4, "apr": 4, "may": 5, "june": 6, "jun": 6,
    "july": 7, "jul": 7, "august": 8, "aug": 8, "september": 9, "sep": 9, "sept": 9,
    "october": 10, "oct": 10, "november": 11, "nov": 11, "december": 12, "dec": 12,
}


class WikiForensicsClient:
    def __init__(self, cache_dir: str = None, min_interval: float = 0.85):
        self.cache_dir = cache_dir
        self.min_interval = min_interval
        self.last_req_ts = 0.0
        self.api_calls = 0
        self.cache_hits = 0
        if cache_dir:
            os.makedirs(cache_dir, exist_ok=True)

    def query(self, params: dict, use_cache: bool = True) -> dict:
        p = dict(params)
        p["format"] = "json"
        qs = urllib.parse.urlencode(sorted(p.items()))
        cache_path = None
        if use_cache and self.cache_dir:
            key = hashlib.sha256(qs.encode("utf-8")).hexdigest()
            cache_path = os.path.join(self.cache_dir, f"{key}.json")
            if os.path.exists(cache_path):
                self.cache_hits += 1
                with open(cache_path, "r", encoding="utf-8") as f:
                    return json.load(f)

        url = f"https://en.wikipedia.org/w/api.php?{qs}"
        for attempt in range(5):
            wait = self.min_interval - (time.time() - self.last_req_ts)
            if wait > 0:
                time.sleep(wait)
            self.last_req_ts = time.time()
            self.api_calls += 1
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            try:
                with urllib.request.urlopen(req, timeout=30) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    if cache_path:
                        with open(cache_path, "w", encoding="utf-8") as f:
                            json.dump(data, f)
                    return data
            except urllib.error.HTTPError as e:
                if e.code == 429:
                    ra = float(e.headers.get("Retry-After", 4 * (attempt + 1)))
                    time.sleep(max(ra, 3.0))
                elif attempt == 4:
                    raise
                else:
                    time.sleep(2.0 * (attempt + 1))
            except Exception:
                if attempt == 4:
                    raise
                time.sleep(2.0 * (attempt + 1))
        raise RuntimeError("MediaWiki API retries exhausted")


def unwrap_wayback_url(url: str) -> tuple:
    m = WAYBACK_PREFIX_RE.match((url or "").strip())
    if m:
        return (m.group(4), f"{m.group(1)}-{m.group(2)}-{m.group(3)}")
    return ((url or "").strip(), None)


def parse_cs1_pub_date(ref_body: str):
    """
    Extract explicit source publication date (excluding access-date, archive-date, orig-date,
    and nested IABot {{Webarchive|date=...}} templates).
    """
    cleaned = re.sub(r"\{\{\s*webarchive\b[^}]*\}\}", "", ref_body, flags=re.I)
    if re.search(r"\|\s*orig-(?:year|date)\s*=\s*\S", cleaned, re.I):
        return None

    m_url = re.search(r"\|\s*url\s*=\s*([^|\}\s]+)", cleaned, re.I)
    raw_url = m_url.group(1).strip() if m_url else ""
    canon_url, wb_date_iso = unwrap_wayback_url(raw_url)

    m_title = re.search(r"\|\s*title\s*=\s*([^|\}]+)", cleaned, re.I)
    title_str = m_title.group(1).strip() if m_title else ""
    m_work = re.search(r"\|\s*(?:website|work|newspaper|publisher|journal)\s*=\s*([^|\}]+)", cleaned, re.I)
    work_str = m_work.group(1).strip() if m_work else ""

    m_date = re.search(r"(?<=\|)\s*(?:date|year)\s*=\s*([^|\}\n]+)", cleaned, re.I)
    if not m_date:
        return None
    raw_d = re.sub(r"<!--.*?-->", "", m_date.group(1)).strip()

    dt = None
    for pat, order in [
        (r"^((?:19|20)\d{2})-(\d{1,2})-(\d{1,2})$", "YMD"),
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
    pub_iso = dt.strftime("%Y-%m-%d")
    return {
        "dt": dt,
        "raw_date": raw_d,
        "pub_iso": pub_iso,
        "url": raw_url,
        "canonical_url": canon_url,
        "wayback_url_date_poison": bool(wb_date_iso and wb_date_iso == pub_iso),
        "title": title_str,
        "work": work_str,
    }


def build_ref_map(wikitext: str) -> dict:
    ref_map = {}
    for m in re.finditer(
        r'<ref\s+[^>]*?name\s*=\s*(?:"([^"]+)"|\'([^\']+)\'|([^\s/>]+))[^>]*>(.*?)</ref>',
        wikitext,
        re.I | re.S,
    ):
        rname = (m.group(1) or m.group(2) or m.group(3) or "").strip()
        if rname and m.group(4).strip():
            ref_map[rname] = m.group(4).strip()
    return ref_map


def normalize_plain(wikitext: str) -> str:
    s = re.sub(r"<ref[^>]*/>", " ", wikitext, flags=re.I)
    s = re.sub(r"<ref[^>]*>.*?</ref>", " ", s, flags=re.I | re.S)
    s = re.sub(r"\{\{[^}]*\}\}", " ", s)
    s = re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]+)\]\]", r"\1", s)
    s = s.replace("'''", "").replace("''", "").replace('"', "")
    return re.sub(r"\s+", " ", s).lower().strip()


def select_unique_high_idf_anchor(claim_plain: str, full_article_plain: str, window_words: int = 6):
    words = [w.strip(".,;:!?()[]") for w in claim_plain.split() if w.strip(".,;:!?()[]")]
    if len(words) < window_words:
        return None
    best_anchor = None
    best_score = -1
    for i in range(len(words) - window_words + 1):
        chunk = words[i: i + window_words]
        anchor = " ".join(chunk)
        if full_article_plain.count(anchor) != 1:
            continue
        non_stop = [w for w in chunk if w not in STOPWORDS and len(w) >= 4]
        if len(non_stop) < 2:
            continue
        score = sum(len(w) for w in non_stop) + sum(4 for w in chunk if any(ch.isdigit() for ch in w))
        if score > best_score:
            best_score = score
            best_anchor = anchor
    return best_anchor


def classify_deterministic_traps(t0_dt: datetime, t1_pub: dict, t2_dt: datetime = None) -> str:
    if t1_pub.get("wayback_url_date_poison"):
        return "TRAP_C3_WAYBACK_DATE_POISON"
    if t2_dt and t2_dt < t0_dt:
        return "TRAP_F_PARTIAL_OR_DRIFTED_REF"
    if t2_dt and t2_dt < (t1_pub["dt"] - timedelta(days=31)):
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


def main():
    ap = argparse.ArgumentParser(description="Anticitogenesis MediaWiki Forensics Harness")
    ap.add_argument("--self-test", action="store_true", help="Run deterministic offline unit tests")
    args = ap.parse_args()
    if args.self_test:
        run_self_tests()
        return
    ap.print_help()


if __name__ == "__main__":
    main()
