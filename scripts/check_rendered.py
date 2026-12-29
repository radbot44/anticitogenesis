"""Check the static output readers receive after Astro builds."""
from html import unescape
import json
from pathlib import Path
import re

from check_publication import read_pages, check_publication

ROOT = Path(__file__).resolve().parents[1]


def check():
    pages = ROOT / "dist"
    documents = read_pages(pages)
    cases = []
    ledgers = list((ROOT / "public/ledgers").glob("*.json"))
    stats = json.loads((pages / "stats.json").read_text(encoding="utf8"))["stats"]
    aliases = {key: row["mergedInto"] for file in (ROOT / "src/editorial").glob("*.json")
               for key, row in json.loads(file.read_bytes()).items() if "mergedInto" in row}
    canonical_count = len(ledgers) - len(aliases)
    slugs = {json.loads(file.read_bytes())["case_id"]: file.stem for file in ledgers}
    if stats["monitoredRecords"] != len(ledgers) or stats["publishedCases"] != canonical_count or sum(stats[key] for key in (
            "stillLiveOnWikipedia", "fixedOnWikipedia", "resolvedPreAudit", "needsConfirmation", "noReturn", "mixedStatus")) != canonical_count:
        raise ValueError("Status totals do not reconcile")
    catalog = json.loads((pages / "packs/catalog.min.json").read_text(encoding="utf8"))
    audit = documents["/packs/"]
    browser = documents["/cases/"]
    if any('id="' + row["cito_id"] + '"' not in audit for row in catalog["entries"]):
        raise ValueError("Missing claim in audit log")
    if 'name="status"' not in browser or 'name="finding"' not in browser:
        raise ValueError("Missing independent case filters")
    prior = 0
    home = documents["/"]
    if "view=talk-slip" in home:
        raise ValueError("Homepage links to an automatic notice")
    for path in ledgers:
        case = json.loads(path.read_text(encoding="utf8"))
        cases.append(case)
        key = case["case_id"]
        slug = slugs[aliases.get(key,key)]
        html = documents["/cases/" + slug + "/"]
        if case["sha256_fingerprint"] not in html or case["red_team_audit"]["review_id"] not in html:
            raise ValueError(f"{key}: missing evidence record")
        if key in aliases:
            old = "/cases/" + case["slug"] + "/"
            target = "/cases/" + slug + "/"
            if (old in browser or f'content="0;url={target}"' not in documents[old]
                    or f'{old} {target} 301' not in (pages / "_redirects").read_text(encoding="utf8")
                    or key not in browser):
                raise ValueError(f"{key}: missing alias, search identity or redirect")
            for field in ("t0_origin","t2_launder_attachment"):
                if case["timeline"][field]["diff_url"] not in unescape(html):
                    raise ValueError(f"{key}: missing evidence link")
        if "slip-wikitext" in html or 'id="paper-trail"' not in html:
            raise ValueError(f"{path.name}: check evidence links")
        text = " ".join(unescape(re.sub(r"<[^>]*>", "", html)).split())
        if '/cases/' + slug + '/' not in browser or 'id="record"' not in html:
            raise ValueError(f"{path.name}: missing investigation or record")
        if 'data-mark' not in html or 'data-preview' not in html:
            raise ValueError(f"{path.name}: missing comparison or preview")
        timeline = case["timeline"]
        trail = html.split('id="paper-trail"', 1)[1].split('</section>', 1)[0]
        if timeline["t2_launder_attachment"] is None:
            if "No revision establishing a citation back" not in text or 'data-step="return"' in trail:
                raise ValueError(f"{path.name}: unsupported return citation")
        if timeline["t1_external_source"]["verified_true_pub_date_iso"] is None and "Publication date unverified" not in text:
            raise ValueError(f"{path.name}: missing publication caveat")
        for review in case.get("review_history", []):
            for finding in review["findings"]:
                if " ".join(finding.split()) not in text:
                    raise ValueError(f"{path.name}: omitted evidence review")
        for ref in case["red_team_audit"]["prior_art_citations"]:
            title = ref if isinstance(ref, str) else ref["title"]
            if " ".join(title.split()) not in text:
                raise ValueError(f"{path.name}: omitted prior art")
            prior += 1
    check_publication(pages, documents, catalog, cases, aliases)
    print(f"Verified {canonical_count} investigations, {len(ledgers)} case records and {prior} prior sources.")


if __name__ == "__main__":
    check()
