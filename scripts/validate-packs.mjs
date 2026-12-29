#!/usr/bin/env node
/**
 * Validates all Tier-1 ledgers (`public/ledgers/*.json`) and Tier-2 block-sharded packs
 * (`public/packs/pack-*.json`), verifies deterministic SHA-256 material fingerprints,
 * and compiles `public/packs/catalog.min.json` when `--write-catalog` is passed.
 */

import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { chronology, caseDates, interval } from './chronology.mjs';
import { computeCaseFingerprint, computePackEntryFingerprint } from './material.mjs';
export { computeCaseFingerprint, computePackEntryFingerprint };
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const VALID_PACK_VERDICTS = new Set([
  'CERTIFIED_CITOGENESIS',
  'CIRCULAR_TEXTUAL_ECHO',
  'STAGE_1_OPEN_ECHO',
  'NEEDS_REVIEW',
  'TRAP_A_ANACHRONISTIC_CITE',
  'TRAP_B_LIVE_EVENT_LAG',
  'TRAP_C1_CMS_REDATE',
  'TRAP_C2_EVERGREEN_ACCESS_DATE',
  'TRAP_C3_WAYBACK_DATE_POISON',
  'TRAP_E_ANCHOR_COLLISION',
  'TRAP_F_PARTIAL_OR_DRIFTED_REF',
]);

const CIRCULAR_VERDICTS = new Set([
  'CERTIFIED_CITOGENESIS',
  'CIRCULAR_TEXTUAL_ECHO',
]);

