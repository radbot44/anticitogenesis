import fs from 'node:fs';
import path from 'node:path';
import { getCollection } from 'astro:content';
import catalog from '../../public/packs/catalog.min.json';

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
      t1Year: tl.t1_external_source.verified_true_pub_date_iso.slice(0, 4),
      t2Year: tl.t2_launder_attachment.timestamp.slice(0, 4),
      publisher: tl.t1_external_source.publisher_or_work,
      t3: tl.t3_remediation ?? null,
    };
  });
}

export function getHomeStats(cases: Awaited<ReturnType<typeof getHomeCases>>) {
  const fixedOnWikipedia = cases.filter((c) => Boolean(c.t3)).length;
  const { certified_citogenesis, circular_textual_echo } = catalog.counts;
  return {
    publishedCases: cases.length,
    fixedOnWikipedia,
    stillLiveOnWikipedia: cases.length - fixedOnWikipedia,
    circularLoops: certified_citogenesis + circular_textual_echo,
    longestUnsourcedYears: Math.max(...cases.map((c) => c.entry.data.lagYears), 0),
    claimsChecked: catalog.total_entries,
  };
}
