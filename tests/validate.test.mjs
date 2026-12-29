import assert from 'node:assert/strict';
import fs from 'node:fs';
fs.mkdirSync('scratch', { recursive: true });
import path from 'node:path';
import test from 'node:test';
import { computeCaseFingerprint, validatePacks } from '../scripts/validate-packs.mjs';
import { validateSite } from '../scripts/validate-site.mjs';

test('live repository passes full pack and site pre-build validation', () => {
  const packRes = validatePacks({ writeCatalog: false });
  assert.equal(packRes.ok, true, `Pack errors: ${packRes.errors.join('; ')}`);
  assert.ok(packRes.catalog.total_entries >= 28, `Expected >= 28 pack entries, got ${packRes.catalog.total_entries}`);
  assert.ok(packRes.catalog.counts.certified_citogenesis >= 5, `Expected >= 5 certified citogenesis, got ${packRes.catalog.counts.certified_citogenesis}`);
  assert.ok(packRes.catalog.counts.circular_textual_echo >= 5, `Expected >= 5 circular echoes, got ${packRes.catalog.counts.circular_textual_echo}`);

  const siteRes = validateSite();
  assert.equal(siteRes.ok, true, `Site errors: ${siteRes.errors.join('; ')}`);
  assert.ok(siteRes.stats.monographs >= 10, `Expected >= 10 published monographs, got ${siteRes.stats.monographs}`);
});

test('validator rejects T1 <= T0 temporal violation and leaked PII keys', () => {
  const tmp = fs.mkdtempSync(path.join('scratch', 'anticito-test-'));
  fs.cpSync(path.resolve('./src'), path.join(tmp, 'src'), { recursive: true });
  fs.cpSync(path.resolve('./public'), path.join(tmp, 'public'), { recursive: true });

  const ledgerFp = path.join(tmp, 'public', 'ledgers', 'kfar-hounah.json');
  const bad = JSON.parse(fs.readFileSync(ledgerFp, 'utf-8'));
  bad.t0_user = 'SomeUsername';
  bad.timeline.t1_external_source.verified_true_pub_date_iso = '2019-01-01'; // Before T0 2020-06-10!
  bad.sha256_fingerprint = computeCaseFingerprint(bad);
  fs.writeFileSync(ledgerFp, JSON.stringify(bad, null, 2));

  const res = validateSite(tmp);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('forbidden editor PII')));
  assert.ok(res.errors.some((e) => e.includes('violates T0')));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('validator rejects unescaped double quotes in Markdown YAML frontmatter', () => {
  const tmp = fs.mkdtempSync(path.join('scratch', 'anticito-yaml-test-'));
  fs.cpSync(path.resolve('./src'), path.join(tmp, 'src'), { recursive: true });
  fs.cpSync(path.resolve('./public'), path.join(tmp, 'public'), { recursive: true });

  const mdFp = path.join(tmp, 'src', 'content', 'cases', 'kfar-hounah.md');
  const orig = fs.readFileSync(mdFp, 'utf-8');
  const broken = orig.replace(/^summary:\s*".*"$/m, 'summary: "Broken quote: "The revolution has no winners" inside YAML"');
  fs.writeFileSync(mdFp, broken);

  const res = validateSite(tmp);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('YAML') || e.includes('unescaped quote')));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('validator enforces RESOLVED_PRE_AUDIT when t3_remediation precedes red_team_audit.reviewed_at', () => {
  const tmp = fs.mkdtempSync(path.join('scratch', 'anticito-t3-test-'));
  fs.cpSync(path.resolve('./src'), path.join(tmp, 'src'), { recursive: true });
  fs.cpSync(path.resolve('./public'), path.join(tmp, 'public'), { recursive: true });

  const ledgerFp = path.join(tmp, 'public', 'ledgers', 'skofnung-twelve-berserker-bodyguards-spirits.json');
  const mislabeled = JSON.parse(fs.readFileSync(ledgerFp, 'utf-8'));
  assert.equal(mislabeled.timeline.t3_remediation.status, 'RESOLVED_PRE_AUDIT');

  // Mislabelling a pre-audit cleanup as FIXED_ON_WIKIPEDIA must fail site validation
  mislabeled.timeline.t3_remediation.status = 'FIXED_ON_WIKIPEDIA';
  fs.writeFileSync(ledgerFp, JSON.stringify(mislabeled, null, 2));

  const res = validateSite(tmp);
  assert.equal(res.ok, false);
  assert.ok(res.errors.some((e) => e.includes('RESOLVED_PRE_AUDIT')));
  fs.rmSync(tmp, { recursive: true, force: true });
});