const ajv = new Ajv({ allErrors: true, strictTypes: false });
addFormats(ajv);
const schema = name => ajv.compile(JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', name + '.schema.json'), 'utf8')));
const observationSchema = schema('observations');
const ledgerSchema = schema('citogenesis-case');
const packSchema = schema('citopack');
function check(data, validator, name, errors) {
  const valid = validator(data);
  if (!valid) errors.push(name + ': ' + ajv.errorsText(validator.errors));
  JSON.stringify(data, (key, value) => {
    if (/^(?:(?:t\d|editor|wiki|wikipedia)_?)?(?:user(?:name|id)?|ip(?:_?address)?)$/i.test(key))
      errors.push(name + ': forbidden editor PII field ' + key);
    if (typeof value === 'string' && /\/working_dir\/|[a-z]:\\Users\\/i.test(value))
      errors.push(name + ': private path');
    return value;
  });
  return valid;
}

export function validatePacks({ rootDir = ROOT, writeCatalog = false } = {}) {
  const errors = [];
  const packsDir = path.join(rootDir, 'public', 'packs');
  const ledgersDir = path.join(rootDir, 'public', 'ledgers');

  const monitor = path.join(rootDir, 'public', 'observations.json');
  const snapshot = fs.existsSync(monitor) ? JSON.parse(fs.readFileSync(monitor, 'utf8')) : null;
  const rows = snapshot && check(snapshot, observationSchema, 'observations.json', errors) ? snapshot.cases : {};
  // 1. Check Tier-1 case ledgers
  if (fs.existsSync(ledgersDir)) {
    for (const fn of fs.readdirSync(ledgersDir).filter((f) => f.endsWith('.json')).sort()) {
      const fp = path.join(ledgersDir, fn);
      const data = JSON.parse(fs.readFileSync(fp, 'utf-8'));
      if (!check(data, ledgerSchema, fn, errors)) continue;
      const row = rows[data.case_id];
      if (row && row.fingerprint === data.sha256_fingerprint &&
          (row.state === 'NO_RETURN') !== (data.timeline.t2_launder_attachment === null))
        errors.push(fn + ': observation disagrees with attachment status');
      if (row?.removal && data.timeline.t2_launder_attachment && row.fingerprint === data.sha256_fingerprint) {
        const { head, removal, state } = row;
        const t2 = data.timeline.t2_launder_attachment;
        if (removal.parentid < t2.revid || removal.parentid >= removal.revid ||
            removal.revid > head.revid || removal.timestamp > head.timestamp ||
            removal.timestamp < t2.timestamp ||
            (state === 'PRE_FIXED') !== (removal.timestamp < data.red_team_audit.reviewed_at))
          errors.push(fn + ': invalid removal chain or audit boundary');
      }
      let boundary = 0;
      for (const event of row?.events ?? []) {
        const {removed,present,observed_at} = event;
        if (removed.revid <= boundary || removed.revid > row.head.revid || removed.parentid >= removed.revid ||
            (present && (present.revid <= removed.revid || present.revid > row.head.revid ||
            present.timestamp < removed.timestamp || observed_at < present.timestamp || observed_at > snapshot.checked_at)))
          errors.push(fn + ': invalid citation history interval');
        boundary = present?.revid ?? removed.revid;
      }
      const dates = caseDates(data.timeline);
      if (!dates.valid || data.timeline.lag_years_t0_to_t1 !== dates.lag ||
          data.timeline.launder_delay_days_t1_to_t2 !== dates.delay)
        errors.push(fn + ': invalid dates or stale lag/delay');
      const expected = computeCaseFingerprint(data);
      if (data.sha256_fingerprint !== expected) {
        errors.push(`Ledger ${fn}: sha256_fingerprint mismatch (expected ${expected}, got ${data.sha256_fingerprint})`);
      }
    }
  }

  // 2. Validate Tier-2 pack shards
  const allEntries = [];
  const seenIds = new Set();
  const evidence = new Set();
  const packFiles = fs.existsSync(packsDir)
    ? fs.readdirSync(packsDir).filter((f) => /^pack-\d{5}\.json$/.test(f)).sort()
    : [];

  for (const fn of packFiles) {
    const fp = path.join(packsDir, fn);
    const pack = JSON.parse(fs.readFileSync(fp, 'utf-8'));
    if (!check(pack, packSchema, fn, errors)) continue;
    if (pack.pack_id + '.json' !== fn || pack.pack_id !== 'pack-' + pack.block_start || pack.block_start % 100)
      errors.push(fn + ': inconsistent block identity');
    for (const entry of pack.entries) {
      if (seenIds.has(entry.cito_id)) {
        errors.push(`${fn}: duplicate cito_id '${entry.cito_id}'`);
      }
      seenIds.add(entry.cito_id);
      const key = JSON.stringify([entry.pageid, entry.t0_revid, entry.t2_revid,
        entry.t1_url.trim(), entry.claim_text.trim().replace(/\s+/g, ' ').toLowerCase()]);
      if (evidence.has(key)) errors.push(entry.cito_id + ': duplicate evidence identity');
      evidence.add(key);

      if (!VALID_PACK_VERDICTS.has(entry.verdict)) {
        errors.push(`${fn} (${entry.cito_id}): invalid verdict '${entry.verdict}'`);
      }
      const n = Number(entry.cito_id.slice(5));
      if (n < pack.block_start || n >= pack.block_start + 100) errors.push(fn + ': ID outside block');
      const dates = chronology(entry.t0_date, entry.t1_verified_date, entry.t2_date);
      if (!dates.valid || dates.lag !== entry.lag_years) errors.push(entry.cito_id + ': invalid dates or stale lag');
      if (entry.t1_stated_date !== null && !interval(entry.t1_stated_date))
        errors.push(entry.cito_id + ': invalid stated date');
      if (CIRCULAR_VERDICTS.has(entry.verdict)) {
        if (!URL.canParse(entry.t1_url) || /(^|\.)wikipedia\.org$/i.test(new URL(entry.t1_url).hostname))
          errors.push(entry.cito_id + ': T1 must identify the outside source');
        if (!dates.ordered) errors.push(entry.cito_id + ': unproven T0 < T1 <= T2');
        if (entry.verification_status !== 'independently_agent_reviewed' && entry.verification_status !== 'human_verified') {
          errors.push(`${fn} (${entry.cito_id}): circular verdict requires independently_agent_reviewed or human_verified status`);
        }
      }

      const expectedHash = computePackEntryFingerprint(entry);
      if (entry.sha256_fingerprint !== expectedHash) {
        errors.push(`${fn} (${entry.cito_id}): sha256_fingerprint mismatch (expected ${expectedHash})`);
      }
      allEntries.push({ ...entry, pack_id: pack.pack_id });
    }
  }

  const catalog = {
    schema_version: '1.0.0',
    total_packs: packFiles.length,
    total_entries: allEntries.length,
    counts: {
      certified_citogenesis: allEntries.filter((e) => e.verdict === 'CERTIFIED_CITOGENESIS').length,
      circular_textual_echo: allEntries.filter((e) => e.verdict === 'CIRCULAR_TEXTUAL_ECHO').length,
      needs_review: allEntries.filter((e) => e.verdict === 'NEEDS_REVIEW').length,
      stage_1_open_echo: allEntries.filter((e) => e.verdict === 'STAGE_1_OPEN_ECHO').length,
      trap_f_hygiene_flags: allEntries.filter((e) => e.verdict === 'TRAP_F_PARTIAL_OR_DRIFTED_REF').length,
      negative_controls: allEntries.filter((e) => e.verdict.startsWith('TRAP_') && e.verdict !== 'TRAP_F_PARTIAL_OR_DRIFTED_REF').length,
    },
    entries: allEntries,
  };

  const catalogPath = path.join(packsDir, 'catalog.min.json');
  if (writeCatalog && errors.length === 0) {
    fs.mkdirSync(packsDir, { recursive: true });
    fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n');
  } else if (fs.existsSync(catalogPath)) {
    const existing = JSON.parse(fs.readFileSync(catalogPath, 'utf-8'));
    if (JSON.stringify(existing) !== JSON.stringify(catalog)) {
      errors.push(`catalog.min.json out of sync (has ${existing.total_entries} entries, packs have ${catalog.total_entries}); run npm run build:packs`);
    }
  } else if (packFiles.length > 0) {
    errors.push('Missing public/packs/catalog.min.json; run npm run build:packs');
  }

  return { ok: errors.length === 0, errors, catalog };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const writeCatalog = process.argv.includes('--write-catalog');
  const res = validatePacks({ writeCatalog });
  if (!res.ok) {
    console.error('Pack validation failed:\n' + res.errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(
    `[validate-packs] OK — ${res.catalog.total_packs} pack(s), ${res.catalog.total_entries} audited entries (${res.catalog.counts.certified_citogenesis} certified citogenesis, ${res.catalog.counts.circular_textual_echo} circular echoes).`
  );
}
