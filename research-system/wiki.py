import hashlib
import json
import os
import re
import html
import mwparserfromhell
import time
import urllib.error
import urllib.parse
import urllib.request

UA = "Anticitogenesis/2.0 (https://atcg.callahan.here/; read-only revision analysis)"

WAYBACK_PREFIX_RE = re.compile(
    r"^https?://web\.archive\.org/web/(\d{4})(\d{2})(\d{2})\d*(?:[a-z_]+)?/(https?://.+)$",
    re.I,
)

class WikiForensicsClient:
    def __init__(self, cache_dir: str = None, min_interval: float = 0.85):
        self.cache_dir = cache_dir
        self.min_interval = min_interval
        self.last_req_ts = 0.0
        self.api_calls = 0
        self.cache_hits = 0
        if cache_dir:
            os.makedirs(cache_dir, exist_ok=True)

    def query(self, params: dict, use_cache: bool = True) -> dict:
        p = dict(params)
        p.update(action="query", format="json", formatversion=2, maxlag=5)
        qs = urllib.parse.urlencode(sorted(p.items()))
        cache_path = None
        if use_cache and self.cache_dir:
            key = hashlib.sha256(qs.encode("utf-8")).hexdigest()
            cache_path = os.path.join(self.cache_dir, f"{key}.json")
            if os.path.exists(cache_path):
                self.cache_hits += 1
                with open(cache_path, "r", encoding="utf-8") as f:
                    return json.load(f)

        url = f"https://en.wikipedia.org/w/api.php?{qs}"
        for attempt in range(5):
            wait = self.min_interval - (time.time() - self.last_req_ts)
            if wait > 0:
                time.sleep(wait)
            self.last_req_ts = time.time()
            self.api_calls += 1
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            try:
                with urllib.request.urlopen(req, timeout=30) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                    if data.get("error") or data.get("warnings"):
                        raise RuntimeError("MediaWiki error: " + str(data.get("error", data.get("warnings"))))
                    if cache_path:
                        with open(cache_path, "w", encoding="utf-8") as f:
                            json.dump(data, f)
                    return data
            except urllib.error.HTTPError as e:
                if e.code == 429:
                    ra = float(e.headers.get("Retry-After", 4 * (attempt + 1)))
                    time.sleep(max(ra, 3.0))
                elif attempt == 4:
                    raise
                else:
                    time.sleep(2.0 * (attempt + 1))
            except Exception:
                if attempt == 4:
                    raise
                time.sleep(2.0 * (attempt + 1))
        raise RuntimeError("MediaWiki API retries exhausted")


def unwrap_wayback_url(url: str) -> tuple:
    m = WAYBACK_PREFIX_RE.match((url or "").strip())
    if m:
        return (m.group(4), f"{m.group(1)}-{m.group(2)}-{m.group(3)}")
    return ((url or "").strip(), None)



def stamp(rev):
    return {key: rev[key] for key in ("revid", "parentid", "timestamp")}


def revisions(client, **params):
    data = client.query(dict(prop="revisions", rvprop="ids|timestamp|content",
                             rvslots="main", **params), use_cache=False)
    pages = data["query"]["pages"]
    for page in pages:
        if "missing" in page or "invalid" in page or not page.get("revisions"):
            raise ValueError("Missing Wikipedia revision")
        for rev in page["revisions"]:
            content = rev["slots"]["main"].get("content")
            if not isinstance(content, str):
                raise ValueError("Hidden Wikipedia revision")
            rev["text"] = content
    return pages, data.get("continue")


def history(client, page, *, newer=False, start=None, end=None, limit=200):
    """Walk a continuous parent chain. Gaps and hidden edits are not evidence."""
    params = {"pageids": page} if isinstance(page, int) else {"titles": page}
    params["rvdir"] = "newer" if newer else "older"
    if start:
        params["rvstartid"] = start
    if end:
        params["rvendid"] = end
    previous = None
    while limit > 0:
        pages, more = revisions(client, rvlimit=min(30, limit), **params)
        if len(pages) != 1:
            raise ValueError("Expected one history")
        for rev in pages[0]["revisions"]:
            if previous:
                child, parent = (rev, previous) if newer else (previous, rev)
                if child["parentid"] != parent["revid"]:
                    raise ValueError("Non-contiguous revision history")
            elif start and rev["revid"] != start:
                raise ValueError("Unexpected revision boundary")
            yield rev
            previous = rev
            limit -= 1
        if not more:
            break
        params.update(more)


def canonical(url):
    try:
        return _canonical(url)
    except ValueError:
        return None


def _canonical(url):
    raw = html.unescape(url.strip())
    if raw.startswith("//"):
        raw = "https:" + raw
    parsed = urllib.parse.urlsplit(unwrap_wayback_url(raw)[0])
    host = (parsed.hostname or "").lower().removeprefix("www.")
    if not host or parsed.scheme not in {"http", "https"}:
        return None
    if parsed.port not in (None, 80, 443):
        host += ":" + str(parsed.port)
    query = sorted((k, v) for k, v in urllib.parse.parse_qsl(parsed.query, keep_blank_values=True)
                   if not k.lower().startswith(("utm_", "fbclid", "gclid")))
    return host, urllib.parse.unquote(parsed.path).rstrip("/"), tuple(query)


def normalize_plain(text):
    code = mwparserfromhell.parse(text)
    return plain_nodes(code)


def plain_nodes(code):
    raw = "".join(str(node) for node in code.nodes if str(getattr(node, "tag", "")).lower() != "ref")
    raw = mwparserfromhell.parse(raw).strip_code()
    return " ".join(re.findall(r"\w+", raw.casefold()))


def ref_key(tag):
    attrs = {str(a.name).lower(): str(a.value or "").strip() for a in tag.attributes}
    return attrs.get("group", ""), attrs.get("name", "")


