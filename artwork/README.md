# Anticitogenesis artwork desk

## Astra assignment

Use the existing shared checkout. Read the root AGENTS.md and your `teams/<letter>.json`. Use your letter everywhere below. Each manifest lists primary investigation IDs and slugs. The six pilot designs have their own lane. Merged records share the primary design. The assignment check rejects duplicates and omissions within the frozen batch. Newly arriving investigations appear under New without changing active assignments.

Run `npm run art -- start A` once from the repository root. It creates missing case folders and prints their state. Keep all downloads, scripts, designs and drafts in `scratch/artwork/A/CASE-XXXX/`. Each team can work independently. Leave the shared repository files, public assets, other teams, manifests, permissions and branches untouched. No git operations, site builds or publishing. Resume unfinished work after interruptions. Work through the entire list.

## Direction

Open the six sourced examples in `scratch/artwork/pilots.png` at the start. Their reusable recipes and source records are in [examples](examples). **Use only authentic images.** No generative imagery, fill, outpainting, reconstruction or synthetic facsimiles. No generic generated backgrounds. Compose by hand using verified photographs, printed artwork, page images and restrained graphic annotation. Never take assets from earlier experimental mockups.

Read the monograph in `src/content/cases/<slug>.md`, ledger in `public/ledgers/<slug>.json` and reader copy in `src/editorial/*.json`. Consult `src/visuals/<ID>.json` if available. Find the most surprising specific clue the record supports. Preserve dates, uncertainty, accents and spelling. Flag conflicts in your report. Leave all research and verdicts untouched.

- **Bell and Burns** pairs two phones and marks the extra syllable. Compare a period portrait or object against its later retelling.
- **Ghost in the Shell** pairs official character art and a cover. The new name is explicitly labeled as Wikipedia wording. Keep added text distinct from the underlying page.
- **McCartney** pairs a sleeve and a performance with a surprising pair of dates. A close portrait can establish the subject instantly.
- **Furby** brings the toy in the cited article together with the agency building. Treat disputed assertions as attributed excerpts.
- **Whitfield** uses one portrait and a separate period aircraft photo. Identify illustrative substitutions in the caption.
- **Cheez-It** turns a real macro photograph into a diagram. Dimension labels are reported measurements, never claims to have measured the image.

Give each story a different composition. Establish one recognizable subject and one short clue at 360 pixels wide. Use the subject’s own colors with dark navy, warm paper, mint to connect matching details, coral to pick out discrepancies. Use scale, angled cuts, restrained grain and shadows. Avoid repetitive headline banners. Fit the annotations around the subject and keep eyes, dates, markings and titles clear. Keep essential details at least 25 design pixels inside the frame. The zoom control sits below the artwork.

## Source and design

1. Locate original material on publisher, museum, library, government, creator or Wikimedia Commons pages. Prefer public domain or documented reusable sources. Open the actual page and inspect the picture. Verify identity, era, edition and caption. Use only accessible, permitted sources. Do not use watermarked previews, search thumbnails, AI-enhanced versions or anonymous reposts. If a separate rights decision is needed, record the known credit and use the word **pending** in rights. This allows a local preview. Never invent clearance. Skip inaccessible sources and try alternatives.
2. Save the actual source bytes locally as simple names such as `subject.jpg`. In `copy.json` set `authentic` true only after inspection. Supply descriptive `alt` (240 characters maximum), `caption` (650 maximum), and one to six `evidence` entries with `label` and public `url`. Link exact revisions or the relevant source. List every image once in `sources` with `file`, public `page`, optional stable direct `image` URL, `credit`, `rights`, optional `license` URL and `role` (subject, context or evidence). Explicitly identify adaptations, crops, coloring or context photos as needed. Never include private paths or signed URLs. See [the Cheez-It record](examples/CASE-0061.json).
3. Edit that case’s `design.mjs`. The default function returns `{html,css,svg,grain}`. Build at 1000 by 500. Use `photo(0,'width:55%;height:100%;object-fit:cover')` for the first source or a literal local img tag. Images and divs are absolute. All credited files must be present. Style clips and colors with CSS. SVG markup is overlaid. `tag(x,y,width,height,rotation,background,text,size,fill,fontFamily,weight)` makes an angled paper strip, with optional trailing fill, family and weight. `line(path,stroke,width)` creates a hand-drawn accent. Colors include ink, paper, mint and coral. Grain is a number from 0 to 1. Keep every source local and use only code you authored. No remote scripts, network calls or extra packages.
4. Run `npm run art -- render A CASE-XXXX`. View both `inspect.png` at 360px and `output/large.webp`. Check faces, clipping, type, evidence and legibility. Refine and re-render as needed. If satisfied run `npm run art -- finish A CASE-XXXX --inspected`. Rendering invalidates previous inspection. Originals and recipe must stay in place.
5. If an authentic treatment genuinely cannot be completed, use `npm run art -- hold A CASE-XXXX "specific reason and missing material"` and continue. A successful new render clears the hold. Run `npm run art -- check A` at the end. Report totals, specific holds, rights questions and factual conflicts. No intermediate approvals.

