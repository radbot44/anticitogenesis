#!/usr/bin/env python3
"""
Checks live English Wikipedia HEAD revisions (strictly omitting editor usernames/IPs)
for any published Anticitogenesis case whose circular T1 citation URL has been removed
or replaced, stamping `timeline.t3_remediation` automatically.
"""

import glob
import json
import os
import re
import urllib.parse
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
UA = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"


def extract_t1_needle(t1_url: str) -> str:
    target = t1_url
    if "web.archive.org/web/" in target and "/http" in target:
        target = "http" + target.split("/http", 1)[1]
    parsed = urllib.parse.urlparse(target)
    host = parsed.netloc.lower().replace("www.", "")
    path_seg = [s for s in parsed.path.split("/") if len(s) >= 5]
    if path_seg:
        return f"{host}/{path_seg[0]}" if len(path_seg) == 1 else path_seg[-1].lower()
    return host


def main() -> int:
    ledgers = sorted(glob.glob(os.path.join(ROOT, "public", "ledgers", "*.json")))
    open_cases = []
    for lfp in ledgers:
        data = json.load(open(lfp, "r", encoding="utf-8"))
        if not data.get("timeline", {}).get("t3_remediation"):
            open_cases.append((lfp, data))

    if not open_cases:
        print("[sync_wikipedia_fixes] All published cases are already marked FIXED_ON_WIKIPEDIA.")
        return 0

    fixed_now = 0
    # Batch query up to 20 titles at a time, strictly omitting `user` from rvprop (zero PII)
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
            rev = pages_by_title.get(resolved) or pages_by_title.get(art)
            if not rev:
                continue
            wt = rev["slots"]["main"]["*"].lower()
            t1_url = data["timeline"]["t1_external_source"]["url"]
            domain = urllib.parse.urlparse(
                "http" + t1_url.split("/http", 1)[1] if "web.archive.org" in t1_url and "/http" in t1_url else t1_url
            ).netloc.lower().replace("www.", "")
            needle = extract_t1_needle(t1_url)
            if domain not in wt and needle not in wt:
                revid = int(rev["revid"])
                data["timeline"]["t3_remediation"] = {
                    "status": "FIXED_ON_WIKIPEDIA",
                    "revid": revid,
                    "parentid": int(rev.get("parentid", 0)),
                    "timestamp": rev["timestamp"],
                    "diff_url": f"https://en.wikipedia.org/w/index.php?oldid={revid}&diff=prev",
                    "note": f"Circular {data['timeline']['t1_external_source']['publisher_or_work']} reference no longer present in live article text at HEAD (oldid={revid}).",
                }
                with open(lfp, "w", encoding="utf-8") as fh:
                    json.dump(data, fh, indent=2, ensure_ascii=False)
                    fh.write("\n")
                fixed_now += 1
                print(f"[sync_wikipedia_fixes] Newly fixed on Wikipedia: {data['case_id']} ({art}, oldid={revid})")

    print(f"[sync_wikipedia_fixes] Checked {len(open_cases)} open cases; newly marked fixed: {fixed_now}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
