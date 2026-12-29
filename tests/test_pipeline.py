import json
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
import zipfile

ROOT = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(ROOT / "scripts"), str(ROOT / "research-system")]
from anticitogenesis_harness import investigate, parse_cs1_pub_date
from wiki import canonical, build_ref_map, inspect_text, history
from sync_wikipedia_fixes import observe
from pack_citopack_outbox import ingest_citopack, PARTS
from poll_drive_outbox import deliver, git

URL = "https://example.org/article/real?x=3"
CLAIM = "Loons sing every summer"
LINK = "<ref name='bird'>[https://web.archive.org/web/20210101000000/http://www.example.org:80/article/real?utm_source=test&x=3 News]</ref>"
LIVE = CLAIM + "." + LINK
CASE = dict(sha256_fingerprint="abc", pageid=42, claim_text=CLAIM, core_anchor=CLAIM,
            timeline=dict(t2_launder_attachment=dict(revid=2), t1_external_source=dict(url=URL)),
            red_team_audit=dict(reviewed_at="2020-01-03T00:00:00Z"))


def rev(n, text):
    return dict(revid=n, parentid=n - 1, timestamp=f"2020-01-{n:02d}T00:00:00Z", text=text)


class Monitor(unittest.TestCase):
    def test_url_and_attachment(self):
        self.assertEqual(inspect_text(LIVE, CLAIM, URL)["state"], "LIVE")
        self.assertNotEqual(canonical(URL), canonical(URL.replace("x=3", "x=5")))
        self.assertEqual(inspect_text(CLAIM + ". Something else." + LINK, CLAIM, URL)["state"], "UNCERTAIN")
        self.assertEqual(inspect_text(CLAIM + ".<ref>https://example.org/other</ref>", CLAIM, URL)["state"], "ABSENT")

    def test_named_and_tagged(self):
        self.assertEqual(build_ref_map('<ref name="a"/>. <ref name="b">different</ref>'), {"b": "different"})
        for suffix, status in [("{{circular reference}}", "TAGGED"), (" Another thing.{{circular reference}}", "LIVE")]:
            text = CLAIM + ".<ref name=bird/>" + suffix + "\nOther fact." + LINK
            self.assertEqual(inspect_text(text, CLAIM, URL)["state"], status)
        self.assertEqual(inspect_text(CLAIM + '<ref name="bird"/>' + "\n" + LINK +
                                     '<ref name="bird">different</ref>', CLAIM, URL)["state"], "UNCERTAIN")

    def test_reviews_expire_when_revision_or_evidence_changes(self):
        checked = rev(4, LIVE)
        reviewed = dict(observe(None, CASE, checked, None, 5), state="TAGGED", review_note="Direct comparison.")
        self.assertEqual(observe(None, CASE, checked, reviewed, 5), reviewed)
        for case, head in [(dict(CASE, sha256_fingerprint="changed"), checked), (CASE, rev(5, LIVE))]:
            fresh = observe(None, case, head, reviewed, 5)
            self.assertEqual(fresh["state"], "LIVE")
            self.assertNotIn("review_note", fresh)
        open_echo = dict(CASE, timeline=dict(CASE["timeline"], t2_launder_attachment=None))
        self.assertEqual(observe(None, open_echo, checked, None, 5)["state"], "NO_RETURN")

    def test_inline_tag_variants_and_titles(self):
        for tag in ("Circular reporting?", "circular inline"):
            text = "They called him Mr. Blue." + LINK + "{{" + tag + "|date=May 2024}}"
            self.assertEqual(inspect_text(text, "called him Mr. Blue", URL)["state"], "TAGGED")

    def test_history_boundary_and_reappearance(self):
        head = rev(5, CLAIM)
        for audit, expected in [("2020-01-03T00:00:00Z", "FIXED"), ("2020-01-04T00:00:00Z", "PRE_FIXED")]:
            case = dict(CASE, red_team_audit=dict(reviewed_at=audit))
            with patch("sync_wikipedia_fixes.history", return_value=[head, rev(4, CLAIM), rev(3, CLAIM), rev(2, LIVE)]):
                result = observe(None, case, head, None, 10)
            self.assertEqual(result["state"], expected)
            self.assertEqual(result["removal"]["revid"], 3)
            again = observe(None, case, rev(6, LIVE), result, 10)
            self.assertEqual(again["state"], "LIVE")
            self.assertNotIn("removal", again)

    def test_missing_history_never_means_fixed(self):
        head = rev(5, CLAIM)
        for incomplete in [[head], [head, rev(3, LIVE)], [head, rev(4, "Unrelated." + LINK)]]:
            with patch("sync_wikipedia_fixes.history", return_value=incomplete):
                self.assertEqual(observe(None, CASE, head, None, 5)["state"], "UNCERTAIN")
        with patch("sync_wikipedia_fixes.history", side_effect=TimeoutError):
            with self.assertRaises(TimeoutError):
                observe(None, CASE, head, None, 5)

    def test_history_pagination(self):
        class Client:
            def query(self, params, use_cache):
                assert "user" not in params["rvprop"]
                n = 2 if "rvcontinue" in params else 1
                data = dict(query=dict(pages=[dict(revisions=[dict(**rev(n, LIVE), slots=dict(main=dict(content=LIVE)))])]))
                if n == 1:
                    data["continue"] = dict(rvcontinue="more")
                return data
        self.assertEqual([r["revid"] for r in history(Client(), 42, newer=True)], [1, 2])

    def test_collision_tail_and_nonpublication_dates(self):
        self.assertIsNone(parse_cs1_pub_date("{{cite web|url=https://x|access-date=2020}}"))
        self.assertIsNone(parse_cs1_pub_date("{{cite web|title={{Webarchive|date=2019}}}}"))
        self.assertEqual(parse_cs1_pub_date("{{cite web|date=2024-02}}")["pub_iso"], "2024-02")
        data = investigate([rev(1, CLAIM + ". " + CLAIM)], CLAIM, source_quote="Only a different clause")
        self.assertIn("TRAP_E_ANCHOR_COLLISION", data["flags"])
        self.assertIn("TRAP_F_PARTIAL_OR_DRIFTED_REF", data["flags"])

    def test_partial_dates_and_transitions(self):
        for date, expected in [("2019", "2019"), ("February 2020", "2020-02")]:
            pub = parse_cs1_pub_date("{{cite web|date=" + date + "}}")
            self.assertEqual(pub["pub_iso"], expected)
            self.assertGreater(pub["latest"], pub["earliest"])
        pub = parse_cs1_pub_date("{{cite web|date=2020-01-02}}")
        result = investigate([rev(1, CLAIM), rev(2, LIVE), rev(3, CLAIM), rev(4, LIVE)], CLAIM, URL, pub)
        self.assertEqual(result["last_before_publication_window"]["revid"], 1)
        self.assertEqual(result["first_observed_attachment"]["revid"], 2)
        self.assertEqual(len(result["transitions"]), 4)
        self.assertFalse(result["flags"])


