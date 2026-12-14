#!/usr/bin/env node
/**
 * Validates all Tier-1 ledgers (`public/ledgers/*.json`) and Tier-2 block-sharded packs
 * (`public/packs/pack-*.json`), verifies or stamps deterministic SHA-256 material fingerprints,
 * and compiles `public/packs/catalog.min.json` when `--write-catalog` is passed.
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const VALID_PACK_VERDICTS = new Set([
  'CERTIFIED_CITOGENESIS',
  'CIRCULAR_TEXTUAL_ECHO',
  'STAGE_1_OPEN_ECHO',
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

export function computeCaseFingerprint(ledger) {
  const material = {
    domain: 'anticitogenesis-case-v1',
    case_id: ledger.case_id,
    slug: ledger.slug,
    wikipedia_article: ledger.wikipedia_article,
    pageid: ledger.pageid,
    claim_text: ledger.claim_text,
    t0_revid: ledger.timeline?.t0_origin?.revid,
    t1_verified_date: ledger.timeline?.t1_external_source?.verified_true_pub_date_iso,
    t1_url: ledger.timeline?.t1_external_source?.url,
    t2_revid: ledger.timeline?.t2_launder_attachment?.revid,
    verdict: ledger.verdict,
  };
  return crypto.createHash('sha256').update(JSON.stringify(material)).digest('hex');
}

export function computePackEntryFingerprint(entry) {
  const material = {
    domain: 'anticitogenesis-pack-entry-v1',
    cito_id: entry.cito_id,
    wikipedia_article: entry.wikipedia_article,
    pageid: entry.pageid,
    claim_text: entry.claim_text,
    t0_revid: entry.t0_revid,
    t1_verified_date: entry.t1_verified_date,
    t1_url: entry.t1_url,
    t2_revid: entry.t2_revid,
    verdict: entry.verdict,
  };
  return crypto.createHash('sha256').update(JSON.stringify(material)).digest('hex');
}

export function validatePacks({ rootDir = ROOT, writeCatalog = false, stampFingerprints = false } = {}) {
  const errors = [];
  const packsDir = path.join(rootDir, 'public', 'packs');
  const ledgersDir = path.join(rootDir, 'public', 'ledgers');

  // 1. Stamp/check Tier-1 case ledgers
  if (fs.existsSync(ledgersDir)) {
    for (const fn of fs.readdirSync(ledgersDir).filter((f) => f.endsWith('.json')).sort()) {
      const fp = path.join(ledgersDir, fn);
      const data = JSON.parse(fs.readFileSync(fp, 'utf-8'));
      const expected = computeCaseFingerprint(data);
      if (stampFingerprints && data.sha256_fingerprint !== expected) {
        data.sha256_fingerprint = expected;
        fs.writeFileSync(fp, JSON.stringify(data, null, 2) + '\n');
      } else if (data.sha256_fingerprint !== expected) {
        errors.push(`Ledger ${fn}: sha256_fingerprint mismatch (expected ${expected}, got ${data.sha256_fingerprint})`);
      }
    }
  }

  // 2. Validate Tier-2 pack shards
  const allEntries = [];
  const seenIds = new Set();
  const packFiles = fs.existsSync(packsDir)
    ? fs.readdirSync(packsDir).filter((f) => /^pack-\d{5}\.json$/.test(f)).sort()
    : [];

  for (const fn of packFiles) {
    const fp = path.join(packsDir, fn);
    const pack = JSON.parse(fs.readFileSync(fp, 'utf-8'));
    if (pack.schema_version !== '1.0.0') {
      errors.push(`${fn}: invalid schema_version '${pack.schema_version}'`);
    }
    if (!Array.isArray(pack.entries) || pack.entries.length > 100) {
      errors.push(`${fn}: entries must be an array of <= 100 items`);
      continue;
    }
    let dirty = false;
    for (const entry of pack.entries) {
      if (!/^CITO-\d{5}$/.test(entry.cito_id || '')) {
        errors.push(`${fn}: invalid cito_id '${entry.cito_id}'`);
      }
      if (seenIds.has(entry.cito_id)) {
        errors.push(`${fn}: duplicate cito_id '${entry.cito_id}'`);
      }
      seenIds.add(entry.cito_id);

      if (!VALID_PACK_VERDICTS.has(entry.verdict)) {
        errors.push(`${fn} (${entry.cito_id}): invalid verdict '${entry.verdict}'`);
      }
      if (CIRCULAR_VERDICTS.has(entry.verdict)) {
        if (!(entry.t0_date < entry.t1_verified_date)) {
          errors.push(`${fn} (${entry.cito_id}): circular verdict requires t0_date (${entry.t0_date}) < t1_verified_date (${entry.t1_verified_date})`);
        }
        if (!(entry.t1_verified_date <= entry.t2_date)) {
          errors.push(`${fn} (${entry.cito_id}): circular verdict requires t1_verified_date (${entry.t1_verified_date}) <= t2_date (${entry.t2_date})`);
        }
        if (entry.verification_status !== 'independently_agent_reviewed' && entry.verification_status !== 'human_verified') {
          errors.push(`${fn} (${entry.cito_id}): circular verdict requires independently_agent_reviewed or human_verified status`);
        }
      }

      const expectedHash = computePackEntryFingerprint(entry);
      if (stampFingerprints && entry.sha256_fingerprint !== expectedHash) {
        entry.sha256_fingerprint = expectedHash;
        dirty = true;
      } else if (entry.sha256_fingerprint !== expectedHash) {
        errors.push(`${fn} (${entry.cito_id}): sha256_fingerprint mismatch (expected ${expectedHash})`);
      }
      allEntries.push({ ...entry, pack_id: pack.pack_id });
    }
    if (dirty) {
      fs.writeFileSync(fp, JSON.stringify(pack, null, 2) + '\n');
    }
  }

  const catalog = {
    schema_version: '1.0.0',
    total_packs: packFiles.length,
    total_entries: allEntries.length,
    counts: {
      certified_citogenesis: allEntries.filter((e) => e.verdict === 'CERTIFIED_CITOGENESIS').length,
      circular_textual_echo: allEntries.filter((e) => e.verdict === 'CIRCULAR_TEXTUAL_ECHO').length,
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
    if (existing.total_entries !== catalog.total_entries) {
      errors.push(`catalog.min.json out of sync (has ${existing.total_entries} entries, packs have ${catalog.total_entries}); run npm run build:packs`);
    }
  } else if (packFiles.length > 0) {
    errors.push('Missing public/packs/catalog.min.json; run npm run build:packs');
  }

  return { ok: errors.length === 0, errors, catalog };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const writeCatalog = process.argv.includes('--write-catalog');
  const res = validatePacks({ writeCatalog, stampFingerprints: writeCatalog });
  if (!res.ok) {
    console.error('Pack validation failed:\n' + res.errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(
    `[validate-packs] OK — ${res.catalog.total_packs} pack(s), ${res.catalog.total_entries} audited entries (${res.catalog.counts.certified_citogenesis} certified citogenesis, ${res.catalog.counts.circular_textual_echo} circular echoes).`
  );
}