def definitions(code):
    refs = {}
    for tag in code.filter_tags():
        key = ref_key(tag)
        if str(tag.tag).lower() == "ref" and key[1] and not tag.self_closing:
            body = str(tag.contents).strip()
            refs[key] = body if refs.get(key, body) == body else None
    return refs


def build_ref_map(wikitext):
    return {name: body for (group, name), body in definitions(mwparserfromhell.parse(wikitext)).items()
            if not group and body}


FLAG = re.compile(r"\{\{\s*(?:circular(?:[ _]+(?:reference|ref|citation|reporting|source))?|circ|circularity|citogenesis|circular[ _]+(?:reference[ _]+)?inline)\??\s*(?:\||\})", re.I)
CN = re.compile(r"\{\{\s*(?:citation[ _]+needed|cn|fact)\s*(?:\||\})", re.I)
URL = re.compile(r"(?:https?:)?//[^\s|{}\[\]<>\"']+", re.I)


def measurement_text(text):
    """Expose the source value of simple MediaWiki measurements without expanding untrusted templates."""
    code = mwparserfromhell.parse(text)
    for template in code.filter_templates(recursive=False):
        if not any(template.name.matches(name) for name in ("convert", "cvt")):
            continue
        if template.has(1) and template.has(2):
            value, unit = (str(template.get(i).value).strip() for i in (1, 2))
            if re.fullmatch(r"[+-]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?", value) and re.fullmatch(r"[A-Za-z°/²³]+", unit):
                code.replace(template, f"{value} {unit}")
    return re.sub(r"(?<=\d),(?=\d{3}\b)", "", code.strip_code())


def continues_claim(sentence, claim_words):
    # A topic change, a bare pronoun or a shared date alone is insufficient.
    if not re.match(r"^(?:this|that|these|those|it)\b", sentence):
        return False
    common = set("this that these those their after which about there before while with from were when also been into".split())
    return len({w for w in sentence.split() if len(w) >= 4 and w in claim_words and w not in common}) >= 2


def inspect_text(text, anchor, url, claim="", *, monitoring=False):
    """Origin checks require a same-sentence reference. Monitoring also recognizes
    a tightly linked continuation in the same paragraph.
    A target elsewhere, conflicting definitions and uncertain markup stay open.
    """
    target = canonical(url) if url else None
    if monitoring and target and target[0] not in text.lower():
        return {"state": "ABSENT"}
    anchor = normalize_plain(measurement_text(anchor) if monitoring else anchor)
    code = mwparserfromhell.parse(text)
    definitions_by_name = definitions(code)
    sourced = attached = tagged = cn = ambiguous = after_target = False
    claim_words = set(normalize_plain(claim).split()) - set(anchor.split())
    context = ""
    since_ref = ""
    # Top-level nodes exclude reference lists, comments, templates and nowiki.
    for node in code.nodes:
        if str(getattr(node, "tag", "")).lower() != "ref":
            if after_target and str(node).strip():
                tagged |= bool(FLAG.match(str(node).lstrip()))
                after_target = False
            context = (context + str(node))[-1600:]
            since_ref = (since_ref + str(node))[-1600:]
            continue
        after_target = False
        span, since_ref = since_ref.split("\n")[-1], ""
        key = ref_key(node)
        body = definitions_by_name.get(key) if key[1] else str(node.contents)
        matched_url = bool(body and target and any(canonical(u) == target for u in URL.findall(body)))
        if monitoring and body and not matched_url:
            continue
        # Strip wiki links before splitting sentences so initials inside links
        # do not break the attachment. Keep the final sentence's punctuation.
        paragraph = context.split("\n")[-1]
        local = measurement_text(paragraph) if monitoring else mwparserfromhell.parse(paragraph).strip_code()
        boundary = r"(?<=[!?])\s+|(?<!\b[A-Z]\.)(?<!\bMr\.)(?<!\bMrs\.)(?<!\bDr\.)(?<=\.)\s+(?=[A-Z0-9])"
        sentence = re.split(boundary, local.strip())[-1]
        words = " ".join(re.findall(r"\w+", sentence.casefold()))
        if monitoring and len(anchor.split()) >= 3 and continues_claim(words, claim_words):
            parts = re.split(boundary, measurement_text(span).strip())
            if len(parts) >= 2 and parts[-1] == sentence:
                words = " ".join(re.findall(r"\w+", parts[-2].casefold())) + " " + words
        if not anchor or " " + anchor + " " not in " " + words + " ":
            continue
        sourced = True
        if not body:
            ambiguous = True
        elif matched_url:
            if len(anchor.split()) < 3 and claim and len(claim_words & set(words.split())) < 2:
                ambiguous = True
                continue
            attached = after_target = True
            tagged |= bool(FLAG.search(body))
    # Normalize once for origin detection, independently of inline links.
    plain = "" if monitoring else plain_nodes(code)
    count = len(re.findall(r"(?= " + re.escape(anchor) + " )", " " + plain + " ")) if anchor else 0
    found = bool(count)
    if found:
        for m in CN.finditer(text):
            left = text[max(0, m.start() - 1200):m.start()].split("\n")[-1]
            if " " + anchor + " " in " " + normalize_plain(re.split(r"(?<=[.!?])\s+", left.strip())[-1]) + " ":
                cn = True
                break
    if attached and not ambiguous:
        state = "TAGGED" if tagged else "LIVE"
    elif not target or ambiguous or any(canonical(u) == target for u in URL.findall(text)):
        state = "UNCERTAIN"
    else:
        state = "ABSENT"
    return dict(state=state, anchor_count=count, anchor_found=found, referenced=sourced, citation_needed=cn)
