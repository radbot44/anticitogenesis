'''Cross-check the published site offline, including web feeds and downloadable files.'''
from concurrent.futures import ThreadPoolExecutor
from email.utils import parsedate_to_datetime
from hashlib import sha256
from html import unescape
import json
import re
from struct import unpack
from zlib import crc32
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET


def read_pages(dist):
    paths = list(dist.rglob("*.html"))
    with ThreadPoolExecutor(max_workers=8) as pool:
        return {"/" + path.relative_to(dist).as_posix().removesuffix("index.html"): text
                for path, text in zip(paths, pool.map(lambda p: p.read_text(encoding="utf8"), paths))}


def check_links(dist, pages, origin):
    files = {"/" + p.relative_to(dist).as_posix() for p in dist.rglob("*") if p.is_file()}
    anchors, links, errors = {}, set(), set()
    for page, html in pages.items():
        ids = [unescape(value) for value in re.findall(r'\sid="([^"]+)"', html)]
        anchors[page] = set(ids)
        if len(ids) != len(anchors[page]):
            errors.add(f"{page} has duplicate fragment IDs")
        for attr, value in re.findall(r'\s(href|src|data-copy-value)="([^"]*)"', html):
            href = unescape(value)
            if attr == "data-copy-value" and not href.startswith(origin):
                continue  # Copy citation stores a bibliographic sentence.
            if not href:
                errors.add(f"{page} has an empty {attr}")
            url = urlsplit(urljoin(origin + page, href))
            if url.netloc == urlsplit(origin).netloc and url.scheme in ("http", "https"):
                links.add((page, unquote(url.path), unquote(url.fragment)))
    for page, path, fragment in links:
        target = path.removesuffix("index.html")
        if target not in pages and path not in files:
            errors.add(f"{page} links to missing {path}")
        elif fragment and target in pages and fragment not in anchors[target]:
            errors.add(f"{page} links to missing {path}#{fragment}")
    if errors:
        raise ValueError("Invalid internal links\n" + "\n".join(sorted(errors)[:12]))
    return len(links)


def check_discovery(dist, pages, origin, cases, catalog, aliases):
    xml = ET.parse(dist / "sitemap.xml")
    locations = [e.text for e in xml.findall("{*}url/{*}loc")]
    redirects = {"/cases/" + row["slug"] + "/" for row in cases if row["case_id"] in aliases}
    public = {origin + path for path in pages if path != "/404.html" and path not in redirects}
    if len(locations) != len(public) or set(locations) != public:
        raise ValueError(f"Sitemap differs from public pages: {set(locations) ^ public}")
    for url in public:
        if f'rel="canonical" href="{url}"' not in pages[urlsplit(url).path]:
            raise ValueError(f"Missing or incorrect canonical URL for {url}")

    paths = {row["case_id"]: origin + "/cases/" + row["slug"] + "/" for row in cases}
    paths.update({alias: paths[parent] for alias,parent in aliases.items()})
    paths.update({e["cito_id"]: origin + "/packs/?q=" + e["cito_id"] for e in catalog["entries"]
                  if not e.get("monograph_slug") and e.get("review_history")})
    changes = {}
    for event in re.findall(r'<article\b[^>]* data-id="([^"]+)"', pages["/changes/"]):
        key = "anticitogenesis:" + event
        identity = re.match(r"((?:CASE|CITO)-\d+)-", event)
        if key in changes or not identity or identity[1] not in paths:
            raise ValueError(f"Invalid change event {event}")
        changes[key] = paths[identity[1]]
    if set(changes.values()) != set(paths.values()):
        raise ValueError("Missing investigation in the changes feed")
    index = json.loads((dist / "cases-index.json").read_bytes())["cases"]
    titles = {item["url"]: item["title"] for item in index}
    if set(titles) != {url for key,url in paths.items() if key.startswith("CASE-")} or len(titles) != len(index):
        raise ValueError("Case index disagrees with the published investigations")
    for feed, expected in [("/rss.xml", {url: url for url in titles}), ("/changes/rss.xml", changes)]:
        root = ET.parse(dist / feed.lstrip("/"))
        current = root.find("channel/{http://www.w3.org/2005/Atom}link")
        if current is None or current.get("href") != origin + feed:
            raise ValueError(f"Wrong feed self-link in {feed}")
        seen = set()
        previous = None
        for item in root.findall("channel/item"):
            guid, link = item.findtext("guid"), item.findtext("link") or ""
            url, _, fragment = link.partition("#")
            if not guid or guid in seen or guid not in expected or expected[guid] != url:
                raise ValueError(f"{feed} has unexpected item {guid} at {link}")
            seen.add(guid)
            if fragment and f'id="{fragment}"' not in pages[urlsplit(url).path]:
                raise ValueError(f"{feed} references missing fragment {link}")
            timestamp = parsedate_to_datetime(item.findtext("pubDate") or "")
            if (previous and timestamp > previous) or not item.findtext("title") or not item.findtext("description"):
                raise ValueError(f"{feed} has incomplete or out-of-order item {guid}")
            previous = timestamp
            if feed == "/rss.xml":
                media = item.find("{http://search.yahoo.com/mrss/}content")
                if media is None or media.get("url") != url + "preview.png" or item.findtext("title") != titles[url]:
                    raise ValueError(f"Feed preview or headline mismatch for {guid}")
        if seen != set(expected):
            raise ValueError(f"{feed} is missing items: {set(expected) - seen}")


