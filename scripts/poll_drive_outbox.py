#!/usr/bin/env python3
"""
Polls the Anticitogenesis Google Drive `outbox` folder for `*.citopack.zip` bundles,
ingests and validates them via `pack_citopack_outbox.py`, commits & pushes to `main`,
and moves processed bundles to `ANTICITOGENESIS_PROCESSED_FOLDER_ID` (or `FAILED`).
Exits cleanly with code 0 when Drive credentials are not yet configured in GitHub Secrets.
"""

import argparse
import io
import json
import os
import subprocess
import sys
import tempfile

from pack_citopack_outbox import ingest_citopack


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--max-jobs", type=int, default=25)
    ap.add_argument("--repo-dir", default=".")
    args = ap.parse_args()

    sa_json = os.environ.get("GOOGLE_SERVICE_ACCOUNT_JSON", "").strip()
    outbox_id = os.environ.get("ANTICITOGENESIS_OUTBOX_FOLDER_ID", "").strip()
    processed_id = os.environ.get("ANTICITOGENESIS_PROCESSED_FOLDER_ID", "").strip()
    failed_id = os.environ.get("ANTICITOGENESIS_FAILED_FOLDER_ID", "").strip()

    if not sa_json or not outbox_id:
        print("[poll_drive_outbox] GOOGLE_SERVICE_ACCOUNT_JSON or ANTICITOGENESIS_OUTBOX_FOLDER_ID not set; skipping poll cleanly.")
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
    res = drive.files().list(q=q, pageSize=args.max_jobs, fields="files(id, name, parents)").execute()
    files = res.get("files", [])
    if not files:
        print("[poll_drive_outbox] No queued *.citopack.zip bundles in Drive outbox.")
        return 0

    repo_dir = os.path.abspath(args.repo_dir)
    ingested_names = []

    for fmeta in files:
        fid, fname = fmeta["id"], fmeta["name"]
        with tempfile.TemporaryDirectory(prefix="drive_cito_") as tmp:
            local_zip = os.path.join(tmp, fname)
            req = drive.files().get_media(fileId=fid)
            with open(local_zip, "wb") as fh:
                dl = MediaIoBaseDownload(fh, req)
                done = False
                while not done:
                    _, done = dl.next_chunk()
            try:
                ingest_citopack(local_zip, repo_dir)
                ingested_names.append(fname)
                if processed_id:
                    prev_parents = ",".join(fmeta.get("parents", []))
                    drive.files().update(
                        fileId=fid, addParents=processed_id, removeParents=prev_parents, fields="id, parents"
                    ).execute()
            except Exception as exc:
                print(f"[poll_drive_outbox] Failed {fname}: {exc}", file=sys.stderr)
                subprocess.run(["git", "checkout", "--", "."], cwd=repo_dir, check=False)
                if failed_id:
                    prev_parents = ",".join(fmeta.get("parents", []))
                    drive.files().update(
                        fileId=fid, addParents=failed_id, removeParents=prev_parents, fields="id, parents"
                    ).execute()

    if ingested_names:
        subprocess.run(["git", "config", "user.name", "anticitogenesis-bot"], cwd=repo_dir, check=True)
        subprocess.run(["git", "config", "user.email", "actions@users.noreply.github.com"], cwd=repo_dir, check=True)
        subprocess.run(["git", "add", "public/packs", "public/ledgers", "src/content/cases"], cwd=repo_dir, check=True)
        diff = subprocess.run(["git", "diff", "--cached", "--quiet"], cwd=repo_dir)
        if diff.returncode != 0:
            msg = f"chore(outbox): ingest {len(ingested_names)} citopack bundle(s) ({', '.join(ingested_names[:3])})"
            subprocess.run(["git", "commit", "-m", msg], cwd=repo_dir, check=True)
            subprocess.run(["git", "push", "origin", "HEAD:main"], cwd=repo_dir, check=True)

    return 0


if __name__ == "__main__":
    sys.exit(main())
