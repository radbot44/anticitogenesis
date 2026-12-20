import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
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
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'anticito-test-'));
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
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'anticito-yaml-test-'));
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
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'anticito-t3-test-'));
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
