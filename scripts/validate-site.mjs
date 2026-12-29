#!/usr/bin/env node
/**
 * Pre-build Astro schema, YAML-frontmatter, temporal-invariant, and PII-sanitization gate.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load as jsYamlLoad } from 'js-yaml';
import {narratives} from '../src/reading/narratives.mjs';
import {checkArtwork} from '../src/utils/artwork.mjs';
import {validateInvestigations} from '../src/utils/investigations.mjs';
import { editorial } from '../src/utils/editorial.mjs';
import { caseDates } from './chronology.mjs';
import { validatePacks } from './validate-packs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const REQUIRED_FM_KEYS = [
  'title',
  'subtitle',
  'caseId',
  'citoId',
  'ledgerSlug',
  'wikipediaArticle',
  'verdict',
  'pubDate',
  'summary',
];

function validateFrontmatterBlock(fm, mdFile, errors) {
  let parsed;
  try {
    parsed = jsYamlLoad(fm);
    for (const key of REQUIRED_FM_KEYS) {
      if (key === 'pubDate' ? !Number.isFinite(Date.parse(parsed[key])) :
          typeof parsed[key] !== 'string' || !parsed[key].trim())
        errors.push(mdFile + ': invalid or missing ' + key);
    }
  } catch (err) {
    errors.push(mdFile + ': invalid YAML (' + err.message + ')');
    return null;
  }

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

  return parsed;
}

export function validateSite(rootDir = ROOT) {
  const errors = [];
  const packRes = validatePacks({ rootDir, writeCatalog: false });
  if (!packRes.ok) {
    errors.push(...packRes.errors);
  }

  const casesDir = path.join(rootDir, 'src', 'content', 'cases');
  const ledgersDir = path.join(rootDir, 'public', 'ledgers');
  const caseMdFiles = fs.existsSync(casesDir)
    ? fs.readdirSync(casesDir).filter((f) => f.endsWith('.md')).sort()
    : [];

  const seen = new Set();
  const ledgers = [];
  const links = new Map();
  for (const e of packRes.catalog.entries) {
    if (!e.monograph_slug) continue;
    if (links.has(e.monograph_slug)) errors.push('Duplicate monograph link ' + e.monograph_slug);
    links.set(e.monograph_slug, e);
    if (!caseMdFiles.includes(e.monograph_slug + '.md')) errors.push(e.cito_id + ': missing monograph');
  }
  for (const file of fs.readdirSync(ledgersDir)) {
    if (file.endsWith('.json') && !caseMdFiles.includes(file.slice(0, -5) + '.md'))
      errors.push('Orphan ledger ' + file);
  }
  for (const mdFile of caseMdFiles) {
    const slug = mdFile.replace(/\.md$/, '');
    const mdText = fs.readFileSync(path.join(casesDir, mdFile), 'utf-8');
    const fmMatch = mdText.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) {
      errors.push(`Monograph ${mdFile}: missing YAML frontmatter`);
      continue;
    }
    const fm = fmMatch[1];
    const meta = validateFrontmatterBlock(fm, mdFile, errors);
    if (!meta) continue;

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
    if (!ledger?.timeline?.t1_external_source || !ledger.red_team_audit ||
        !['t0_origin','t1_minus_1d_snapshot'].every(k =>
          typeof ledger.timeline[k]?.timestamp === 'string')) {
      errors.push(mdFile + ': incomplete ledger');
      continue;
    }
    if (seen.has(ledger.case_id)) errors.push('Duplicate case ID ' + ledger.case_id);
    seen.add(ledger.case_id);
    ledgers.push(ledger);
    const e = links.get(slug);
    const t = ledger.timeline;
    if (!e || meta.caseId !== ledger.case_id || meta.citoId !== e.cito_id ||
        meta.verdict !== ledger.verdict || meta.wikipediaArticle !== ledger.wikipedia_article)
      errors.push(mdFile + ': mismatched monograph identity');
    const expected = {
      ...Object.fromEntries(['pageid', 'wikipedia_article', 'claim_text', 'verdict', 'verification_status']
        .map(key => [key, ledger[key]])),
      t0_revid: t.t0_origin?.revid, t0_date: t.t0_origin?.timestamp?.slice(0, 10),
      t1_url: t.t1_external_source.url, t1_verified_date: t.t1_external_source.verified_true_pub_date_iso,
      t2_revid: t.t2_launder_attachment?.revid ?? null, t2_date: t.t2_launder_attachment?.timestamp?.slice(0, 10) ?? null,
      t1_publisher: t.t1_external_source.publisher_or_work,
      t1_stated_date: t.t1_external_source.stated_pub_date_iso,
      had_cn_tag: t.t1_minus_1d_snapshot.had_citation_needed_tag,
      lexical_echo_level: t.t1_external_source.lexical_echo_level,
      lexical_echo_detail: t.t1_external_source.lexical_echo_detail,
    };
    for (const [key, value] of Object.entries(expected)) {
      if (e?.[key] !== value) errors.push(mdFile + ': pack disagrees on ' + key);
    }
    if (ledger.verdict === 'CERTIFIED_CITOGENESIS' && ledger.red_team_audit.pre_t0_prior_art_found)
      errors.push(mdFile + ': certification conflicts with prior art');

    if (ledger.slug !== slug) {
      errors.push(`Ledger ${slug}.json: slug '${ledger.slug}' does not match '${slug}'`);
    }
    if (ledger.verification_status !== 'independently_agent_reviewed' && ledger.verification_status !== 'human_verified') {
      errors.push(`Ledger ${slug}.json: published monograph requires independently_agent_reviewed or human_verified status`);
    }
    const circular = ['CERTIFIED_CITOGENESIS', 'CIRCULAR_TEXTUAL_ECHO'].includes(ledger.verdict);
    if (!t.t2_launder_attachment && t.t3_remediation) errors.push(mdFile + ': no removal without attachment');
    const t0Iso = (ledger.timeline?.t0_origin?.timestamp || '').slice(0, 10);
    const t1Iso = ledger.timeline.t1_external_source.verified_true_pub_date_iso || '';
    const t2Iso = (ledger.timeline?.t2_launder_attachment?.timestamp || '').slice(0, 10);
    const snap = t.t1_minus_1d_snapshot;
    if (circular && (!snap?.unsourced || snap.timestamp < t.t0_origin?.timestamp || snap.timestamp.slice(0,10) > t1Iso))
      errors.push(mdFile + ': invalid pre-publication snapshot');
    if (circular && (!t0Iso || !t2Iso || !caseDates(t).ordered)) {
      errors.push(`Ledger ${slug}.json: violates T0 (${t0Iso}) < T1 (${t1Iso}) <= T2 (${t2Iso})`);
    }
    if (circular && !ledger.timeline?.t0_origin?.unsourced_at_birth) {
      errors.push(`Ledger ${slug}.json: t0_origin.unsourced_at_birth must be true`);
    }

    if (t.t2_launder_attachment?.timestamp > ledger.red_team_audit.reviewed_at)
      errors.push(mdFile + ': audit before attachment');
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

  }

  try {
    const copy = editorial(rootDir, seen);
    checkArtwork(rootDir,ledgers,copy);
    narratives(rootDir,ledgers,copy);
    errors.push(...validateInvestigations(ledgers, copy, packRes.catalog.entries));
  } catch (err) { errors.push(err.message); }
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
  const result = validateSite(process.argv[2] || ROOT);
  if (!result.ok) {
    console.error('Site validation failed:\n' + result.errors.map((e) => `  - ${e}`).join('\n'));
    process.exit(1);
  }
  console.log(
    `[validate-site] OK — ${result.stats.monographs} monographs, ${result.stats.packEntries} pack entries (${result.stats.circularFindings} circular findings, ${result.stats.negativeControls} negative controls).`
  );
}
