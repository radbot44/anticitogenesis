"""Append complete, validated citopacks. Corrections never enter through the outbox."""
import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from datetime import datetime, timezone
from pathlib import Path

CODE = Path(__file__).resolve().parent
PARTS = ("public/packs", "public/ledgers", "src/content/cases", "src/editorial", "src/visuals", "src/stories")
SLUG = r"[a-z0-9]+(?:-[a-z0-9]+)*"
UNSIGNED = "0" * 64


def unique(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError("Duplicate JSON key: " + key)
        result[key] = value
    return result


def unpack(filename):
    files = {}
    with zipfile.ZipFile(filename) as bundle:
        if sum(member.file_size for member in bundle.infolist()) > 32 * 1024 * 1024:
            raise ValueError("Bundle exceeds 32 MiB expanded")
        for info in bundle.infolist():
            name = info.filename
            if info.is_dir():
                continue
            if name in files or not re.fullmatch(rf"entries\.json|cases/{SLUG}\.md|stories/{SLUG}\.json|visuals/{SLUG}\.json|editorial/{SLUG}\.json|ledgers/{SLUG}\.json", name):
                raise ValueError("Duplicate or unexpected bundle member: " + name)
            raw = bundle.read(info).decode("utf-8-sig").replace("\r\n", "\n")
            files[name] = json.loads(raw, object_pairs_hook=unique) if name.endswith(".json") else raw
    items = files.pop("entries.json", None)
    if isinstance(items, dict):
        items = items.get("entries")
    if not isinstance(items, list) or not items or any(not isinstance(x, dict) for x in items):
        raise ValueError("Expected a nonempty entries.json array")
    return items, files


def identity(item):
    # Changing a verdict or title cannot create a second record for the same evidence.
    return (item["pageid"], item["t0_revid"], item["t2_revid"],
            item["t1_url"].strip(), " ".join(item["claim_text"].casefold().split()))


def comparable(row):
    derived = {"sha256_fingerprint", "cito_id", "case_id", "lag_years", "pack_id"}
    result = {k: v for k, v in row.items() if k not in derived}
    if "timeline" in result:
        result["timeline"] = {k: v for k, v in result["timeline"].items()
                              if k not in {"lag_years_t0_to_t1", "launder_delay_days_t1_to_t2"}}
    return result


def markdown(raw, case_id, cito_id):
    header, sep, body = raw.removeprefix("---\n").partition("\n---\n")
    if not raw.startswith("---\n") or not sep or not body.strip():
        raise ValueError("Incomplete Markdown")
    for key, value in [("caseId", case_id), ("citoId", cito_id)]:
        header, n = re.subn(rf"^{key}:.*$", f'{key}: "{value}"', header, flags=re.M)
        if n != 1:
            raise ValueError("Expected one " + key)
    header = re.sub(r"^lagYears:.*\n?", "", header, flags=re.M)
    return "---\n" + header.rstrip() + sep + body


def load(path):
    return json.loads(path.read_text(encoding="utf8"), object_pairs_hook=unique)


def save(path, obj):
    path.write_bytes((json.dumps(obj, ensure_ascii=False, indent=2) + "\n").encode())


def stage(root, items, files, allow_historical):
    packs, ledgers, cases, editorial, visuals, stories = (root / folder for folder in PARTS)
    published = {}
    for filename in editorial.glob("*.json"):
        published.update(load(filename))
    shards = {p.stem: load(p) for p in packs.glob("pack-*.json")}
    existing = {identity(e): e for shard in shards.values() for e in shard["entries"]}
    last = max((int(e["cito_id"][5:]) for e in existing.values()), default=9999)
    case_num = max((int(load(p)["case_id"][5:]) for p in ledgers.glob("*.json")), default=0)
    assigned, used, dirty = [], set(), set()
    for item in items:
        if "case_id" in item or "timeline" in item or "pack_id" in item:
            raise ValueError("Unexpected reserved entry field")
        key = identity(item)
        if key in used:
            raise ValueError("Repeated entry in one bundle")
        used.add(key)
        old = existing.get(key)
        if old:
            if comparable(old) != comparable(item):
                raise ValueError("Conflicting replay of " + old["cito_id"])
            cid = old["cito_id"]
        else:
            last += 1
            cid = f"CITO-{last:05d}"
            block = last // 100 * 100
            name = f"pack-{block:05d}"
            shard = shards.setdefault(name, dict(schema_version="1.0.0", pack_id=name, block_start=block, entries=[]))
            item.update(cito_id=cid, sha256_fingerprint=UNSIGNED)
            shard["entries"].append(item)
            shard["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
            assigned.append(cid)
            dirty.add(name)

        slug = item.get("monograph_slug")
        if slug is None:
            continue
        if not re.fullmatch(SLUG, slug):
            raise ValueError("Invalid slug")
        data = files.pop(f"ledgers/{slug}.json")
        prose = files.pop(f"cases/{slug}.md")
        story_path = f"stories/{slug}.json"
        if story_path in files and not isinstance(files[story_path], dict):
            raise ValueError("Expected a story object for " + slug)
        narrative = files.pop(story_path, None)
        copy_path = f"editorial/{slug}.json"
        if copy_path in files and not isinstance(files[copy_path], dict):
            raise ValueError("Expected an editorial object for " + slug)
        copy = files.pop(copy_path, None)
        visual_path = f"visuals/{slug}.json"
        if visual_path in files and not isinstance(files[visual_path], dict):
            raise ValueError("Expected a visual sourcing object for " + slug)
        leads = files.pop(visual_path, None)
        if copy is not None and "mergedInto" in copy:
            raise ValueError("Merges require a reviewed repository change")
        if not isinstance(data["timeline"], dict) or "cito_id" in data:
            raise ValueError("Malformed case ledger")
        if data["slug"] != slug:
            raise ValueError("Ledger slug mismatch")
        lp, mp = ledgers / (slug + ".json"), cases / (slug + ".md")
        if old:
            saved = load(lp)
            existing_story = stories / (saved["case_id"] + ".json")
            if narrative is not None and (not existing_story.exists() or load(existing_story) != narrative):
                raise ValueError("Conflicting story replay: " + slug)
            existing_leads = visuals / (saved["case_id"] + ".json")
            if leads is not None and (not existing_leads.exists() or load(existing_leads) != leads):
                raise ValueError("Conflicting visual replay: " + slug)
            if copy is not None and published.get(saved["case_id"]) != copy:
                raise ValueError("Conflicting editorial replay: " + slug)
            if (comparable(saved) != comparable(data) or
                    markdown(mp.read_text(encoding="utf8"), saved["case_id"], cid) !=
                    markdown(prose, saved["case_id"], cid)):
                raise ValueError("Conflicting monograph replay: " + slug)
            continue
        if lp.exists() or mp.exists():
            raise ValueError("Occupied slug: " + slug)
        if data.get("verdict") not in {"CERTIFIED_CITOGENESIS", "CIRCULAR_TEXTUAL_ECHO"}:
            raise ValueError("New monographs require a documented circular finding")
        if not allow_historical and data["timeline"].get("t3_remediation"):
            raise ValueError("Only live-at-audit cases are eligible")
        case_num += 1
        case_id = f"CASE-{case_num:04d}"
        assigned.append(case_id)
        data.update(case_id=case_id, sha256_fingerprint=UNSIGNED)
        if copy is not None:
            target = editorial / (case_id.lower() + ".json")
            if target.exists() or case_id in published:
                raise ValueError("Occupied editorial slot: " + case_id)
            save(target, {case_id: copy})
        if leads is not None:
            target = visuals / (case_id + ".json")
            if target.exists():
                raise ValueError("Occupied visual slot: " + case_id)
            save(target, leads)
        if narrative is not None:
            target = stories / (case_id + ".json")
            if target.exists():
                raise ValueError("Occupied story slot: " + case_id)
            save(target, narrative)
        save(lp, data)
        mp.write_bytes(markdown(prose, case_id, cid).encode())
    if files:
        raise ValueError("Unlinked case files")
    for name in dirty:
        save(packs / (name + ".json"), shards[name])
    return assigned


def publish(root, staged):
    """Only replace changed files. Roll back even if the filesystem fails mid-copy."""
    originals = {}
    try:
        for directory in PARTS:
            for src in (staged / directory).iterdir():
                if not src.is_file():
                    continue
                dst = root / directory / src.name
                dst.parent.mkdir(parents=True, exist_ok=True)
                before = dst.read_bytes() if dst.exists() else None
                if before == src.read_bytes():
                    continue
                originals[dst] = before
                src.replace(dst)
    except BaseException:
        for dst, before in originals.items():
            if before is None:
                dst.unlink(missing_ok=True)
            else:
                dst.write_bytes(before)
        raise


def ingest_citopack(zip_path, repo_dir, allow_historical=False):
    root = Path(repo_dir).resolve()
    scratch = root / "scratch"
    scratch.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=scratch) as tmp:
        staged = Path(tmp)
        for directory in PARTS:
            if directory in ("src/editorial", "src/visuals", "src/stories") and not (root / directory).exists():
                (staged / directory).mkdir(parents=True)
            else:
                shutil.copytree(root / directory, staged / directory)
        try:
            assigned = stage(staged, *unpack(zip_path), allow_historical)
        except (ValueError, TypeError, AttributeError, KeyError, zipfile.BadZipFile) as exc:
            raise ValueError(f"Invalid bundle: {exc}") from exc
        check = subprocess.run(["node", CODE / "stage-bundle.mjs", staged], input=json.dumps(assigned), text=True, stderr=subprocess.PIPE, encoding="utf8")
        if check.returncode == 2:
            raise ValueError("Bundle failed validation: " + " ".join(check.stderr.split())[:800])
        if check.returncode:
            print(check.stderr, file=sys.stderr)
        check.check_returncode()
        check = subprocess.run([sys.executable, CODE / "validate_submission.py", "--stage", staged])
        if check.returncode:
            raise ValueError("Bundle failed path or frontmatter validation")
        publish(root, staged)
        return sum(key.startswith("CITO-") for key in assigned)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("zip_path")
    parser.add_argument("--repo-dir", default=".")
    parser.add_argument("--allow-historical", action="store_true")
    args = parser.parse_args()
    print("New entries:", ingest_citopack(args.zip_path, args.repo_dir, args.allow_historical))
