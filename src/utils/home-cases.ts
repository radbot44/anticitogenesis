import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import catalog from '../../public/packs/catalog.min.json';

import snapshot from '../../public/observations.json';
import { observation } from './observations.mjs';

export const wikiObservation = (ledger: any) => observation(ledger, snapshot);

export async function getHomeCases() {
  const entries = (await getCollection('cases')).sort((a, b) => a.data.caseId.localeCompare(b.data.caseId));
  return entries.map((entry) => {
    const ledgerPath = path.resolve('./public/ledgers', `${entry.data.ledgerSlug}.json`);
    const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf-8'));
    const tl = ledger.timeline;
    return {
      entry,
      ledger,
      t0Year: tl.t0_origin.timestamp.slice(0, 4),
      t1Year: tl.t1_external_source.verified_true_pub_date_iso?.slice(0, 4) ?? 'Undated',
      t2Year: tl.t2_launder_attachment?.timestamp.slice(0, 4),
      publisher: tl.t1_external_source.publisher_or_work,
      ...wikiObservation(ledger),
    };
  });
}

export function getHomeStats(cases: Awaited<ReturnType<typeof getHomeCases>>) {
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
    publishedCases: cases.length,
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
    circularLoops: certified_citogenesis + circular_textual_echo,
    negativeControls: negative_controls,
    trapFFlags: trap_f_hygiene_flags,
    longestUnsourcedYears: Math.max(...cases.map((c) => c.ledger.timeline.lag_years_t0_to_t1 ?? 0), 0),
    claimsChecked: catalog.total_entries,
  };
}
