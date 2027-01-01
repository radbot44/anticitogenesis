"""Read-only Wikipedia monitor. Never edit a case ledger or infer fixes from errors."""
import argparse
import json
import sys
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "research-system"))
from wiki import WikiForensicsClient, history, inspect_text, revisions, stamp


def observe(client, case, head, previous, limit):
    tl = case["timeline"]
    attachment = tl["t2_launder_attachment"]
    fingerprint = case["sha256_fingerprint"]
    result = dict(fingerprint=fingerprint, head=stamp(head), state="UNCERTAIN")

    def state(rev):
        if not rev["text"].strip() or rev["text"].lstrip().lower().startswith("#redirect"):
            return "UNCERTAIN"
        return inspect_text(rev["text"], case["core_anchor"], tl["t1_external_source"]["url"],
                            case["claim_text"], monitoring=True)["state"]

    if (previous and previous["fingerprint"] == fingerprint and previous["head"] == result["head"]
            and (previous.get("review_note") or previous["state"] != "UNCERTAIN")):
        return previous
    if attachment is None:
        result["state"] = "NO_RETURN"
        return result
    t2 = attachment["revid"]
    current = state(head)
    if current in {"LIVE", "TAGGED"}:
        result["state"] = current
    elif current == "ABSENT" and head["revid"] > t2:
        # Walk back from the pinned HEAD. The last uninterrupted absence must
        # begin at an edit whose direct parent still has this exact attachment.
        child = head
        for parent in history(client, case["pageid"], start=head["revid"], limit=limit):
            if parent["revid"] == head["revid"]:
                continue
            if parent["revid"] < t2 or child["parentid"] != parent["revid"]:
                break
            prior = state(parent)
            if prior in {"LIVE", "TAGGED"}:
                result["removal"] = stamp(child)
                result["state"] = ("PRE_FIXED" if child["timestamp"] < case["red_team_audit"]["reviewed_at"]
                                   else "FIXED")
                break
            if prior != "ABSENT" or parent["revid"] == t2:
                break
            child = parent
    return result


def track_changes(previous, current, checked):
    """Carry forward confirmed intervals, including across an inconclusive read."""
    if not previous or previous["fingerprint"] != current["fingerprint"]:
        return current
    events = list(previous.get("events", []))
    for row in (previous, current):
        removed = row.get("removal")
        if removed and not any(e.get("removed") == removed for e in events):
            events.append({"removed": removed})
    if events and current["state"] in {"LIVE", "TAGGED"}:
        last = events[-1]
        head = current["head"]
        if "present" not in last and head["revid"] > last["removed"]["revid"]:
            # This proves presence by the checked revision. An intermediate
            # edit may be responsible, so report the interval, not an exact edit.
            last = dict(last, present=head, observed_at=checked)
            events[-1] = last
    return dict(current, events=events) if events else current


def scan(client, cases, previous, limit):
    rows = {}
    for i in range(0, len(cases), 12):
        chunk = cases[i:i+12]
        ids = sorted({c["pageid"] for c in chunk})
        pages, more = revisions(client, pageids="|".join(map(str, ids)))
        heads = {p["pageid"]: p["revisions"][0] for p in pages}
        if more or set(heads) != set(ids):
            raise ValueError("Incomplete HEAD response")
        for case in chunk:
            key = case["case_id"]
            rows[key] = observe(client, case, heads[case["pageid"]], previous.get(key), limit)
        print(f"Checked {len(rows)} of {len(cases)}", dict(Counter(r["state"] for r in rows.values())), flush=True)
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--history-limit", type=int, default=180)
    parser.add_argument("--refresh", action="store_true", help="Re-evaluate automated results, retaining reviews bound to identical evidence and HEAD")
    parser.add_argument("--write", action="store_true", help="Publish a complete observation snapshot locally")
    args = parser.parse_args()
    cases = sorted((json.loads(p.read_text(encoding="utf8")) for p in (ROOT / "public/ledgers").glob("*.json")),
                   key=lambda c: c["case_id"])
    if not cases or args.history_limit < 2:
        parser.error("Need ledgers and at least two revisions")
    output = ROOT / "public/observations.json"
    previous = json.loads(output.read_text(encoding="utf8"))["cases"] if output.exists() else {}
    reuse = previous
    if args.refresh:
        reuse = {k: row for k, row in previous.items() if row.get("review_note")}
    rows = scan(WikiForensicsClient(), cases, reuse, args.history_limit)
    checked = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    rows = {key: track_changes(previous.get(key), row, checked) for key, row in rows.items()}
    if args.write:
        # A network failure never replaces the last successful snapshot.
        scratch = ROOT / "scratch"
        scratch.mkdir(exist_ok=True)
        temp = scratch / "observations.json"
        temp.write_text(json.dumps(dict(version=1, checked_at=checked, cases=rows), indent=2) + "\n", encoding="utf8")
        temp.replace(output)


if __name__ == "__main__":
    main()
