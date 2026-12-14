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
  assert.equal(packRes.catalog.total_entries, 12);
  assert.equal(packRes.catalog.counts.certified_citogenesis, 1);
  assert.equal(packRes.catalog.counts.circular_textual_echo, 1);

  const siteRes = validateSite();
  assert.equal(siteRes.ok, true, `Site errors: ${siteRes.errors.join('; ')}`);
  assert.equal(siteRes.stats.monographs, 2);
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
