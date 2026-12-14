#!/usr/bin/env python3
"""
CI Python validation & workspace-sanitization check across all JSON ledgers, packs, and Markdown monographs.
"""

import glob
import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
FORBIDDEN_PATTERNS = [
    re.compile(r"/working_dir/"),
    re.compile(r"C:\\Users\\", re.I),
    re.compile(r'"t0_user"\s*:'),
    re.compile(r'"t2_user"\s*:'),
]


def main() -> int:
    errors = []
    json_files = (
        glob.glob(os.path.join(ROOT, "public", "ledgers", "*.json"))
        + glob.glob(os.path.join(ROOT, "public", "packs", "*.json"))
        + glob.glob(os.path.join(ROOT, "schemas", "*.json"))
    )
    if not json_files:
        errors.append("No JSON ledgers, packs, or schemas found.")

    for fp in sorted(json_files):
        rel = os.path.relpath(fp, ROOT)
        raw = open(fp, "r", encoding="utf-8").read()
        try:
            json.loads(raw)
        except Exception as e:
            errors.append(f"{rel}: invalid JSON ({e})")
        for pat in FORBIDDEN_PATTERNS:
            if pat.search(raw):
                errors.append(f"{rel}: matched forbidden PII or sandbox path pattern '{pat.pattern}'")

    for fp in sorted(glob.glob(os.path.join(ROOT, "src", "content", "cases", "*.md"))):
        rel = os.path.relpath(fp, ROOT)
        raw = open(fp, "r", encoding="utf-8").read()
        for pat in FORBIDDEN_PATTERNS:
            if pat.search(raw):
                errors.append(f"{rel}: matched forbidden PII or sandbox path pattern '{pat.pattern}'")

    if errors:
        print("validate_submission.py FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        return 1

    print(f"[validate_submission.py] OK — verified {len(json_files)} JSON artifacts and zero PII/path leaks.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
