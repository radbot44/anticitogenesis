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

from pack_citopack_outbox import ingest_citopack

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
    repo_dir = os.path.abspath(args.repo_dir)
    # Sync any newly cleaned-up Wikipedia articles (zero PII) even when outbox is empty
    subprocess.run([sys.executable, "scripts/sync_wikipedia_fixes.py"], cwd=repo_dir, check=False)

    if not files:
        diff_fix = subprocess.run(["git", "status", "--porcelain", "public/ledgers"], cwd=repo_dir, capture_output=True, text=True)
        if diff_fix.stdout.strip():
            subprocess.run([sys.executable, "scripts/validate_submission.py"], cwd=repo_dir, check=True)
            subprocess.run(["node", "scripts/validate-site.mjs"], cwd=repo_dir, check=True)
            subprocess.run(["git", "config", "user.name", "anticitogenesis-bot"], cwd=repo_dir, check=True)
            subprocess.run(["git", "config", "user.email", "actions@users.noreply.github.com"], cwd=repo_dir, check=True)
            subprocess.run(["git", "add", "public/ledgers"], cwd=repo_dir, check=True)
            subprocess.run(["git", "commit", "-m", "chore(fixes): mark newly cleaned-up Wikipedia articles as FIXED_ON_WIKIPEDIA"], cwd=repo_dir, check=True)
            subprocess.run(["git", "pull", "--rebase", "origin", "main"], cwd=repo_dir, check=True)
            subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=repo_dir, check=True)
        else:
            print("[poll_drive_outbox] No queued *.citopack.zip bundles in Drive outbox.")
        return 0

    ingested = []

    for fmeta in files:
        fid, fname = fmeta["id"], fmeta["name"]
        parents = fmeta.get("parents", [])
        with tempfile.TemporaryDirectory(prefix="drive_cito_") as tmp:
            local_zip = os.path.join(tmp, fname)
            req = drive.files().get_media(fileId=fid, supportsAllDrives=True)
            with open(local_zip, "wb") as fh:
                dl = MediaIoBaseDownload(fh, req)
                done = False
                while not done:
                    _, done = dl.next_chunk()
            try:
                ingest_citopack(local_zip, repo_dir)
                ingested.append((fid, fname, parents))
            except Exception as exc:
                print(f"[poll_drive_outbox] Quarantining {fname} after validation failure: {exc}", file=sys.stderr)
                subprocess.run(["git", "checkout", "--", "."], cwd=repo_dir, check=False)
                subprocess.run(["git", "clean", "-fd", "public/ledgers", "src/content/cases"], cwd=repo_dir, check=False)
                move_drive_file(drive, fid, parents, failed_id)

    if ingested:
        subprocess.run(["git", "config", "user.name", "anticitogenesis-bot"], cwd=repo_dir, check=True)
        subprocess.run(["git", "config", "user.email", "actions@users.noreply.github.com"], cwd=repo_dir, check=True)
        subprocess.run(["git", "add", "public/packs", "public/ledgers", "src/content/cases"], cwd=repo_dir, check=True)
        diff = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=repo_dir)
        if diff.returncode != 0:
            names = [n for _, n, _ in ingested]
            msg = f"chore(outbox): ingest {len(names)} citopack bundle(s) ({', '.join(names[:3])})"
            subprocess.run(["git", "commit", "-m", msg], cwd=repo_dir, check=True)
            subprocess.run(["git", "pull", "--rebase", "origin", "main"], cwd=repo_dir, check=True)
            subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=repo_dir, check=True)
        for fid, fname, parents in ingested:
            move_drive_file(drive, fid, parents, processed_id)
            print(f"[poll_drive_outbox] Moved {fname} -> processed ({processed_id})")

    return 0


if __name__ == "__main__":
    sys.exit(main())
