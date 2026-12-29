"""Check the static output readers receive after Astro builds."""
from html import unescape
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def check():
    pages = ROOT / "dist"
    ledgers = list((ROOT / "public/ledgers").glob("*.json"))
    stats = json.loads((pages / "stats.json").read_text(encoding="utf8"))["stats"]
    if stats["publishedCases"] != len(ledgers) or sum(stats[key] for key in (
            "stillLiveOnWikipedia", "fixedOnWikipedia", "resolvedPreAudit", "needsConfirmation", "noReturn")) != len(ledgers):
        raise ValueError("Status totals do not reconcile")
    catalog = json.loads((pages / "packs/catalog.min.json").read_text(encoding="utf8"))
    audit = (pages / "packs/index.html").read_text(encoding="utf8")
    browser = (pages / "cases/index.html").read_text(encoding="utf8")
    if any('id="' + row["cito_id"] + '"' not in audit for row in catalog["entries"]):
        raise ValueError("Missing claim in audit log")
    if 'name="status"' not in browser or 'name="finding"' not in browser:
        raise ValueError("Missing independent case filters")
    prior = 0
    home = (pages / "index.html").read_text(encoding="utf8")
    if "view=talk-slip" in home:
        raise ValueError("Homepage links to an automatic notice")
    for path in ledgers:
        case = json.loads(path.read_text(encoding="utf8"))
        html = (pages / "cases" / case["slug"] / "index.html").read_text(encoding="utf8")
        if "slip-wikitext" in html or 'id="paper-trail"' not in html:
            raise ValueError(f"{path.name}: check evidence links")
        text = " ".join(unescape(re.sub(r"<[^>]*>", "", html)).split())
        if '/cases/' + case["slug"] + '/' not in browser or 'id="record"' not in html:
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
    print(f"Verified {len(ledgers)} case pages and {prior} prior sources.")


if __name__ == "__main__":
    check()
