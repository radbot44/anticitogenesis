#!/usr/bin/env node
/**
 * Pre-build Astro schema, YAML-frontmatter, temporal-invariant, and PII-sanitization gate.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { computeCaseFingerprint, validatePacks } from './validate-packs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const FORBIDDEN_PII_KEYS = new Set(['t0_user', 't2_user', 'ip_address', 'editor_username']);
const REQUIRED_FM_KEYS = [
  'title',
  'subtitle',
  'caseId',
  'citoId',
  'ledgerSlug',
  'wikipediaArticle',
  'verdict',
  'lagYears',
  'pubDate',
  'summary',
];

let jsYamlLoad = null;
try {
  const mod = await import('js-yaml');
  jsYamlLoad = mod.load || mod.default?.load || null;
} catch {
  // Zero-dependency fallback used when node_modules is not installed (e.g. fast outbox poller)
}

function validateFrontmatterBlock(fm, mdFile, errors) {
  if (jsYamlLoad) {
    try {
      const parsed = jsYamlLoad(fm);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        errors.push(`Monograph ${mdFile}: YAML frontmatter did not parse to an object`);
        return null;
      }
      for (const reqKey of REQUIRED_FM_KEYS) {
        if (!(reqKey in parsed)) {
          errors.push(`Monograph ${mdFile}: missing required frontmatter key '${reqKey}'`);
        }
      }
    } catch (err) {
      errors.push(`Monograph ${mdFile}: invalid YAML frontmatter (${err.message})`);
      return null;
    }
  }

  // Always run strict zero-dependency line-level quote & key validation too
  const seenKeys = new Set();
  const lines = fm.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw || raw.startsWith('#')) continue;
    const m = lines[i].match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) {
      errors.push(`Monograph ${mdFile}: malformed frontmatter line ${i + 2}: '${lines[i]}'`);
      continue;
    }
    const [, key, valRaw] = m;
    seenKeys.add(key);
    const val = valRaw.trim();
    if (val.startsWith('"')) {
      if (!val.endsWith('"') || val.length < 2) {
        errors.push(`Monograph ${mdFile}: unclosed double-quoted YAML value on '${key}'`);
        continue;
      }
      try {
        JSON.parse(val);
      } catch (err) {
        errors.push(`Monograph ${mdFile}: unescaped quote or invalid escape in frontmatter '${key}' (${err.message})`);
      }
    } else if (val.startsWith("'")) {
      if (!val.endsWith("'") || val.length < 2) {
        errors.push(`Monograph ${mdFile}: unclosed single-quoted YAML value on '${key}'`);
      } else {
        const inner = val.slice(1, -1).replace(/''/g, '');
        if (inner.includes("'")) {
          errors.push(`Monograph ${mdFile}: unescaped single quote in frontmatter '${key}'`);
        }
      }
    } else if (val.includes(': ')) {
      errors.push(`Monograph ${mdFile}: unquoted colon ': ' in frontmatter '${key}'`);
    }
  }

  for (const reqKey of REQUIRED_FM_KEYS) {
    if (!seenKeys.has(reqKey)) {
      errors.push(`Monograph ${mdFile}: missing required frontmatter key '${reqKey}'`);
    }
  }
  return seenKeys;
}

function scanForPiiKeys(obj, ctx, errors) {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) {
    obj.forEach((item, i) => scanForPiiKeys(item, `${ctx}[${i}]`, errors));
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (FORBIDDEN_PII_KEYS.has(k)) {
      errors.push(`${ctx}: forbidden editor PII field '${k}' present`);
    }
    scanForPiiKeys(v, `${ctx}.${k}`, errors);
  }
}

export function validateSite(rootDir = ROOT) {
  const errors = [];
  const packRes = validatePacks({ rootDir, writeCatalog: false, stampFingerprints: false });
  if (!packRes.ok) {
    errors.push(...packRes.errors);
  }

  const casesDir = path.join(rootDir, 'src', 'content', 'cases');
  const ledgersDir = path.join(rootDir, 'public', 'ledgers');
  const caseMdFiles = fs.existsSync(casesDir)
    ? fs.readdirSync(casesDir).filter((f) => f.endsWith('.md')).sort()
    : [];

  for (const mdFile of caseMdFiles) {
    const slug = mdFile.replace(/\.md$/, '');
    const mdText = fs.readFileSync(path.join(casesDir, mdFile), 'utf-8');
    const fmMatch = mdText.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      errors.push(`Monograph ${mdFile}: missing YAML frontmatter`);
      continue;
    }
    const fm = fmMatch[1];
    validateFrontmatterBlock(fm, mdFile, errors);

    const ledgerMatch = fm.match(/^ledgerSlug:\s*["']?([a-z0-9-]+)["']?\s*$/m);
    const ledgerSlug = ledgerMatch ? ledgerMatch[1] : '';
    if (ledgerSlug !== slug) {
      errors.push(`Monograph ${mdFile}: ledgerSlug '${ledgerSlug}' must match filename slug '${slug}'`);
    }

    const ledgerPath = path.join(ledgersDir, `${slug}.json`);
    if (!fs.existsSync(ledgerPath)) {
      errors.push(`Monograph ${mdFile}: missing companion ledger public/ledgers/${slug}.json`);
      continue;
    }

    const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf-8'));
    scanForPiiKeys(ledger, `public/ledgers/${slug}.json`, errors);

    if (ledger.slug !== slug) {
      errors.push(`Ledger ${slug}.json: slug '${ledger.slug}' does not match '${slug}'`);
    }
    if (ledger.verification_status !== 'independently_agent_reviewed' && ledger.verification_status !== 'human_verified') {
      errors.push(`Ledger ${slug}.json: published monograph requires independently_agent_reviewed or human_verified status`);
    }
    if (ledger.verdict !== 'CERTIFIED_CITOGENESIS' && ledger.verdict !== 'CIRCULAR_TEXTUAL_ECHO') {
      errors.push(`Ledger ${slug}.json: published monograph must carry CERTIFIED_CITOGENESIS or CIRCULAR_TEXTUAL_ECHO verdict`);
    }

    const t0Iso = (ledger.timeline?.t0_origin?.timestamp || '').slice(0, 10);
    const t1Iso = ledger.timeline?.t1_external_source?.verified_true_pub_date_iso || '';
    const t2Iso = (ledger.timeline?.t2_launder_attachment?.timestamp || '').slice(0, 10);
    if (!(t0Iso < t1Iso && t1Iso <= t2Iso)) {
      errors.push(`Ledger ${slug}.json: violates T0 (${t0Iso}) < T1 (${t1Iso}) <= T2 (${t2Iso})`);
    }
    if (!ledger.timeline?.t0_origin?.unsourced_at_birth) {
      errors.push(`Ledger ${slug}.json: t0_origin.unsourced_at_birth must be true`);
    }

    const t3 = ledger.timeline?.t3_remediation;
    if (t3) {
      if (t3.status !== 'FIXED_ON_WIKIPEDIA' && t3.status !== 'RESOLVED_PRE_AUDIT') {
        errors.push(`Ledger ${slug}.json: invalid t3_remediation.status '${t3.status}'`);
      }
      const revAt = ledger.red_team_audit?.reviewed_at || '';
      if (t3.timestamp && revAt) {
        if (t3.timestamp < revAt && t3.status !== 'RESOLVED_PRE_AUDIT') {
          errors.push(
            `Ledger ${slug}.json: pre-audit cleanup (t3 ${t3.timestamp} < reviewed_at ${revAt}) must use status 'RESOLVED_PRE_AUDIT', not '${t3.status}'`
          );
        }
        if (t3.timestamp >= revAt && t3.status !== 'FIXED_ON_WIKIPEDIA') {
          errors.push(
            `Ledger ${slug}.json: post-audit cleanup (t3 ${t3.timestamp} >= reviewed_at ${revAt}) must use status 'FIXED_ON_WIKIPEDIA', not '${t3.status}'`
          );
        }
      }
    }

    const expectedFp = computeCaseFingerprint(ledger);
    if (ledger.sha256_fingerprint !== expectedFp) {
      errors.push(`Ledger ${slug}.json: invalid sha256_fingerprint`);
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    stats: {
      monographs: caseMdFiles.length,
      packEntries: packRes.catalog.total_entries,
      circularFindings:
        packRes.catalog.counts.certified_citogenesis + packRes.catalog.counts.circular_textual_echo,
      negativeControls: packRes.catalog.counts.negative_controls,
    },
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = validateSite();
  if (!result.ok) {
    console.error('Site validation failed:\n' + result.errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(
    `[validate-site] OK — ${result.stats.monographs} monographs, ${result.stats.packEntries} pack entries (${result.stats.circularFindings} circular findings, ${result.stats.negativeControls} negative controls).`
  );
}
