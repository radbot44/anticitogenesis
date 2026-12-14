#!/usr/bin/env python3
"""
Ingests an unpacked or zipped `.citopack.zip` bundle into `public/packs/pack-XXXXX.json`
(auto-rolling 100-item shards `pack-10000.json`, `pack-10100.json`, ...) and optional
Tier-1 monographs (`cases/<slug>.md` + `ledgers/<slug>.json`), then invokes Node
`scripts/validate-packs.mjs --write-catalog` and `scripts/validate-site.mjs`.
"""

import argparse
import glob
import json
import os
import shutil
import subprocess
import tempfile
import zipfile
from datetime import datetime, timezone


def next_cito_number(packs_dir: str) -> int:
    max_num = 9999
    for fp in glob.glob(os.path.join(packs_dir, "pack-*.json")):
        data = json.load(open(fp, "r", encoding="utf-8"))
        for e in data.get("entries", []):
            cid = e.get("cito_id", "")
            if cid.startswith("CITO-") and cid[5:].isdigit():
                max_num = max(max_num, int(cid[5:]))
    return max_num + 1


def ingest_citopack(zip_path: str, repo_dir: str) -> int:
    packs_dir = os.path.join(repo_dir, "public", "packs")
    ledgers_dir = os.path.join(repo_dir, "public", "ledgers")
    cases_dir = os.path.join(repo_dir, "src", "content", "cases")
    os.makedirs(packs_dir, exist_ok=True)
    os.makedirs(ledgers_dir, exist_ok=True)
    os.makedirs(cases_dir, exist_ok=True)

    added = 0
    with tempfile.TemporaryDirectory(prefix="citopack_") as tmp:
        with zipfile.ZipFile(zip_path, "r") as zf:
            zf.extractall(tmp)

        entries_fp = os.path.join(tmp, "entries.json")
        if os.path.exists(entries_fp):
            incoming = json.load(open(entries_fp, "r", encoding="utf-8"))
            if isinstance(incoming, dict):
                incoming = incoming.get("entries", [])
            next_id = next_cito_number(packs_dir)
            for item in incoming:
                num = next_id
                next_id += 1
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
                item["cito_id"] = f"CITO-{num:05d}"
                item.setdefault("sha256_fingerprint", "0" * 64)
                pack["entries"].append(item)
                pack["updated_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
                with open(pack_fp, "w", encoding="utf-8") as f:
                    json.dump(pack, f, indent=2)
                    f.write("\n")
                added += 1

        for lfp in glob.glob(os.path.join(tmp, "ledgers", "*.json")):
            shutil.copy2(lfp, os.path.join(ledgers_dir, os.path.basename(lfp)))
        for cfp in glob.glob(os.path.join(tmp, "cases", "*.md")):
            shutil.copy2(cfp, os.path.join(cases_dir, os.path.basename(cfp)))

    npx_node = shutil.which("node") or "node"
    subprocess.run([npx_node, "scripts/validate-packs.mjs", "--write-catalog"], cwd=repo_dir, check=True)
    subprocess.run([npx_node, "scripts/validate-site.mjs"], cwd=repo_dir, check=True)
    return added


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("zip_path", help="Path to *.citopack.zip bundle")
    ap.add_argument("--repo-dir", default=".", help="Repository root")
    args = ap.parse_args()
    n = ingest_citopack(args.zip_path, os.path.abspath(args.repo_dir))
    print(f"[pack_citopack_outbox] Ingested {n} pack entries and rebuilt catalog.min.json.")


if __name__ == "__main__":
    main()
