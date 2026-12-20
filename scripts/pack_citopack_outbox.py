#!/usr/bin/env python3
"""
Ingests a `.citopack.zip` bundle into `public/packs/pack-XXXXX.json` (auto-rolling
100-item shards `pack-10000.json`, `pack-10100.json`, ...) and optional Tier-1
monographs (`cases/<slug>.md` + `ledgers/<slug>.json`), deduplicating already-ingested
claims, syncing `citoId` / `caseId` frontmatter, and running Node + Python gates.
"""

import argparse
import glob
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from datetime import datetime, timezone


def scan_existing_packs(packs_dir: str):
    max_num = 9999
    seen_keys = {}
    for fp in sorted(glob.glob(os.path.join(packs_dir, "pack-*.json"))):
        data = json.load(open(fp, "r", encoding="utf-8"))
        for e in data.get("entries", []):
            cid = e.get("cito_id", "")
            if cid.startswith("CITO-") and cid[5:].isdigit():
                max_num = max(max_num, int(cid[5:]))
            dedup_key = (
                e.get("wikipedia_article", ""),
                int(e.get("t0_revid", 0)),
                int(e.get("t2_revid", 0)),
                e.get("verdict", ""),
            )
            seen_keys[dedup_key] = cid
    return max_num + 1, seen_keys


def scan_existing_cases(ledgers_dir: str):
    max_case = 0
    slug_to_case_id = {}
    for fp in sorted(glob.glob(os.path.join(ledgers_dir, "*.json"))):
        data = json.load(open(fp, "r", encoding="utf-8"))
        cid = data.get("case_id", "")
        slug = data.get("slug", "")
        if cid.startswith("CASE-") and cid[5:].isdigit():
            max_case = max(max_case, int(cid[5:]))
        if slug and cid:
            slug_to_case_id[slug] = cid
    return max_case + 1, slug_to_case_id


def sanitize_frontmatter_line(line: str) -> str:
    m = re.match(r'^([A-Za-z0-9_]+):\s*"(.*)"\s*(\r?\n?)$', line)
    if not m:
        return line
    key, inner, nl = m.group(1), m.group(2), m.group(3) or "\n"
    try:
        json.loads(f'"{inner}"')
        return line
    except Exception:
        # Repair unescaped inner double quotes while preserving already-escaped \"
        placeholder = "\x00ESCAPED_QUOTE\x00"
        repaired = inner.replace('\\"', placeholder).replace('"', '\\"').replace(placeholder, '\\"')
        return f'{key}: "{repaired}"{nl}'


def sync_markdown_frontmatter(md_path: str, case_id: str | None, cito_id: str | None):
    lines = open(md_path, "r", encoding="utf-8").read().splitlines(keepends=True)
    out = []
    in_fm = False
    delim_count = 0
    for line in lines:
        if line.strip() == "---":
            delim_count += 1
            in_fm = delim_count == 1
        elif in_fm:
            if case_id and line.startswith("caseId:"):
                line = f'caseId: "{case_id}"\n'
            elif cito_id and line.startswith("citoId:"):
                line = f'citoId: "{cito_id}"\n'
            else:
                line = sanitize_frontmatter_line(line)
        out.append(line)
    open(md_path, "w", encoding="utf-8").write("".join(out))