def check_preview(image, path):
    if (len(image) < 32 or not image.startswith(b"\x89PNG\r\n\x1a\n")
            or image[12:16] != b"IHDR" or unpack(">II", image[16:24]) != (1200, 630)):
        raise ValueError(f"{path} lacks a 1200 x 630 PNG preview")
    offset, pixels = 8, False
    while offset + 12 <= len(image):
        length, kind = unpack(">I4s", image[offset:offset + 8])
        end = offset + 8 + length
        if end + 4 > len(image) or crc32(image[offset+4:end]) != unpack(">I", image[end:end+4])[0]:
            raise ValueError(f"{path} has a corrupt PNG chunk")
        pixels |= kind == b"IDAT" and length > 0
        offset = end + 4
        if kind == b"IEND" and pixels and offset == len(image):
            return sha256(image).digest()
    raise ValueError(f"{path} has an incomplete PNG preview")


def check_downloads(dist, pages, origin, catalog, cases, aliases):
    data = dist / "data"
    digest, name = (data / "SHA256SUMS.txt").read_text(encoding="utf8").split()
    version = "v1-" + digest[:16]
    edition = json.loads((dist / "edition.json").read_bytes())
    if (not re.fullmatch("[a-f0-9]{64}", digest) or name != f"anticitogenesis-{version}.json"
            or version != edition["dataset"] or digest not in pages["/data/"] or name not in pages["/data/"]):
        raise ValueError("Invalid dataset identity or displayed checksum")
    raw = (data / name).read_bytes()
    if sha256(raw).hexdigest() != digest:
        raise ValueError(f"Checksum failed for {name}")
    payload = json.loads(raw)
    if (payload["mergedInto"] != aliases or payload["schemaVersion"] != 1 or payload["catalog"] != catalog
            or payload["ledgers"] != sorted(cases, key=lambda case: case["case_id"])):
        raise ValueError(f"{name} does not reproduce the catalog and case ledgers")

    members = {case["case_id"]:case for case in cases}
    def verify(case):
        path = "/cases/" + case["slug"] + "/"
        url = origin + path
        directory = dist / path.lstrip("/")
        html = pages[path]
        meta = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
        article = json.loads(meta[1]) if meta else {}
        if (article.get("identifier") != case["case_id"] or article.get("url") != url
                or article.get("image") != url + "preview.png"
                or f'property="og:image" content="{url}preview.png"' not in html):
            raise ValueError(f"{path} has inconsistent sharing metadata")
        for file in ("summary.txt", "citation.bib", "citation.ris"):
            content = (directory / file).read_text(encoding="utf8")
            for alias,parent in aliases.items():
                if parent == case["case_id"] and (alias not in content or
                        file == "summary.txt" and members[alias]["sha256_fingerprint"] not in content):
                    raise ValueError(f"{path} omits {alias} in {file}")
            if (case["case_id"] not in content or url not in content or f'href="{path}{file}"' not in html
                    or file == "summary.txt" and case["sha256_fingerprint"] not in content
                    or file == "citation.bib" and not content.startswith("@misc{")
                    or file == "citation.ris" and not content.rstrip().endswith("ER  -")):
                raise ValueError(f"{path} has a missing or invalid {file} download")
        return check_preview((directory / "preview.png").read_bytes(), path)

    with ThreadPoolExecutor(max_workers=8) as pool:
        if len(set(pool.map(verify, [c for c in cases if c["case_id"] not in aliases]))) != len(cases)-len(aliases):
            raise ValueError("Duplicate investigation preview image")


def check_publication(dist, pages, catalog, cases, aliases):
    root = re.search(r'rel="canonical" href="(https?://[^/]+)/"', pages["/"])
    if not root:
        raise ValueError("Missing homepage canonical URL")
    origin = root[1]
    count = check_links(dist, pages, origin)
    check_discovery(dist, pages, origin, cases, catalog, aliases)
    check_downloads(dist, pages, origin, catalog, cases, aliases)
    print(f"Verified {count} internal link targets across {len(pages)} pages, sitemap, feeds, downloads and dataset.")
