import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import catalog from '../../public/packs/catalog.min.json';

import snapshot from '../../public/observations.json';
import {narratives} from '../reading/narratives.mjs';
import {minutes} from '../reading/discovery.mjs';
import {publishedArt} from './artwork.mjs';
import {groupInvestigations} from './investigations.mjs';
import { editorial, sourceDomain } from './editorial.mjs';
import { observation } from './observations.mjs';

// Only the separate local proof build supplies inspected proposals.
declare const __ARTWORK_PROOFS__: Record<string, ReturnType<typeof publishedArt>>;
const proofs = typeof __ARTWORK_PROOFS__ === 'undefined' ? {} : __ARTWORK_PROOFS__;
const copy = editorial(process.cwd());

export function publication(entry: any) {
  const row = copy.get(entry.data.caseId);
  return { ...entry.data, title: row?.headline ?? entry.data.title, summary: row?.teaser ?? entry.data.summary };
}

export const wikiObservation = (ledger: any) => observation(ledger, snapshot);

export async function getHomeCases() {
  const entries = (await getCollection('cases')).sort((a, b) => a.data.caseId.localeCompare(b.data.caseId));
  const records = entries.map((entry) => {
    const ledgerPath = path.resolve('./public/ledgers', `${entry.data.ledgerSlug}.json`);
    const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf-8'));
    const tl = ledger.timeline;
    const row = copy.get(ledger.case_id);
    return {
      entry,
      ...publication(entry),
      art: publishedArt(process.cwd(), ledger.case_id) ?? proofs[ledger.case_id],
      edited: Boolean(row),
      explanation: row?.explanation,
      collections: row?.collections ?? [],
      subject: row?.subject ?? 'Other',
      pattern: row?.pattern ?? 'Other',
      domain: sourceDomain(tl.t1_external_source.url),
      href: '/cases/' + ledger.slug + '/',
      ledger,
      t0Year: tl.t0_origin.timestamp.slice(0, 4),
      t1Year: tl.t1_external_source.verified_true_pub_date_iso?.slice(0, 4) ?? 'Undated',
      t2Year: tl.t2_launder_attachment?.timestamp.slice(0, 4),
      publisher: tl.t1_external_source.publisher_or_work,
      ...wikiObservation(ledger),
    };
  });
  const articles=narratives(process.cwd(),records.map(r=>r.ledger),copy);
  return groupInvestigations(records,copy).map(story=>{
    const narrative=articles.get(story.caseId);
    const text=narrative?narrative.paragraphs.flatMap(p=>p.parts.map(part=>part.text)).join(' '):story.entry.body;
    return {...story,narrative,minutes:minutes(text??'')};
  });
}

export function getHomeStats(cases: Awaited<ReturnType<typeof getHomeCases>>) {
  const monitoredRecords = cases.flatMap(c=>c.records).length;
  const mixedStatus = cases.filter(c=>c.wikiStatus==='MIXED').length;
  const fixedOnWikipedia = cases.filter((c) => c.wikiStatus === 'FIXED').length;
  const taggedOnWikipedia = cases.filter((c) => c.wikiStatus === 'TAGGED').length;
  const needsConfirmation = cases.filter((c) => c.wikiStatus === 'UNCERTAIN').length;
  const stillLiveOnWikipedia = cases.filter((c) => c.wikiStatus === 'LIVE').length + taggedOnWikipedia;
  const resolvedPreAudit = cases.filter((c) => c.wikiStatus === 'PRE_FIXED').length;
  const certifiedCases = cases.filter((c) => c.entry.data.verdict === 'CERTIFIED_CITOGENESIS').length;
  const echoCases = cases.filter(c => c.ledger.verdict === 'CIRCULAR_TEXTUAL_ECHO').length;
  const noReturn = cases.filter(c => c.wikiStatus === 'NO_RETURN').length;
  const {
    certified_citogenesis,
    circular_textual_echo,
    negative_controls,
    trap_f_hygiene_flags,
  } = catalog.counts;
  return {
    inconclusive: catalog.counts.needs_review,
    openEchoes: catalog.counts.stage_1_open_echo,
    publishedCases: cases.length, monitoredRecords, mixedStatus,
    noReturn,
    liveAtAuditCases: cases.filter(c => c.ledger.timeline.t2_launder_attachment && c.ledger.timeline.t3_remediation?.status !== 'RESOLVED_PRE_AUDIT').length,
    checkedAt: snapshot.checked_at,
    needsConfirmation,
    taggedOnWikipedia,
    fixedOnWikipedia,
    stillLiveOnWikipedia,
    resolvedPreAudit,
    certifiedCases,
    echoCases,
    circularRecords: certified_citogenesis + circular_textual_echo,
    circularLoops: certified_citogenesis + circular_textual_echo - (monitoredRecords - cases.length),
    negativeControls: negative_controls,
    trapFFlags: trap_f_hygiene_flags,
    longestUnsourcedYears: Math.max(...cases.map((c) => c.ledger.timeline.lag_years_t0_to_t1 ?? 0), 0),
    claimsChecked: catalog.total_entries,
  };
}