## Coordinator

Run `npm run art -- audit` for coverage. Run `npm run art:desk` and open [review](http://127.0.0.1:4348/) or [prompts](http://127.0.0.1:4348/#prompts). The server listens only on loopback and reads the local files every 15 seconds while the page is visible. A sent mark records your own handoff in browser storage. It has no effect on progress. Run `node scripts/artwork/prompts.mjs` to regenerate [the handoffs](HANDOFFS.md) and individual plain text copies. Use a single chat for each letter.

Rendered work and original media stay under ignored scratch storage. Retain this folder between sessions. The six example recipes and metadata live in the repository, with image links for reconstruction if needed. Run `npm run art -- start New` to prepare only future investigations. Reconcile changed merges explicitly before reassigning active work.

A finished design is a local proposal. Resolve any pending rights and attribution issues, rerender if changed, and inspect the final output. Once approved, run `npm run art -- import A CASE-XXXX --approved`. This takes a verified output folder into `public/artwork/<ID>/` for the next build. It never executes a submitted design, imports originals or overwrites existing art. The approval flag is the coordinator’s decision. Metadata checks cannot prove authenticity or grant a license. Hold back unresolved work unless the publisher explicitly accepts editorial use of that specific composition. Only four files ship per case, a credited record and three opaque WebPs (420, 840 and 1500 pixels wide). The build checks IDs, sources, dimensions and SHA-256 digests. Cards without a release retain their helix. Run site validation, tests and build before release. Use `node scripts/artwork/check-browser.mjs` with the desk running for a desktop and phone smoke test.

### Editorial use with outstanding source questions

[The editorial-use register](editorial-use.json) records the publisher’s decision to include particular reviewed designs with their source-rights notes intact. It records neither a license nor a legal finding of fair use. It covers only the annotated compositions in their investigation context. The original media stay in scratch storage.

Each key is a canonical case ID. Its value is the SHA-256 digest of the inspected record serialized with `JSON.stringify`, including the source and output hashes, credits and caption. Only the release coordinator should add an entry after explicit publisher approval. A changed record requires a fresh decision. Proposals cannot supply their own approvals. Pending source notes remain visible on the artwork desk and in source credits.

### Batch import and local review

After visual review, provide the exact approved IDs to `npm run art -- import-batch --approved CASE-XXXX CASE-YYYY`. The command checks the selection before copying, then repeats the single-case checks for each import. Each bundle is installed atomically. If interrupted, resume with only the remaining IDs. Integrated means present in the working tree. A deployment is separate.

Run `npm run art:preview` to include finished proposals alongside integrated art in an isolated local build. Serve it with `python -m http.server 4351 --bind 127.0.0.1 --directory scratch/artwork/preview` and open [the investigations](http://127.0.0.1:4351/cases/). Never distribute this directory. Inspect the [pending sources](http://127.0.0.1:4348/#rights) on the artwork desk. A production build uses only approved public bundles and draws a timeline where no image is available. Run `python scripts/check_rendered.py` after `npm run build` to compare every output file in the artwork directory against the release inputs.

## Optional visual leads in research submissions

The citopack may contain `visuals/<slug>.json` for a linked monograph. Do not include executable artwork, local images, case IDs or clearance decisions. Omit the file when no suitable leads exist. Example shape with illustrative URLs:

```json
{
  "clue": "A date survived when a footnote moved between two pages.",
  "candidates": [
    {
      "page": "https://example.org/archive/item",
      "image": "https://example.org/archive/item.jpg",
      "description": "Original album sleeve",
      "credit": "Archive catalog credit",
      "rights": "Unknown",
      "relevance": "Shows the track listing under investigation."
    }
  ]
}
```

Supply one to four candidates. Only the direct image field is optional within a candidate. The importer assigns the final ID and stages the notes as `src/visuals/CASE-XXXX.json`. These are research leads. No URL is automatically fetched or published as artwork. Replays cannot overwrite them.