test('homepage template wires FeaturedLoop, search-first controls, and orthogonal Status x Evidence filters', () => {
  const indexSrc = fs.readFileSync(path.resolve('./src/pages/index.astro'), 'utf-8');
  const featuredSrc = fs.readFileSync(path.resolve('./src/components/FeaturedLoop.astro'), 'utf-8');
  const cssSrc = fs.readFileSync(path.resolve('./src/styles/global.css'), 'utf-8');

  assert.ok(indexSrc.includes('<FeaturedLoop />'), 'index.astro must render FeaturedLoop in the hero');
  assert.ok(
    indexSrc.indexOf('id="case-search"') < indexSrc.indexOf('id="status-filter-bar"'),
    'Search input must appear ahead of filter button groups'
  );
  assert.ok(indexSrc.includes('id="evidence-filter-bar"'), 'Orthogonal Evidence filter group must be present');
  assert.ok(featuredSrc.includes('hardline-vegan-straight-edge'), 'FeaturedLoop must link to Hardline case');
  assert.ok(featuredSrc.includes('songhai-empire-gao-hunters'), 'FeaturedLoop must link to Songhai Empire case');
  assert.ok(cssSrc.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'), 'Mobile 2x2 KPI grid rule must exist');
});

import { chronology } from '../scripts/chronology.mjs';
import { observation } from '../src/utils/observations.mjs';

const ledger = JSON.parse(fs.readFileSync('public/ledgers/kfar-hounah.json'));

test('calendar dates preserve leap days and imprecise windows', () => {
  assert.equal(chronology('2010-04-01','2024-02-28','2024-03-01').delay, 2);
  assert.equal(chronology('2010-04-01','2024-02-30','2024-03-01').valid, false);
  assert.equal(chronology('2019-12-01','2020','2020-12-30').ordered, false);
  const partial = chronology('2019-12-01','2020-02','2020-03-01');
  assert.equal(partial.ordered, true);
  assert.equal(partial.lag, null);
  assert.equal(partial.delay, null);
});

test('monitoring stays separate and invalidates on research changes', () => {
  const row = { fingerprint: ledger.sha256_fingerprint, state:'TAGGED', head:{ revid:1 } };
  const snapshot = { cases:{ [ledger.case_id]:row } };
  assert.equal(observation(ledger, snapshot).wikiStatus, 'TAGGED');
  assert.equal(observation(ledger, { cases:{} }).wikiStatus, 'UNCERTAIN');
  const modified = structuredClone(ledger);
  modified.timeline.t3_remediation = { revid:321 };
  assert.equal(computeCaseFingerprint(modified), ledger.sha256_fingerprint);
  for (const mutate of [
    l => l.timeline.t1_minus_1d_snapshot.revid++,
    l => l.timeline.t1_external_source.verbatim_echo_quote += ' changed',
    l => l.timeline.t0_origin.verbatim_clause += ' changed',
    l => l.red_team_audit.prior_art_citations.pop(),
  ]) {
    const updated = structuredClone(ledger);
    mutate(updated);
    updated.sha256_fingerprint = computeCaseFingerprint(updated);
    assert.equal(observation(updated, snapshot).wikiStatus, 'UNCERTAIN');
  }
});

test('catalog rebuild cannot restamp a changed quote or ignore same-count drift', t => {
  const tmp = fs.mkdtempSync(path.join('scratch', 'catalog-'));
  t.after(() => fs.rmSync(tmp, {recursive:true, force:true}));
  fs.cpSync('public/packs', path.join(tmp, 'public/packs'), {recursive:true});
  const cat = path.join(tmp, 'public/packs/catalog.min.json');
  const data = JSON.parse(fs.readFileSync(cat));
  data.entries[0].summary = 'Wrong';
  fs.writeFileSync(cat, JSON.stringify(data));
  assert.ok(validatePacks({rootDir:tmp}).errors.some(e => e.includes('out of sync')));
  fs.mkdirSync(path.join(tmp, 'public/ledgers'));
  const file = path.join(tmp, 'public/ledgers/kfar-hounah.json');
  const bad = structuredClone(ledger);
  bad.timeline.t1_external_source.verbatim_echo_quote = 'Altered';
  fs.writeFileSync(file, JSON.stringify(bad));
  assert.ok(validatePacks({rootDir:tmp, writeCatalog:true}).errors.some(e => e.includes('fingerprint mismatch')));
  assert.equal(fs.readFileSync(file, 'utf8'), JSON.stringify(bad));
  bad.timeline.t0_origin.revid = -1;
  fs.writeFileSync(file, JSON.stringify(bad));
  assert.ok(validatePacks({rootDir:tmp}).errors.some(e => e.includes('revid')));
});

test('missing stages never create a closed chronology or fabricated durations', () => {
  const open = chronology('2020-01-01','2021-01-01',null);
  assert.equal(open.ordered, false);
  assert.equal(open.delay, null);
  assert.equal(open.lag, 1);
  const undated = chronology('2020-01-01',null,'2021-01-01');
  assert.deepEqual(undated, {valid:true, ordered:false, lag:null, delay:null});
  assert.equal(chronology('2020-01-01','invalid',null).valid, false);
});

test('the audit log partitions every entry and preserves unresolved cases', () => {
  const {catalog} = validatePacks();
  assert.equal(Object.values(catalog.counts).reduce((sum, n) => sum + n, 0), catalog.total_entries);
  for (const entry of catalog.entries) {
    if (entry.verdict === 'STAGE_1_OPEN_ECHO') {
      assert.equal(entry.t2_revid, null);
      assert.equal(entry.t2_date, null);
    }
    if (entry.t1_verified_date == null) assert.equal(entry.lag_years, null);
  }
});

test('a change of verdict cannot turn missing evidence into a documented loop', t => {
  const tmp = fs.mkdtempSync(path.join('scratch', 'evidence-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const dir = path.join(tmp, 'public', 'ledgers');
  fs.mkdirSync(dir, { recursive: true });
  const save = row => {
    row.sha256_fingerprint = computeCaseFingerprint(row);
    fs.writeFileSync(path.join(dir, row.slug + '.json'), JSON.stringify(row));
  };
  const open = structuredClone(ledger);
  open.verdict = 'STAGE_1_OPEN_ECHO';
  open.review_history = [{date:'2026-12-29', previous_verdict:ledger.verdict, findings:['No return found.']}];
  open.timeline.t2_launder_attachment = null;
  open.timeline.t3_remediation = null;
  open.timeline.launder_delay_days_t1_to_t2 = null;
  save(open);
  assert.deepEqual(validatePacks({rootDir:tmp,writeCatalog:true}).errors, []);
  open.verdict = 'CERTIFIED_CITOGENESIS';
  save(open);
  assert.ok(validatePacks({rootDir:tmp}).errors.some(e => e.includes('t2_launder_attachment')));
  const missing = structuredClone(ledger);
  missing.timeline.t1_external_source.verbatim_echo_quote = null;
  save(missing);
  assert.ok(validatePacks({rootDir:tmp}).errors.some(e => e.includes('verbatim_echo_quote')));
});
