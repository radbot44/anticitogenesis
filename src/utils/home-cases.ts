import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import catalog from '../../public/packs/catalog.min.json';

export type WikiRemediationState = 'LIVE' | 'FIXED' | 'PRE_FIXED';

export function classifyRemediation(ledger: any): WikiRemediationState {
  const t3 = ledger?.timeline?.t3_remediation;
  if (!t3) return 'LIVE';
  if (t3.status === 'RESOLVED_PRE_AUDIT') return 'PRE_FIXED';
  const reviewedAt = ledger?.red_team_audit?.reviewed_at || '';
  if (t3.timestamp && reviewedAt && t3.timestamp < reviewedAt) {
    return 'PRE_FIXED';
  }
  return 'FIXED';
}

export async function getHomeCases() {
  const entries = (await getCollection('cases')).sort((a, b) => a.data.caseId.localeCompare(b.data.caseId));
  return entries.map((entry) => {
    const ledgerPath = path.resolve('./public/ledgers', `${entry.data.ledgerSlug}.json`);
    const ledger = JSON.parse(fs.readFileSync(ledgerPath, 'utf-8'));
    const tl = ledger.timeline;
    const wikiStatus = classifyRemediation(ledger);
    return {
      entry,
      ledger,
      t0Year: tl.t0_origin.timestamp.slice(0, 4),
      t1Year: tl.t1_external_source.verified_true_pub_date_iso.slice(0, 4),
      t2Year: tl.t2_launder_attachment.timestamp.slice(0, 4),
      publisher: tl.t1_external_source.publisher_or_work,
      t3: tl.t3_remediation ?? null,
      wikiStatus,
    };
  });
}

export function getHomeStats(cases: Awaited<ReturnType<typeof getHomeCases>>) {
  const fixedOnWikipedia = cases.filter((c) => c.wikiStatus === 'FIXED').length;
  const stillLiveOnWikipedia = cases.filter((c) => c.wikiStatus === 'LIVE').length;
  const resolvedPreAudit = cases.filter((c) => c.wikiStatus === 'PRE_FIXED').length;
  const certifiedCases = cases.filter((c) => c.entry.data.verdict === 'CERTIFIED_CITOGENESIS').length;
  const echoCases = cases.length - certifiedCases;
  const {
    certified_citogenesis,
    circular_textual_echo,
    negative_controls,
    trap_f_hygiene_flags,
  } = catalog.counts;
  return {
    publishedCases: cases.length,
    liveAtAuditCases: fixedOnWikipedia + stillLiveOnWikipedia,
    fixedOnWikipedia,
    stillLiveOnWikipedia,
    resolvedPreAudit,
    certifiedCases,
    echoCases,
    circularLoops: certified_citogenesis + circular_textual_echo,
    negativeControls: negative_controls,
    trapFFlags: trap_f_hygiene_flags,
    longestUnsourcedYears: Math.max(...cases.map((c) => c.entry.data.lagYears), 0),
    claimsChecked: catalog.total_entries,
  };
}
