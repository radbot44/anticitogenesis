#!/usr/bin/env python3
"""
CI Python validation, YAML frontmatter check, & workspace-sanitization check
across all JSON ledgers, packs, and Markdown monographs.
"""

import glob
import json
import os
import re
import sys
import subprocess

try:
    import yaml
except ImportError:
    yaml = None

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
FORBIDDEN_PATTERNS = [
    re.compile(r"/working_dir/"),
    re.compile(r"C:\\Users\\", re.I),
    re.compile(r'"t0_user"\s*:'),
    re.compile(r'"t2_user"\s*:'),
]


def check_frontmatter(raw: str, rel: str, errors: list[str]):
    m = re.match(r"^---\r?\n([\s\S]*?)\r?\n---", raw)
    if not m:
        errors.append(f"{rel}: missing YAML frontmatter delimiter block")
        return
    fm = m.group(1)
    if yaml is not None:
        try:
            parsed = yaml.safe_load(fm)
            if not isinstance(parsed, dict):
                errors.append(f"{rel}: frontmatter did not parse to a YAML mapping")
        except Exception as exc:
            errors.append(f"{rel}: invalid YAML frontmatter ({exc})")
    for idx, line in enumerate(fm.splitlines(), 2):
        s = line.strip()
        if not s or s.startswith("#"):
            continue
        km = re.match(r"^([A-Za-z0-9_]+):\s*(.*)$", line)
        if not km:
            errors.append(f"{rel}:{idx}: malformed frontmatter line")
            continue
        val = km.group(2).strip()
        if val.startswith('"'):
            try:
                json.loads(val)
            except Exception as exc:
                errors.append(f"{rel}:{idx}: unescaped quote in double-quoted YAML scalar ({exc})")


def main() -> int:
    staging = len(sys.argv) == 3 and sys.argv[1] == "--stage"
    root = sys.argv[2] if staging else ROOT
    errors = []
    json_files = (
        glob.glob(os.path.join(root, "public", "ledgers", "*.json"))
        + glob.glob(os.path.join(root, "public", "packs", "*.json"))
        + glob.glob(os.path.join(root, "src", "editorial", "*.json"))
        + glob.glob(os.path.join(root, "src", "visuals", "*.json"))
        + glob.glob(os.path.join(root, "src", "stories", "*.json"))
        + glob.glob(os.path.join(root, "public", "artwork", "*", "record.json"))
        + glob.glob(os.path.join(root, "schemas", "*.json"))
        + glob.glob(os.path.join(root, "public", "observations.json"))
    )
    if not json_files:
        errors.append("No JSON ledgers, packs, or schemas found.")

    for fp in sorted(json_files):
        rel = os.path.relpath(fp, root)
        raw = open(fp, "r", encoding="utf-8").read()
        try:
            json.loads(raw)
        except Exception as e:
            errors.append(f"{rel}: invalid JSON ({e})")
        for pat in FORBIDDEN_PATTERNS:
            if pat.search(raw):
                errors.append(f"{rel}: matched forbidden PII or sandbox path pattern '{pat.pattern}'")

    md_files = sorted(glob.glob(os.path.join(root, "src", "content", "cases", "*.md")))
    for fp in md_files:
        rel = os.path.relpath(fp, root)
        raw = open(fp, "r", encoding="utf-8").read()
        check_frontmatter(raw, rel, errors)
        for pat in FORBIDDEN_PATTERNS:
            if pat.search(raw):
                errors.append(f"{rel}: matched forbidden PII or sandbox path pattern '{pat.pattern}'")

    if not staging:
        # Use exactly the same Draft 2020-12 implementation as the production build.
        subprocess.run(["node", "scripts/validate-site.mjs"], cwd=ROOT, check=True)
    if errors:
        print("validate_submission.py FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(
        f"[validate_submission.py] OK — verified {len(json_files)} JSON artifacts, "
        f"{len(md_files)} Markdown frontmatter blocks, and zero PII/path leaks."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
