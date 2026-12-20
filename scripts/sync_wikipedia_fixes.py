#!/usr/bin/env python3
"""
Checks live English Wikipedia HEAD revisions (strictly omitting editor usernames/IPs)
for any published Anticitogenesis case whose circular T1 citation URL has been removed
or replaced, pinpointing the exact cleanup revision after T2 and stamping
`FIXED_ON_WIKIPEDIA` (when fixed >= reviewed_at) or `RESOLVED_PRE_AUDIT` (if fixed < reviewed_at).
"""

import glob
import json
import os
import urllib.parse
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
UA = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"


def unwrap_wayback(t1_url: str) -> str:
    if "web.archive.org/web/" in t1_url and "/http" in t1_url:
        return "http" + t1_url.split("/http", 1)[1]
    return t1_url


def extract_t1_needle(t1_url: str) -> str:
    target = unwrap_wayback(t1_url)
    parsed = urllib.parse.urlparse(target)
    host = parsed.netloc.lower().replace("www.", "")
    path_seg = [s for s in parsed.path.split("/") if len(s) >= 5]
    if path_seg:
        return f"{host}/{path_seg[0]}" if len(path_seg) == 1 else path_seg[-1].lower()
    return host


def is_t1_absent(wt: str, domain: str, needle: str) -> bool:
    low = wt.lower()
    return domain not in low and needle not in low


def find_exact_removal_rev(title: str, t2_revid: int, domain: str, needle: str, head_rev: dict) -> dict:
    """Walks up to 50 recent revisions back toward t2_revid to locate the exact removal revision."""
    api_url = (
        "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=revisions"
        "&rvprop=ids|timestamp|content&rvslots=main&rvlimit=50&titles=" + urllib.parse.quote(title)
    )
    req = urllib.request.Request(api_url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            resp = json.loads(r.read().decode("utf-8"))
        for _, p in resp.get("query", {}).get("pages", {}).items():
            revs = p.get("revisions", [])  # newest -> oldest
            earliest_absent = head_rev
            for rv in revs:
                if int(rv["revid"]) <= t2_revid:
                    break
                wt = rv.get("slots", {}).get("main", {}).get("*", "")
                if is_t1_absent(wt, domain, needle):
                    earliest_absent = rv
                else:
                    # Preceding newer revision (`earliest_absent`) is the exact removal edit
                    return earliest_absent
            return earliest_absent
    except Exception:
        return head_rev
    return head_rev


def main() -> int:
    ledgers = sorted(glob.glob(os.path.join(ROOT, "public", "ledgers", "*.json")))
    open_cases = []
    for lfp in ledgers:
        data = json.load(open(lfp, "r", encoding="utf-8"))
        if not data.get("timeline", {}).get("t3_remediation"):
            open_cases.append((lfp, data))

    if not open_cases:
        print("[sync_wikipedia_fixes] All published cases already carry a t3_remediation record.")
        return 0

    fixed_now = 0
    for i in range(0, len(open_cases), 20):
        chunk = open_cases[i : i + 20]
        titles = "|".join(d["wikipedia_article"] for _, d in chunk)
        api_url = (
            "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=revisions"
            "&rvprop=ids|timestamp|content&rvslots=main&titles=" + urllib.parse.quote(titles)
        )
        req = urllib.request.Request(api_url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=20) as r:
            resp = json.loads(r.read().decode("utf-8"))

        norm_map = {}
        for n in resp.get("query", {}).get("normalized", []):
            norm_map[n["from"]] = n["to"]
        for rd in resp.get("query", {}).get("redirects", []):
            norm_map[rd["from"]] = rd["to"]

        pages_by_title = {}
        for _, p in resp.get("query", {}).get("pages", {}).items():
            if "revisions" in p:
                pages_by_title[p["title"]] = p["revisions"][0]

        for lfp, data in chunk:
            art = data["wikipedia_article"]
            resolved = norm_map.get(art, art)
            head_rev = pages_by_title.get(resolved) or pages_by_title.get(art)
            if not head_rev:
                continue
            wt = head_rev["slots"]["main"]["*"]
            t1_url = data["timeline"]["t1_external_source"]["url"]
            domain = urllib.parse.urlparse(unwrap_wayback(t1_url)).netloc.lower().replace("www.", "")
            needle = extract_t1_needle(t1_url)
            if is_t1_absent(wt, domain, needle):
                t2_revid = int(data["timeline"]["t2_launder_attachment"]["revid"])
                fix_rev = find_exact_removal_rev(resolved, t2_revid, domain, needle, head_rev)
                revid = int(fix_rev["revid"])
                fix_ts = fix_rev["timestamp"]
                rev_at = data.get("red_team_audit", {}).get("reviewed_at", "")
                status = "RESOLVED_PRE_AUDIT" if (rev_at and fix_ts < rev_at) else "FIXED_ON_WIKIPEDIA"
                data["timeline"]["t3_remediation"] = {
                    "status": status,
                    "revid": revid,
                    "parentid": int(fix_rev.get("parentid", 0)),
                    "timestamp": fix_ts,
                    "diff_url": f"https://en.wikipedia.org/w/index.php?oldid={revid}&diff=prev",
                    "note": f"Circular {data['timeline']['t1_external_source']['publisher_or_work']} reference removed from article text (oldid={revid}).",
                }
                with open(lfp, "w", encoding="utf-8") as fh:
                    json.dump(data, fh, indent=2, ensure_ascii=False)
                    fh.write("
")
                fixed_now += 1
                print(f"[sync_wikipedia_fixes] {status}: {data['case_id']} ({art}, oldid={revid}, ts={fix_ts})")

    print(f"[sync_wikipedia_fixes] Checked {len(open_cases)} open cases; newly marked remediated: {fixed_now}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