class Outbox(unittest.TestCase):
    def setUp(self):
        (ROOT / "scratch").mkdir(exist_ok=True)
        tmp = tempfile.TemporaryDirectory(dir=ROOT / "scratch")
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)
        self.root = self.base / "source"
        for part in PARTS:
            (self.root / part).mkdir(parents=True)
        catalog = json.loads((ROOT / "public/packs/catalog.min.json").read_text(encoding="utf8"))
        self.item = next(e for e in catalog["entries"] if e.get("monograph_slug") == "kfar-hounah")
        self.item.pop("pack_id")
        self.bundle = self.base / "test.zip"

    def pack(self, item, extra=None):
        with zipfile.ZipFile(self.bundle, "w") as z:
            z.writestr("entries.json", json.dumps([item]))
            if item.get("monograph_slug"):
                for src, dst in [(PARTS[1], "ledgers/kfar-hounah.json"), (PARTS[2], "cases/kfar-hounah.md")]:
                    z.write(ROOT / src / Path(dst).name, dst)
            if extra:
                z.writestr(extra, "bad")

    def test_isolation_replay_and_collision(self):
        self.pack(self.item)
        self.assertEqual(ingest_citopack(self.bundle, self.root), 1)
        saved = {p: p.read_bytes() for p in self.root.rglob("*") if p.is_file()}
        self.assertEqual(ingest_citopack(self.bundle, self.root), 0)
        for corrupt in [dict(self.item, summary="conflicting"), dict(self.item, claim_text="Occupied slug"),
                        dict(self.item, monograph_slug=None, t2_revid=0)]:
            self.pack(corrupt)
            with self.assertRaises(ValueError):
                ingest_citopack(self.bundle, self.root)
        self.pack(self.item, "../escape")
        with self.assertRaises(ValueError):
            ingest_citopack(self.bundle, self.root)
        self.assertEqual(saved, {p: p.read_bytes() for p in self.root.rglob("*") if p.is_file()})

    def test_local_remote_and_retry(self):
        # No Drive, external repository, or network access.
        self.pack(self.item)
        ingest_citopack(self.bundle, self.root)
        remote = self.base / "remote"
        git(self.root, "init", "-b", "main")
        git(self.root, "add", ".")
        git(self.root, "-c", "user.name=test", "-c", "user.email=test@example.org", "commit", "-m", "fixture")
        git(self.root, "init", "--bare", str(remote))
        git(self.root, "remote", "add", "origin", str(remote))
        git(self.root, "push", "origin", "main")
        self.pack(dict(self.item, monograph_slug=None, claim_text="Distinct claim about the same publisher."))
        deliver(self.root, self.bundle)
        first = git(remote, "rev-parse", "main")
        self.assertNotEqual(first, git(self.root, "rev-parse", "HEAD"))
        deliver(self.root, self.bundle)
        self.assertEqual(first, git(remote, "rev-parse", "main"))
        self.assertEqual(json.loads(git(remote, "show", "main:public/packs/catalog.min.json"))["total_entries"], 2)
