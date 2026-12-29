import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { caseDates, chronology } from './chronology.mjs';

function hash(domain, value) {
  const bytes = JSON.stringify([domain, value], (_, v) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.keys(v).sort().map(k => [k, v[k]])) : v);
  return crypto.createHash('sha256').update(bytes).digest('hex');
}

// Sign quotes, evidence and review. Monitoring and derived dates are separate.
export function computeCaseFingerprint({ sha256_fingerprint, timeline, ...data }) {
  const { t3_remediation, lag_years_t0_to_t1, launder_delay_days_t1_to_t2, ...evidence } = timeline;
  return hash('anticitogenesis-case-v2', { ...data, timeline: evidence });
}

export function computePackEntryFingerprint({ sha256_fingerprint, lag_years, pack_id, ...data }) {
  return hash('anticitogenesis-pack-entry-v2', data);
}

export function initialize(record) {
  if (record.timeline) {
    const { lag, delay } = caseDates(record.timeline);
    record.timeline.lag_years_t0_to_t1 = lag;
    record.timeline.launder_delay_days_t1_to_t2 = delay;
    record.sha256_fingerprint = computeCaseFingerprint(record);
  } else {
    record.lag_years = chronology(record.t0_date, record.t1_verified_date, record.t2_date).lag;
    record.sha256_fingerprint = computePackEntryFingerprint(record);
  }
}

export function initializeNew(root, ids) {
  const pending = new Set(ids);
  for (const dir of ['public/ledgers', 'public/packs']) {
    const folder = path.join(root, dir);
    for (const name of fs.readdirSync(folder).filter(n => n.endsWith('.json') && n !== 'catalog.min.json')) {
      const file = path.join(folder, name);
      const obj = JSON.parse(fs.readFileSync(file, 'utf8'));
      let changed = false;
      for (const row of dir === 'public/packs' ? obj.entries : [obj]) {
        if (!pending.delete(row.case_id ?? row.cito_id)) continue;
        if (row.sha256_fingerprint !== '0'.repeat(64)) throw Error('Expected a new, unsigned record');
        initialize(row);
        changed = true;
      }
      if (changed) fs.writeFileSync(file, JSON.stringify(obj, null, 2) + '\n');
    }
  }
  if (pending.size) throw Error('Missing assigned IDs');
}
