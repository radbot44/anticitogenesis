#!/usr/bin/env python3
"""
Polls the Anticitogenesis Google Drive `outbox` folder for `*.citopack.zip` bundles,
ingests and validates them via `pack_citopack_outbox.py`, commits & pushes to `main`,
and moves processed bundles to `ANTICITOGENESIS_PROCESSED_FOLDER_ID` (or `FAILED`).
Exits cleanly with code 0 when `GOOGLE_SERVICE_ACCOUNT_JSON` is not yet configured.
"""

import argparse
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from pack_citopack_outbox import ingest_citopack, PARTS

DEFAULT_OUTBOX_ID = "1StiPozAgHvYKwevKVWxan9ClYeuL-8ID"
DEFAULT_PROCESSED_ID = "1Qw451P9wIwdawU1pIdxZRPcmTEjYaChd"
DEFAULT_FAILED_ID = "1W5Xtv-2O-7vspD2Li6SNDQnY4Yydgbqw"


def move_drive_file(drive, file_id: str, prev_parents: list[str], target_folder_id: str):
    if not target_folder_id:
        return
    remove_str = ",".join(p for p in prev_parents if p and p != target_folder_id)
    kwargs = {
        "fileId": file_id,
        "addParents": target_folder_id,
        "fields": "id, parents",
        "supportsAllDrives": True,
    }
    if remove_str:
        kwargs["removeParents"] = remove_str
    drive.files().update(**kwargs).execute()


def git(root, *args):
    return subprocess.run(["git", *args], cwd=root, text=True, check=True,
                          stdout=subprocess.PIPE).stdout.strip()


def remote_main(root):
    git(root, "fetch", "--no-tags", "origin", "refs/heads/main")
    return git(root, "rev-parse", "FETCH_HEAD")


def deliver(root, bundle):
    # One disposable Git transaction per bundle. Never reset the caller's tree,
    # never rebase generated IDs, never acknowledge a failed or raced push.
    base = remote_main(root)
    with tempfile.TemporaryDirectory(dir=root / "scratch") as tmp:
        tree = Path(tmp) / "job"
        git(root, "worktree", "add", "--detach", str(tree), base)
        try:
            subprocess.run(["node", Path(__file__).resolve().with_name("validate-site.mjs"), tree], check=True)
            count = ingest_citopack(bundle, tree)
            git(tree, "add", "--", *(p for p in PARTS if (tree / p).exists()))
            if git(tree, "diff", "--cached", "--name-only"):
                git(tree, "-c", "user.name=anticitogenesis-bot", "-c",
                    "user.email=actions@users.noreply.github.com", "commit",
                    "-m", f"chore(outbox): ingest {count} new audited entries")
                git(tree, "push", "origin", "HEAD:refs/heads/main")
            remote = remote_main(root)
            for folder in PARTS:
                if git(tree, "ls-tree", "HEAD", "--", folder) != git(root, "ls-tree", remote, "--", folder):
                    raise RuntimeError("Remote contents changed; leaving bundle queued for an idempotent retry")
        finally:
            git(root, "worktree", "remove", "--force", str(tree))


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--max-jobs", type=int, default=25)
    ap.add_argument("--repo-dir", default=".")
    args = ap.parse_args()

    sa_json = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
    outbox_id = os.environ.get("ANTICITOGENESIS_OUTBOX_FOLDER_ID", "").strip() or DEFAULT_OUTBOX_ID
    processed_id = os.environ.get("ANTICITOGENESIS_PROCESSED_FOLDER_ID", "").strip() or DEFAULT_PROCESSED_ID
    failed_id = os.environ.get("ANTICITOGENESIS_FAILED_FOLDER_ID", "").strip() or DEFAULT_FAILED_ID

    if not sa_json:
        print("[poll_drive_outbox] GOOGLE_SERVICE_ACCOUNT_JSON not set; skipping poll cleanly.")
        return 0

    from google.oauth2 import service_account
    from googleapiclient.discovery import build
    from googleapiclient.http import MediaIoBaseDownload

    creds_info = json.loads(sa_json)
    creds = service_account.Credentials.from_service_account_info(
        creds_info, scopes=["https://www.googleapis.com/auth/drive"]
    )
    drive = build("drive", "v3", credentials=creds, cache_discovery=False)

    q = f"'{outbox_id}' in parents and trashed = false and name contains '.citopack.zip'"
    res = (
        drive.files()
        .list(
            q=q,
            pageSize=args.max_jobs,
            orderBy="createdTime",
            fields="files(id, name, parents)",
            includeItemsFromAllDrives=True,
            supportsAllDrives=True,
        )
        .execute()
    )
    files = res.get("files", [])
    root = Path(args.repo_dir).resolve()
    (root / "scratch").mkdir(exist_ok=True)
    failed = 0
    for meta in files:
        with tempfile.TemporaryDirectory(dir=root / "scratch") as tmp:
            bundle = Path(tmp) / "input.zip"
            req = drive.files().get_media(fileId=meta["id"], supportsAllDrives=True)
            with bundle.open("wb") as fh:
                dl = MediaIoBaseDownload(fh, req)
                done = False
                while not done:
                    _, done = dl.next_chunk()
            try:
                deliver(root, bundle)
            except ValueError as exc:
                print(f"::error::Invalid bundle {meta['name']}: {exc}", file=sys.stderr)
                failed += 1
                move_drive_file(drive, meta["id"], [outbox_id], failed_id)
                continue
            move_drive_file(drive, meta["id"], [outbox_id], processed_id)
            print(f"Verified on origin/main: {meta['name']}")
    print(f"Checked {len(files)} bundles, rejected {failed}.")
    return int(bool(failed))


if __name__ == "__main__":
    sys.exit(main())