def ingest_citopack(zip_path: str, repo_dir: str, allow_historical: bool = False) -> int:
    packs_dir = os.path.join(repo_dir, "public", "packs")
    ledgers_dir = os.path.join(repo_dir, "public", "ledgers")
    cases_dir = os.path.join(repo_dir, "src", "content", "cases")
    os.makedirs(packs_dir, exist_ok=True)
    os.makedirs(ledgers_dir, exist_ok=True)
    os.makedirs(cases_dir, exist_ok=True)

    added = 0
    slug_to_cito = {}

    with tempfile.TemporaryDirectory(prefix="citopack_") as tmp:
        with zipfile.ZipFile(zip_path, "r") as zf:
            zf.extractall(tmp)

        next_id, seen_keys = scan_existing_packs(packs_dir)
        next_case_num, slug_to_case_id = scan_existing_cases(ledgers_dir)
        used_case_ids = set(slug_to_case_id.values())

        entries_fp = os.path.join(tmp, "entries.json")
        if os.path.exists(entries_fp):
            incoming = json.load(open(entries_fp, "r", encoding="utf-8"))
            if isinstance(incoming, dict):
                incoming = incoming.get("entries", [])

            for item in incoming:
                dedup_key = (
                    item.get("wikipedia_article", ""),
                    int(item.get("t0_revid", 0)),
                    int(item.get("t2_revid", 0)),
                    item.get("verdict", ""),
                )
                if dedup_key in seen_keys:
                    existing_cid = seen_keys[dedup_key]
                    if item.get("monograph_slug"):
                        slug_to_cito[item["monograph_slug"]] = existing_cid
                    print(f"[pack_citopack_outbox] Skipping duplicate pack entry {dedup_key[0]} (already {existing_cid})")
                    continue

                num = next_id
                next_id += 1
                assigned_cid = f"CITO-{num:05d}"
                seen_keys[dedup_key] = assigned_cid
                if item.get("monograph_slug"):
                    slug_to_cito[item["monograph_slug"]] = assigned_cid

                block_start = (num // 100) * 100
                pack_id = f"pack-{block_start:05d}"
                pack_fp = os.path.join(packs_dir, f"{pack_id}.json")
                if os.path.exists(pack_fp):
                    pack = json.load(open(pack_fp, "r", encoding="utf-8"))
                else:
                    pack = {
                        "schema_version": "1.0.0",
                        "pack_id": pack_id,
                        "block_start": block_start,
                        "updated_at": "",
                        "entries": [],
                    }
                item["cito_id"] = assigned_cid
                item.setdefault("sha256_fingerprint", "0" * 64)
                pack["entries"].append(item)
                pack["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
                with open(pack_fp, "w", encoding="utf-8") as f:
                    json.dump(pack, f, indent=2)
                    f.write("\n")
                added += 1

        slug_assigned_case = {}
        for lfp in sorted(glob.glob(os.path.join(tmp, "ledgers", "*.json"))):
            ldata = json.load(open(lfp, "r", encoding="utf-8"))
            slug = ldata.get("slug") or os.path.basename(lfp).replace(".json", "")
            req_cid = ldata.get("case_id", "")
            is_existing_case = slug in slug_to_case_id
            if not is_existing_case and not allow_historical and ldata.get("timeline", {}).get("t3_remediation"):
                raise ValueError(
                    f"Refusing to ingest pre-fixed new monograph '{slug}': automated waves must target live Wikipedia loops (t3_remediation must be null)."
                )
            if is_existing_case:
                final_case_id = slug_to_case_id[slug]
            elif not re.match(r"^CASE-\d{4,5}$", req_cid) or req_cid in used_case_ids:
                final_case_id = f"CASE-{next_case_num:04d}"
                next_case_num += 1
            else:
                final_case_id = req_cid
                next_case_num = max(next_case_num, int(final_case_id[5:]) + 1)

            used_case_ids.add(final_case_id)
            slug_assigned_case[slug] = final_case_id
            ldata["case_id"] = final_case_id
            dest_lfp = os.path.join(ledgers_dir, f"{slug}.json")
            with open(dest_lfp, "w", encoding="utf-8") as f:
                json.dump(ldata, f, indent=2)
                f.write("\n")

        for cfp in sorted(glob.glob(os.path.join(tmp, "cases", "*.md"))):
            slug = os.path.basename(cfp).replace(".md", "")
            dest_cfp = os.path.join(cases_dir, f"{slug}.md")
            shutil.copy2(cfp, dest_cfp)
            sync_markdown_frontmatter(
                dest_cfp,
                slug_assigned_case.get(slug),
                slug_to_cito.get(slug),
            )

    npx_node = shutil.which("node") or "node"
    subprocess.run([npx_node, "scripts/validate-packs.mjs", "--write-catalog"], cwd=repo_dir, check=True)
    subprocess.run([npx_node, "scripts/validate-site.mjs"], cwd=repo_dir, check=True)
    subprocess.run([sys.executable, "scripts/validate_submission.py"], cwd=repo_dir, check=True)
    return added


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("zip_path", help="Path to *.citopack.zip bundle")
    ap.add_argument("--repo-dir", default=".", help="Repository root")
    ap.add_argument("--allow-historical", action="store_true", default=False, help="Allow net-new historical monographs with t3_remediation set")
    args = ap.parse_args()
    n = ingest_citopack(args.zip_path, os.path.abspath(args.repo_dir), allow_historical=args.allow_historical)
    print(f"[pack_citopack_outbox] Ingested {n} new pack entries and rebuilt catalog.min.json.")


if __name__ == "__main__":
    main()
